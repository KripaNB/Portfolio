import { Router } from "express";
import { z } from "zod";
import { db, transaction } from "../db";
import { badRequest, conflict, notFound } from "../lib/errors";
import { parse, parseId, requireAuth, toMoney } from "../lib/helpers";
import { computeTotals, loadCartLines } from "./cart";

export const ordersRouter = Router();
ordersRouter.use(requireAuth);

type OrderRow = {
  id: number;
  user_id: number;
  status: string;
  subtotal_cents: number;
  shipping_cents: number;
  tax_cents: number;
  total_cents: number;
  payment_method: string;
  shipping_address: string;
  created_at: string;
  customer_email?: string;
};

function orderDto(o: OrderRow, withItems = true) {
  const base = {
    id: o.id,
    status: o.status,
    subtotal: toMoney(o.subtotal_cents),
    shipping: toMoney(o.shipping_cents),
    tax: toMoney(o.tax_cents),
    total: toMoney(o.total_cents),
    paymentMethod: o.payment_method,
    shippingAddress: JSON.parse(o.shipping_address),
    createdAt: o.created_at,
    ...(o.customer_email ? { customerEmail: o.customer_email } : {}),
  };
  if (!withItems) return base;
  const items = db
    .prepare("SELECT book_id, title, unit_price_cents, quantity FROM order_items WHERE order_id = ? ORDER BY id")
    .all(o.id) as { book_id: number; title: string; unit_price_cents: number; quantity: number }[];
  return {
    ...base,
    items: items.map((i) => ({
      bookId: i.book_id,
      title: i.title,
      unitPrice: toMoney(i.unit_price_cents),
      quantity: i.quantity,
      lineTotal: toMoney(i.unit_price_cents * i.quantity),
    })),
  };
}

const checkoutInput = z.object({
  shippingAddress: z.object({
    fullName: z.string().trim().min(2).max(80),
    line1: z.string().trim().min(3).max(120),
    city: z.string().trim().min(2).max(60),
    postalCode: z.string().trim().min(3).max(12),
    country: z.string().trim().min(2).max(60),
  }),
  paymentMethod: z.enum(["card", "paypal", "cash_on_delivery"]),
});

function loadOrder(id: number): OrderRow {
  const o = db
    .prepare("SELECT o.*, u.email AS customer_email FROM orders o JOIN users u ON u.id = o.user_id WHERE o.id = ?")
    .get(id) as OrderRow | undefined;
  if (!o) throw notFound("Order");
  return o;
}

// Users may only see their own orders; 404 (not 403) avoids revealing that an order ID exists.
function loadOwnedOrder(id: number, userId: number): OrderRow {
  const o = loadOrder(id);
  if (o.user_id !== userId) throw notFound("Order");
  return o;
}

ordersRouter.post("/", (req, res) => {
  const body = parse(checkoutInput, req.body);
  const userId = req.user!.id;
  const orderId = transaction(() => {
    const lines = loadCartLines(userId);
    if (lines.length === 0) throw badRequest("Cart is empty");
    for (const l of lines) {
      if (l.quantity > l.stock) throw conflict(`Insufficient stock for "${l.title}" (available: ${l.stock})`);
    }
    const t = computeTotals(lines);
    const r = db
      .prepare(
        `INSERT INTO orders (user_id, status, subtotal_cents, shipping_cents, tax_cents, total_cents, payment_method, shipping_address)
         VALUES (?, 'PLACED', ?, ?, ?, ?, ?, ?)`,
      )
      .run(userId, t.subtotal, t.shipping, t.tax, t.total, body.paymentMethod, JSON.stringify(body.shippingAddress));
    const id = Number(r.lastInsertRowid);
    const insertItem = db.prepare(
      "INSERT INTO order_items (order_id, book_id, title, unit_price_cents, quantity) VALUES (?,?,?,?,?)",
    );
    const decrement = db.prepare("UPDATE books SET stock = stock - ? WHERE id = ? AND stock >= ?");
    for (const l of lines) {
      insertItem.run(id, l.book_id, l.title, l.price_cents, l.quantity);
      if (decrement.run(l.quantity, l.book_id, l.quantity).changes === 0) throw conflict(`Insufficient stock for "${l.title}"`);
    }
    db.prepare("DELETE FROM cart_items WHERE user_id = ?").run(userId);
    return id;
  });
  res.status(201).location(`/api/orders/${orderId}`).json(orderDto(loadOrder(orderId)));
});

ordersRouter.get("/", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY id DESC")
    .all(req.user!.id) as OrderRow[];
  res.json({ data: rows.map((o) => orderDto(o, false)) });
});

ordersRouter.get("/:id", (req, res) => {
  res.json(orderDto(loadOwnedOrder(parseId(req.params.id), req.user!.id)));
});

function restock(orderId: number) {
  const items = db.prepare("SELECT book_id, quantity FROM order_items WHERE order_id = ?").all(orderId) as {
    book_id: number;
    quantity: number;
  }[];
  const up = db.prepare("UPDATE books SET stock = stock + ? WHERE id = ?");
  items.forEach((i) => up.run(i.quantity, i.book_id));
}

ordersRouter.post("/:id/cancel", (req, res) => {
  const o = loadOwnedOrder(parseId(req.params.id), req.user!.id);
  if (o.status !== "PLACED") throw conflict(`Order cannot be cancelled when status is ${o.status}`);
  transaction(() => {
    db.prepare("UPDATE orders SET status = 'CANCELLED' WHERE id = ?").run(o.id);
    restock(o.id);
  });
  res.json(orderDto(loadOrder(o.id)));
});


import { Router } from "express";
import { z } from "zod";
import { db } from "../db";
import { conflict, notFound } from "../lib/errors";
import { parse, parseId, requireAuth, toMoney } from "../lib/helpers";

export const cartRouter = Router();
cartRouter.use(requireAuth);

export const TAX_RATE = 0.08;
export const FREE_SHIPPING_THRESHOLD_CENTS = 5000;
export const SHIPPING_CENTS = 499;

export type CartLine = {
  book_id: number;
  title: string;
  author: string;
  price_cents: number;
  stock: number;
  quantity: number;
};

export function loadCartLines(userId: number): CartLine[] {
  return db
    .prepare(
      `SELECT c.book_id, b.title, b.author, b.price_cents, b.stock, c.quantity
       FROM cart_items c JOIN books b ON b.id = c.book_id WHERE c.user_id = ? ORDER BY b.title`,
    )
    .all(userId) as CartLine[];
}

export function computeTotals(lines: CartLine[]) {
  const subtotal = lines.reduce((s, l) => s + l.price_cents * l.quantity, 0);
  const shipping = lines.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : SHIPPING_CENTS;
  const tax = Math.round(subtotal * TAX_RATE);
  return { subtotal, shipping, tax, total: subtotal + shipping + tax };
}

function cartDto(userId: number) {
  const lines = loadCartLines(userId);
  const t = computeTotals(lines);
  return {
    items: lines.map((l) => ({
      bookId: l.book_id,
      title: l.title,
      author: l.author,
      unitPrice: toMoney(l.price_cents),
      quantity: l.quantity,
      lineTotal: toMoney(l.price_cents * l.quantity),
      stock: l.stock,
    })),
    itemCount: lines.reduce((s, l) => s + l.quantity, 0),
    subtotal: toMoney(t.subtotal),
    shipping: toMoney(t.shipping),
    tax: toMoney(t.tax),
    total: toMoney(t.total),
  };
}

const quantity = z.number().int().min(1, "Quantity must be at least 1").max(10, "Quantity must be at most 10");
const addInput = z.object({ bookId: z.number().int().min(1), quantity });
const updateInput = z.object({ quantity });

function stockOf(bookId: number): number {
  const b = db.prepare("SELECT stock FROM books WHERE id = ?").get(bookId) as { stock: number } | undefined;
  if (!b) throw notFound("Book");
  return b.stock;
}

cartRouter.get("/", (req, res) => {
  res.json(cartDto(req.user!.id));
});

cartRouter.post("/items", (req, res) => {
  const { bookId, quantity: qty } = parse(addInput, req.body);
  const stock = stockOf(bookId);
  const existing = db
    .prepare("SELECT quantity FROM cart_items WHERE user_id = ? AND book_id = ?")
    .get(req.user!.id, bookId) as { quantity: number } | undefined;
  const newQty = (existing?.quantity ?? 0) + qty;
  if (newQty > 10) throw conflict("Cannot have more than 10 copies of a book in the cart");
  if (newQty > stock) throw conflict(`Only ${stock} copies in stock`);
  db.prepare(
    `INSERT INTO cart_items (user_id, book_id, quantity) VALUES (?,?,?)
     ON CONFLICT(user_id, book_id) DO UPDATE SET quantity = excluded.quantity`,
  ).run(req.user!.id, bookId, newQty);
  res.status(201).json(cartDto(req.user!.id));
});

cartRouter.patch("/items/:bookId", (req, res) => {
  const bookId = parseId(req.params.bookId, "bookId");
  const { quantity: qty } = parse(updateInput, req.body);
  const stock = stockOf(bookId);
  const result = db
    .prepare("SELECT 1 FROM cart_items WHERE user_id = ? AND book_id = ?")
    .get(req.user!.id, bookId);
  if (!result) throw notFound("Cart item");
  if (qty > stock) throw conflict(`Only ${stock} copies in stock`);
  db.prepare("UPDATE cart_items SET quantity = ? WHERE user_id = ? AND book_id = ?").run(qty, req.user!.id, bookId);
  res.json(cartDto(req.user!.id));
});

cartRouter.delete("/items/:bookId", (req, res) => {
  const bookId = parseId(req.params.bookId, "bookId");
  const r = db.prepare("DELETE FROM cart_items WHERE user_id = ? AND book_id = ?").run(req.user!.id, bookId);
  if (r.changes === 0) throw notFound("Cart item");
  res.json(cartDto(req.user!.id));
});

cartRouter.delete("/", (req, res) => {
  db.prepare("DELETE FROM cart_items WHERE user_id = ?").run(req.user!.id);
  res.status(204).end();
});

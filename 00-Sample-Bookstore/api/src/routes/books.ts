import { Router } from "express";
import { z } from "zod";
import { db } from "../db";
import { conflict, notFound } from "../lib/errors";
import { parse, parseId, requireAuth, toCents, toMoney } from "../lib/helpers";

export const booksRouter = Router();

type BookRow = {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  price_cents: number;
  stock: number;
  published_year: number;
  description: string;
  avg_rating?: number | null;
  review_count?: number;
};

export const bookDto = (b: BookRow) => ({
  id: b.id,
  title: b.title,
  author: b.author,
  isbn: b.isbn,
  category: b.category,
  price: toMoney(b.price_cents),
  stock: b.stock,
  inStock: b.stock > 0,
  publishedYear: b.published_year,
  description: b.description,
  averageRating: b.avg_rating == null ? null : Math.round(b.avg_rating * 10) / 10,
  reviewCount: b.review_count ?? 0,
});

const SELECT_BOOK = `
  SELECT b.*, (SELECT AVG(rating) FROM reviews r WHERE r.book_id = b.id) AS avg_rating,
         (SELECT COUNT(*) FROM reviews r WHERE r.book_id = b.id) AS review_count
  FROM books b`;

const SORTS: Record<string, string> = {
  title: "b.title COLLATE NOCASE",
  price: "b.price_cents",
  year: "b.published_year",
  rating: "avg_rating",
  newest: "b.id",
};

const listQuery = z.object({
  q: z.string().trim().max(100).optional(),
  category: z.string().trim().max(50).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  inStock: z.enum(["true", "false"]).optional(),
  sort: z.enum(["title", "price", "year", "rating", "newest"]).default("title"),
  order: z.enum(["asc", "desc"]).default("asc"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(12),
});

booksRouter.get("/categories", (_req, res) => {
  const rows = db
    .prepare("SELECT category AS name, COUNT(*) AS bookCount FROM books GROUP BY category ORDER BY category")
    .all();
  res.json({ data: rows });
});

booksRouter.get("/", (req, res) => {
  const f = parse(listQuery, req.query);
  const where: string[] = [];
  const params: (string | number)[] = [];
  if (f.q) {
    where.push("(b.title LIKE ? ESCAPE '\\' OR b.author LIKE ? ESCAPE '\\' OR b.isbn LIKE ? ESCAPE '\\')");
    const like = `%${f.q.replace(/[\\%_]/g, "\\$&")}%`;
    params.push(like, like, like);
  }
  if (f.category) (where.push("b.category = ?"), params.push(f.category));
  if (f.minPrice !== undefined) (where.push("b.price_cents >= ?"), params.push(toCents(f.minPrice)));
  if (f.maxPrice !== undefined) (where.push("b.price_cents <= ?"), params.push(toCents(f.maxPrice)));
  if (f.inStock) where.push(f.inStock === "true" ? "b.stock > 0" : "b.stock = 0");
  const clause = where.length ? ` WHERE ${where.join(" AND ")}` : "";

  const { c } = db.prepare(`SELECT COUNT(*) AS c FROM books b${clause}`).get(...params) as { c: number };
  const rows = db
    .prepare(`${SELECT_BOOK}${clause} ORDER BY ${SORTS[f.sort]} ${f.order === "desc" ? "DESC" : "ASC"}, b.id LIMIT ? OFFSET ?`)
    .all(...params, f.limit, (f.page - 1) * f.limit) as BookRow[];
  res.json({ data: rows.map(bookDto), page: f.page, limit: f.limit, total: c, totalPages: Math.ceil(c / f.limit) });
});

function loadBook(id: number): BookRow {
  const row = db.prepare(`${SELECT_BOOK} WHERE b.id = ?`).get(id) as BookRow | undefined;
  if (!row) throw notFound("Book");
  return row;
}

booksRouter.get("/:id", (req, res) => {
  res.json(bookDto(loadBook(parseId(req.params.id))));
});

// ---- Reviews ----
const reviewInput = z.object({
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().min(3, "Comment must be at least 3 characters").max(1000),
});

booksRouter.get("/:id/reviews", (req, res) => {
  const id = parseId(req.params.id);
  loadBook(id);
  const rows = db
    .prepare(
      `SELECT r.id, r.rating, r.comment, r.created_at AS createdAt, u.name AS reviewer
       FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.book_id = ? ORDER BY r.id DESC`,
    )
    .all(id);
  res.json({ data: rows });
});

booksRouter.post("/:id/reviews", requireAuth, (req, res) => {
  const id = parseId(req.params.id);
  loadBook(id);
  const { rating, comment } = parse(reviewInput, req.body);
  if (db.prepare("SELECT 1 FROM reviews WHERE book_id = ? AND user_id = ?").get(id, req.user!.id))
    throw conflict("You have already reviewed this book");
  const r = db
    .prepare("INSERT INTO reviews (book_id, user_id, rating, comment) VALUES (?,?,?,?)")
    .run(id, req.user!.id, rating, comment);
  const row = db
    .prepare(
      `SELECT r.id, r.rating, r.comment, r.created_at AS createdAt, u.name AS reviewer
       FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.id = ?`,
    )
    .get(Number(r.lastInsertRowid));
  res.status(201).json(row);
});

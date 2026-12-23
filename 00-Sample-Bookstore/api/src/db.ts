import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import bcrypt from "bcryptjs";
import { config } from "./config";

fs.mkdirSync(path.dirname(path.resolve(config.dbFile)), { recursive: true });
export const db = new DatabaseSync(config.dbFile === ":memory:" ? ":memory:" : path.resolve(config.dbFile));
db.exec("PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  isbn TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  stock INTEGER NOT NULL CHECK (stock >= 0),
  published_year INTEGER NOT NULL,
  description TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (book_id, user_id)
);
CREATE TABLE IF NOT EXISTS cart_items (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  book_id INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 10),
  PRIMARY KEY (user_id, book_id)
);
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'PLACED',
  subtotal_cents INTEGER NOT NULL,
  shipping_cents INTEGER NOT NULL,
  tax_cents INTEGER NOT NULL,
  total_cents INTEGER NOT NULL,
  payment_method TEXT NOT NULL,
  shipping_address TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  book_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  unit_price_cents INTEGER NOT NULL,
  quantity INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_books_category ON books(category);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
`;

export const SEED_USERS = [
  { name: "Test User", email: "user@samplebooks.test", password: "User@1234", role: "user" },
];

// Fictional titles and authors; descriptions are generated placeholder text.
const SEED_BOOKS: [string, string, string, number, number, number][] = [
  ["The Quiet Compiler", "Maren Holt", "Technology", 34.5, 25, 2019],
  ["Refactoring Rivers", "Dev Anand Rao", "Technology", 42, 18, 2021],
  ["Patterns of the Night Shift", "Ilsa Brandt", "Technology", 29.99, 40, 2018],
  ["Cloud Atlas of Small Things", "Tomas Verde", "Technology", 38.75, 12, 2022],
  ["Testing the Untestable", "Priya Nair", "Technology", 45, 30, 2023],
  ["A Lantern for Marrow Street", "Eliza Crowe", "Mystery", 14.99, 50, 2017],
  ["The Clockmaker's Alibi", "Hugo Ferreira", "Mystery", 16.5, 35, 2020],
  ["Salt on the Window", "Nadia Okafor", "Mystery", 12.99, 8, 2016],
  ["Nine Doors Down", "Rhys Calloway", "Mystery", 18, 22, 2022],
  ["Embers Over Tallow Bay", "Sofia Marchetti", "Fantasy", 19.99, 45, 2021],
  ["The Glass Cartographer", "Idris Vale", "Fantasy", 21.5, 28, 2019],
  ["Moonlit Contracts", "Anouk Ferrant", "Fantasy", 17.25, 0, 2015],
  ["Kingdoms of Ash and Honey", "Bram Tidwell", "Fantasy", 24.99, 33, 2023],
  ["Orbit Without Maps", "Lena Kowalski", "Science Fiction", 22, 27, 2020],
  ["The Last Greenhouse", "Kenji Arai", "Science Fiction", 15.95, 41, 2018],
  ["Signal From Kepler Yard", "Amara Osei", "Science Fiction", 26.4, 16, 2022],
  ["Drift Protocol", "Oskar Lindqvist", "Science Fiction", 13.5, 55, 2014],
  ["Bread, Salt, and Time", "Rosa Delgado", "Cooking", 27.99, 20, 2021],
  ["One Pot, Many Moods", "Haruto Mori", "Cooking", 23.5, 38, 2019],
  ["The Spice Ledger", "Meera Iyer", "Cooking", 31, 14, 2022],
  ["Small Habits, Large Years", "Callum Reid", "Self Help", 16.99, 60, 2020],
  ["The Unhurried Mind", "Yara Haddad", "Self Help", 18.5, 25, 2023],
  ["Letters to a Tired Optimist", "Greta Lund", "Self Help", 14.25, 32, 2017],
  ["A Brief Tour of Everything Old", "Walter Pemberton", "History", 28, 19, 2018],
  ["Roads Before Rome", "Chiara Benedetti", "History", 33.9, 11, 2021],
  ["The Ledger and the Lighthouse", "Samuel Achebe", "History", 25.75, 24, 2016],
  ["Paper Boats", "Mina Park", "Children", 9.99, 70, 2022],
  ["The Dragon Who Hated Mondays", "Felix Abara", "Children", 11.5, 65, 2020],
  ["Pip and the Midnight Garden", "Lucy Hartwell", "Children", 10.25, 48, 2019],
  ["Numbers in the Wild", "Aarav Menon", "Science", 29.5, 17, 2023],
];

function createSchema() {
  db.exec(SCHEMA);
}

export function seed() {
  const insertUser = db.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)");
  for (const u of SEED_USERS) {
    insertUser.run(u.name, u.email, bcrypt.hashSync(u.password, 10), u.role);
  }
  const insertBook = db.prepare(
    "INSERT INTO books (title, author, isbn, category, price_cents, stock, published_year, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
  );
  SEED_BOOKS.forEach(([title, author, category, price, stock, year], i) => {
    const isbn = `978-1-0000-${String(i + 1).padStart(4, "0")}-0`;
    const description = `${title} by ${author} is a ${category.toLowerCase()} title published in ${year}. This is placeholder text for the Sample Bookstore practice app.`;
    insertBook.run(title, author, isbn, category, Math.round(price * 100), stock, year, description);
  });
}

export function resetDatabase() {
  db.exec(`
    PRAGMA foreign_keys = OFF;
    DROP TABLE IF EXISTS order_items; DROP TABLE IF EXISTS orders; DROP TABLE IF EXISTS cart_items;
    DROP TABLE IF EXISTS reviews; DROP TABLE IF EXISTS books; DROP TABLE IF EXISTS users;
    PRAGMA foreign_keys = ON;
  `);
  createSchema();
  seed();
}

export function initDatabase() {
  createSchema();
  const { c } = db.prepare("SELECT COUNT(*) AS c FROM users").get() as { c: number };
  if (c === 0) seed();
}

export function transaction<T>(fn: () => T): T {
  db.exec("BEGIN");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

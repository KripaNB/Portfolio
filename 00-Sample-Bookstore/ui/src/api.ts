export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  price: number;
  stock: number;
  inStock: boolean;
  publishedYear: number;
  description: string;
  averageRating: number | null;
  reviewCount: number;
}
export interface BookPage {
  data: Book[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
export interface User {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin";
}
export interface CartItem {
  bookId: number;
  title: string;
  author: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  stock: number;
}
export interface Cart {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}
export interface Address {
  fullName: string;
  line1: string;
  city: string;
  postalCode: string;
  country: string;
}
export interface Order {
  id: number;
  status: "PLACED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: string;
  shippingAddress: Address;
  createdAt: string;
  customerEmail?: string;
  items?: { bookId: number; title: string; unitPrice: number; quantity: number; lineTotal: number }[];
}
export interface Review {
  id: number;
  rating: number;
  comment: string;
  reviewer: string;
  createdAt: string;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details: { field: string; message: string }[] = [],
  ) {
    super(message);
  }
}

const TOKEN_KEY = "sb_token";
export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t: string) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export async function api<T = unknown>(method: string, path: string, body?: unknown): Promise<T> {
  const token = tokenStore.get();
  const res = await fetch(`/api${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, data?.error?.message ?? `Request failed (${res.status})`, data?.error?.details ?? []);
  }
  return data as T;
}

export const money = (n: number) => `$${n.toFixed(2)}`;

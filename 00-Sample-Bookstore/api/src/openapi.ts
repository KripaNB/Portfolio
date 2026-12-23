import { config } from "./config";

const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
const json = (schema: object) => ({ "application/json": { schema } });
const errorResponse = (description: string) => ({ description, content: json(ref("Error")) });
const idParam = (name = "id") => ({
  name,
  in: "path",
  required: true,
  schema: { type: "integer", minimum: 1 },
});
const secured = [{ bearerAuth: [] }];

const common = {
  400: errorResponse("Validation failed"),
  401: errorResponse("Missing, invalid or expired token"),
  403: errorResponse("Insufficient permissions"),
  404: errorResponse("Resource not found"),
  409: errorResponse("Conflict with current state"),
  429: errorResponse("Too many requests"),
};
const pick = (...codes: (keyof typeof common)[]) => Object.fromEntries(codes.map((c) => [c, common[c]]));

const bookQuery = [
  { name: "q", in: "query", schema: { type: "string" }, description: "Search title, author or ISBN" },
  { name: "category", in: "query", schema: { type: "string" } },
  { name: "minPrice", in: "query", schema: { type: "number", minimum: 0 } },
  { name: "maxPrice", in: "query", schema: { type: "number", minimum: 0 } },
  { name: "inStock", in: "query", schema: { type: "string", enum: ["true", "false"] } },
  { name: "sort", in: "query", schema: { type: "string", enum: ["title", "price", "year", "rating", "newest"], default: "title" } },
  { name: "order", in: "query", schema: { type: "string", enum: ["asc", "desc"], default: "asc" } },
  { name: "page", in: "query", schema: { type: "integer", minimum: 1, default: 1 } },
  { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 100, default: 12 } },
];

export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Sample Bookstore API",
    version: "1.0.0",
    description:
      "REST API of a sample bookstore built as a system under test for API, UI, performance and security testing practice.\n\n" +
      "**Seed account** (after `POST /api/test/reset` or first start): `user@samplebooks.test` / `User@1234`.\n\n" +
      "Authenticate with `POST /api/auth/login`, then click **Authorize** and paste the token.\n\n" +
      "Errors use the shape `{ \"error\": { \"code\", \"message\", \"details\" } }`.",
  },
  servers: [{ url: `http://localhost:${config.port}` }],
  tags: [
    { name: "Health" },
    { name: "Auth" },
    { name: "Books" },
    { name: "Reviews" },
    { name: "Cart" },
    { name: "Orders" },
    { name: "Test helpers", description: "Available only when ENABLE_TEST_ENDPOINTS=true" },
  ],
  paths: {
    "/api/health": {
      get: { tags: ["Health"], summary: "Service health", responses: { 200: { description: "OK", content: json({ type: "object", properties: { status: { type: "string", example: "ok" }, uptimeSeconds: { type: "number" } } }) } } },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"], summary: "Log in and receive a JWT",
        requestBody: { required: true, content: json(ref("LoginRequest")) },
        responses: { 200: { description: "OK", content: json(ref("AuthResponse")) }, ...pick(400, 401, 429) },
      },
    },
    "/api/auth/me": {
      get: { tags: ["Auth"], summary: "Current user profile", security: secured, responses: { 200: { description: "OK", content: json(ref("User")) }, ...pick(401) } },
    },
    "/api/books": {
      get: {
        tags: ["Books"], summary: "Search and list books", parameters: bookQuery,
        responses: { 200: { description: "Paged list", content: json(ref("BookPage")) }, ...pick(400) },
      },
    },
    "/api/books/categories": {
      get: { tags: ["Books"], summary: "List categories with book counts", responses: { 200: { description: "OK", content: json({ type: "object", properties: { data: { type: "array", items: { type: "object", properties: { name: { type: "string" }, bookCount: { type: "integer" } } } } } }) } } },
    },
    "/api/books/{id}": {
      parameters: [idParam()],
      get: { tags: ["Books"], summary: "Get a book", responses: { 200: { description: "OK", content: json(ref("Book")) }, ...pick(400, 404) } },
    },
    "/api/books/{id}/reviews": {
      parameters: [idParam()],
      get: { tags: ["Reviews"], summary: "List reviews of a book", responses: { 200: { description: "OK", content: json({ type: "object", properties: { data: { type: "array", items: ref("Review") } } }) }, ...pick(400, 404) } },
      post: {
        tags: ["Reviews"], summary: "Review a book (one review per user)", security: secured,
        requestBody: { required: true, content: json(ref("ReviewInput")) },
        responses: { 201: { description: "Created", content: json(ref("Review")) }, ...pick(400, 401, 404, 409) },
      },
    },
    "/api/cart": {
      get: { tags: ["Cart"], summary: "Get my cart with totals", security: secured, responses: { 200: { description: "OK", content: json(ref("Cart")) }, ...pick(401) } },
      delete: { tags: ["Cart"], summary: "Empty my cart", security: secured, responses: { 204: { description: "Emptied" }, ...pick(401) } },
    },
    "/api/cart/items": {
      post: {
        tags: ["Cart"], summary: "Add a book to the cart (quantities are added together)", security: secured,
        requestBody: { required: true, content: json({ type: "object", required: ["bookId", "quantity"], properties: { bookId: { type: "integer", example: 1 }, quantity: { type: "integer", minimum: 1, maximum: 10, example: 1 } } }) },
        responses: { 201: { description: "Updated cart", content: json(ref("Cart")) }, ...pick(400, 401, 404, 409) },
      },
    },
    "/api/cart/items/{bookId}": {
      parameters: [idParam("bookId")],
      patch: {
        tags: ["Cart"], summary: "Set quantity of a cart item", security: secured,
        requestBody: { required: true, content: json({ type: "object", required: ["quantity"], properties: { quantity: { type: "integer", minimum: 1, maximum: 10 } } }) },
        responses: { 200: { description: "Updated cart", content: json(ref("Cart")) }, ...pick(400, 401, 404, 409) },
      },
      delete: { tags: ["Cart"], summary: "Remove an item from the cart", security: secured, responses: { 200: { description: "Updated cart", content: json(ref("Cart")) }, ...pick(400, 401, 404) } },
    },
    "/api/orders": {
      post: {
        tags: ["Orders"], summary: "Checkout: create an order from the cart", description: "Decrements stock and empties the cart. Tax is 8%; shipping is 4.99 unless the subtotal is 50 or more.", security: secured,
        requestBody: { required: true, content: json(ref("CheckoutRequest")) },
        responses: { 201: { description: "Created", content: json(ref("Order")) }, ...pick(400, 401, 409) },
      },
      get: { tags: ["Orders"], summary: "List my orders", security: secured, responses: { 200: { description: "OK", content: json({ type: "object", properties: { data: { type: "array", items: ref("Order") } } }) }, ...pick(401) } },
    },
    "/api/orders/{id}": {
      parameters: [idParam()],
      get: { tags: ["Orders"], summary: "Get one of my orders", description: "Returns 404 for orders owned by other users.", security: secured, responses: { 200: { description: "OK", content: json(ref("Order")) }, ...pick(400, 401, 404) } },
    },
    "/api/orders/{id}/cancel": {
      parameters: [idParam()],
      post: { tags: ["Orders"], summary: "Cancel my order (only while PLACED); restocks books", security: secured, responses: { 200: { description: "OK", content: json(ref("Order")) }, ...pick(400, 401, 404, 409) } },
    },
    "/api/test/reset": {
      post: { tags: ["Test helpers"], summary: "Reset database to seed data", description: "If TEST_TOKEN is configured, send it in the X-Test-Token header.", parameters: [{ name: "X-Test-Token", in: "header", schema: { type: "string" } }], responses: { 200: { description: "Reset done" }, ...pick(403) } },
    },
    "/api/test/slow": {
      get: { tags: ["Test helpers"], summary: "Respond after a delay (max 10000 ms)", parameters: [{ name: "ms", in: "query", schema: { type: "integer", minimum: 0, maximum: 10000, default: 1000 } }], responses: { 200: { description: "OK" }, ...pick(400, 403) } },
    },
  },
  components: {
    securitySchemes: { bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" } },
    schemas: {
      Error: {
        type: "object",
        properties: {
          error: {
            type: "object",
            properties: {
              code: { type: "string", example: "BAD_REQUEST" },
              message: { type: "string" },
              details: { type: "array", items: { type: "object", properties: { field: { type: "string" }, message: { type: "string" } } } },
            },
          },
        },
      },
      LoginRequest: {
        type: "object", required: ["email", "password"],
        properties: { email: { type: "string", example: "user@samplebooks.test" }, password: { type: "string", example: "User@1234" } },
      },
      User: {
        type: "object",
        properties: { id: { type: "integer" }, name: { type: "string" }, email: { type: "string" }, role: { type: "string", enum: ["user", "admin"] }, createdAt: { type: "string" } },
      },
      AuthResponse: { type: "object", properties: { token: { type: "string" }, user: ref("User") } },
      Book: {
        type: "object",
        properties: {
          id: { type: "integer" }, title: { type: "string" }, author: { type: "string" }, isbn: { type: "string" }, category: { type: "string" },
          price: { type: "number" }, stock: { type: "integer" }, inStock: { type: "boolean" }, publishedYear: { type: "integer" },
          description: { type: "string" }, averageRating: { type: "number", nullable: true }, reviewCount: { type: "integer" },
        },
      },
      BookPage: {
        type: "object",
        properties: { data: { type: "array", items: ref("Book") }, page: { type: "integer" }, limit: { type: "integer" }, total: { type: "integer" }, totalPages: { type: "integer" } },
      },
      ReviewInput: {
        type: "object", required: ["rating", "comment"],
        properties: { rating: { type: "integer", minimum: 1, maximum: 5 }, comment: { type: "string", minLength: 3 } },
      },
      Review: {
        type: "object",
        properties: { id: { type: "integer" }, rating: { type: "integer" }, comment: { type: "string" }, reviewer: { type: "string" }, createdAt: { type: "string" } },
      },
      Cart: {
        type: "object",
        properties: {
          items: {
            type: "array",
            items: { type: "object", properties: { bookId: { type: "integer" }, title: { type: "string" }, author: { type: "string" }, unitPrice: { type: "number" }, quantity: { type: "integer" }, lineTotal: { type: "number" }, stock: { type: "integer" } } },
          },
          itemCount: { type: "integer" }, subtotal: { type: "number" }, shipping: { type: "number" }, tax: { type: "number" }, total: { type: "number" },
        },
      },
      Address: {
        type: "object", required: ["fullName", "line1", "city", "postalCode", "country"],
        properties: { fullName: { type: "string", example: "Jane Tester" }, line1: { type: "string", example: "12 Example Street" }, city: { type: "string", example: "Springfield" }, postalCode: { type: "string", example: "12345" }, country: { type: "string", example: "Testland" } },
      },
      CheckoutRequest: {
        type: "object", required: ["shippingAddress", "paymentMethod"],
        properties: { shippingAddress: ref("Address"), paymentMethod: { type: "string", enum: ["card", "paypal", "cash_on_delivery"] } },
      },
      Order: {
        type: "object",
        properties: {
          id: { type: "integer" }, status: { type: "string", enum: ["PLACED", "SHIPPED", "DELIVERED", "CANCELLED"] },
          subtotal: { type: "number" }, shipping: { type: "number" }, tax: { type: "number" }, total: { type: "number" },
          paymentMethod: { type: "string" }, shippingAddress: ref("Address"), createdAt: { type: "string" }, customerEmail: { type: "string" },
          items: { type: "array", items: { type: "object", properties: { bookId: { type: "integer" }, title: { type: "string" }, unitPrice: { type: "number" }, quantity: { type: "integer" }, lineTotal: { type: "number" } } } },
        },
      },
    },
  },
};

# Sample Bookstore

A small bookstore app to practise test automation on (UI, API, performance, security).
React UI + Node/Express API + Swagger docs. All data is fictional.
The catalog displays up to eight books on one page; the API retains the full catalog for testing.

## Run it locally

Needs Node.js 22.13 or newer.

```powershell
cd 00-Sample-Bookstore
npm run setup    # one time: installs api + ui dependencies
npm start        # builds and starts everything
```

| What | URL |
|------|-----|
| App (UI) | http://localhost:3000 |
| **Swagger docs** | http://localhost:3000/api-docs |
| OpenAPI JSON (for Postman import) | http://localhost:3000/api-docs.json |

Stop with `Ctrl+C`. Data is kept in `api/data/bookstore.db`.

## Login (already created)

| Role  | Email                    | Password    |
|-------|--------------------------|-------------|
| User  | `user@samplebooks.test`  | `User@1234` |

The login page also shows this account with a **Fill** button. Sign in to view the bookstore and cart.
Existing database accounts are preserved, but no account has admin privileges.

## Using Swagger

1. Open http://localhost:3000/api-docs
2. Run `POST /api/auth/login` (Try it out → Execute) with an account above and copy the `token`.
3. Click **Authorize**, paste the token, confirm.
4. Call any protected endpoint (cart or orders).

In Postman: Import → Link → `http://localhost:3000/api-docs.json`.

## For your tests

- Reset data before a test run: `POST /api/test/reset` (restores the seed data and the accounts above).
- `GET /api/test/slow?ms=2000` responds after a delay (timeouts / waits).
- Login is rate limited (20 per minute) and returns `429`. For load tests run
  `$env:DISABLE_RATE_LIMIT="true"; npm start`.
- Business rules: tax 8 %, shipping $4.99 unless subtotal ≥ $50, max 10 copies per book in a cart,
  stock drops on checkout and returns on cancel, users can only see their own orders.


## Layout

```text
api/   Express API, SQLite database, OpenAPI spec (src/openapi.ts)
ui/    React UI (src/pages)
```

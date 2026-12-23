# Requirements - Sample Bookstore

23 December 2026


## 1. Purpose and scope

Provide a local bookstore application for practising manual, UI, API and exploratory performance testing. A user signs in, browses a small catalog and completes a simulated purchase. The application uses fictional data and does not take real payments.

Registration, real payments, delivery and production deployment are outside the scope of this practice app. The simplified UI does not need search, category filters, sorting or pagination; these capabilities remain available through the book API.

## 2. Functional requirements

| ID | Requirement / acceptance criteria |
|---|---|
| <a id="req-auth-01"></a>REQ-AUTH-01 | A logged-out user landing on the app or requesting a protected book, cart, checkout or order page is sent to login. Books and Cart navigation is hidden until login; the login page has no duplicate header login link. After login, return to a requested protected page when applicable. |
| <a id="req-auth-02"></a>REQ-AUTH-02 | The seeded account can log in with valid credentials. Invalid credentials do not start a session and receive a generic error. Validate malformed email and empty password; normalize email by trimming whitespace and ignoring case. |
| <a id="req-auth-03"></a>REQ-AUTH-03 | Restore a valid session after reload. Logging out removes the local session and prevents access to protected UI pages. Protected profile requests with missing or invalid bearer tokens return 401. |
| <a id="req-auth-04"></a>REQ-AUTH-04 | With default rate limits enabled, allow up to 20 login requests per client per minute; subsequent requests within the window return 429. Configuration may disable the limit for isolated tests. |
| <a id="req-auth-05"></a>REQ-AUTH-05 | Do not provide registration or admin/book-management flows or their removed API operations. |
| <a id="req-cat-01"></a>REQ-CAT-01 | Show at most eight books on one UI page, without search, filter, sort or pagination controls. The API can return the larger seeded catalog. Show an empty-state message when no books exist. |
| <a id="req-cat-02"></a>REQ-CAT-02 | Show each book's identifying information, price, rating and availability; allow a user to open details and return to the catalog. Report invalid or unknown book IDs. Disable adding an out-of-stock book from its detail page. |
| <a id="req-cat-03"></a>REQ-CAT-03 | The book API supports search, category, stock and price filters, sorting, pagination and category counts. Invalid parameters or IDs are rejected; an unknown book returns 404. Book and review reads are currently public even though the UI requires login. |
| <a id="req-rev-01"></a>REQ-REV-01 | Show reviews and an empty state where appropriate. A signed-in user may submit one review per book, with an integer rating from 1 to 5 and a trimmed comment of 3 to 1,000 characters. Reject duplicates and invalid submissions; update the displayed review count and average. |
| <a id="req-cart-01"></a>REQ-CART-01 | Signed-in users can add books, update quantities, remove individual lines and clear their cart. Repeated additions of the same book combine into one line; the cart and navigation count reflect the saved quantities. |
| <a id="req-cart-02"></a>REQ-CART-02 | A cart may contain 1 to 10 whole copies of each book, limited by available stock. Reject invalid quantities, quantities exceeding the limit or stock, and changes to a missing line without modifying the cart. |
| <a id="req-price-01"></a>REQ-PRICE-01 | Calculate subtotal from unit prices and quantities. Tax is 8% of subtotal, rounded to cents. Shipping is $4.99 for a non-empty cart below $50 and free at $50 or above; total is subtotal plus tax and shipping. An empty cart has no shipping charge. |
| <a id="req-order-01"></a>REQ-ORDER-01 | Checkout requires a non-empty cart, valid shipping address and one of card, PayPal or cash on delivery. On success, show a PLACED order with its items, totals, address and selected method. Clearly state that payment is simulated. |
| <a id="req-order-02"></a>REQ-ORDER-02 | Successful checkout clears the cart and reduces stock by purchased quantities. If stock is no longer sufficient, reject checkout without creating a partial order, reducing stock or clearing the cart. |
| <a id="req-order-03"></a>REQ-ORDER-03 | Users can view their own order history and details. A PLACED order can be cancelled once, changing its status to CANCELLED and restoring its stock. Reject repeat cancellation and return 404 for nonexistent or other users' orders. |
| <a id="req-api-01"></a>REQ-API-01 | Provide a health endpoint, Swagger UI and OpenAPI JSON. Document API operations, authentication, response shapes and errors consistently with actual behavior. |
| <a id="req-api-02"></a>REQ-API-02 | Cart and order operations, profile access and review submission require authentication; users can access only their own orders. Return appropriate error statuses and readable API errors for invalid input, malformed or oversized JSON, and unknown API endpoints. Do not expose password hashes in user profiles. |
| <a id="req-help-01"></a>REQ-HELP-01 | When enabled for local testing, reset restores the seed state and the slow helper delays a response by a valid integer between 0 and 10,000 ms. Helpers can be disabled or protected with a configured test token. Reset is destructive and must only be used on a disposable instance. |

## 3. Quality and testability requirements

| ID | Requirement / acceptance criteria |
|---|---|
| <a id="req-qual-01"></a>REQ-QUAL-01 | Provide meaningful control names, keyboard access and visible focus; make errors discoverable. Mask the password. Essential controls and totals should remain usable at narrow and desktop sizes. |
| <a id="req-qual-02"></a>REQ-QUAL-02 | Support the main user journey in Chromium and assess it in another available browser. Record browser and version with results. |
| <a id="req-qual-03"></a>REQ-QUAL-03 | Enable an isolated exploratory API workload and record workload, response times and errors. Agree measurable performance targets before using them as pass/fail criteria. |

## 4. Open points

- Confirm whether public book and review reads should remain available without authentication.
- Agree performance targets and supported browser versions before treating them as acceptance criteria.

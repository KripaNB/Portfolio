# Test Cases - Sample Bookstore

## Login and session

### TC-AUTH-01: Log in and open the catalog

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-AUTH-01](00-Requirements.md#req-auth-01) |
| Test steps | 1. Open a fresh browser session and navigate to `http://localhost:3000/`.<br>2. Confirm the login form is displayed.<br>3. Select **Fill** and then **Log in**.<br>4. Count the displayed book cards on the catalog page. |
| Expected result | Login appears first; after login the catalog displays eight seeded books. |
| Recorded result | PASS |

### TC-AUTH-02: Protect direct UI routes

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-AUTH-01](00-Requirements.md#req-auth-01) |
| Test steps | 1. Open a fresh browser session without a stored token.<br>2. Enter `/books/1` in the address bar and observe the destination and header.<br>3. Repeat with `/cart`, `/checkout` and `/orders`, one route at a time.<br>4. Check the header for Books and Cart after each redirect. |
| Expected result | Each protected UI route redirects to login; Books and Cart navigation is hidden. |
| Recorded result | NOT RUN |

### TC-AUTH-03: Reject an incorrect password

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-AUTH-02](00-Requirements.md#req-auth-02) |
| Test steps | 1. Open the login page while logged out.<br>2. Enter `user@samplebooks.test` and `WrongPassword1`.<br>3. Select **Log in**.<br>4. Inspect the error, current page and header. |
| Expected result | Login is rejected; an error is shown; the user remains logged out. |
| Recorded result | NOT RUN |

### TC-AUTH-04: Reject an unknown account

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-AUTH-02](00-Requirements.md#req-auth-02) |
| Test steps | 1. Open the login page while logged out.<br>2. Enter `unknown@example.test` and `WrongPassword1`.<br>3. Select **Log in**.<br>4. Read the error message and verify the session has not started. |
| Expected result | Login is rejected with a generic invalid-credentials message. |
| Recorded result | NOT RUN |

### TC-AUTH-05: Validate malformed email

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-AUTH-02](00-Requirements.md#req-auth-02) |
| Test steps | 1. Open the login page and enter `not-an-email` and `User@1234`.<br>2. Submit the form and observe browser or application validation.<br>3. Send `POST /api/auth/login` with JSON `{"email":"not-an-email","password":"User@1234"}`.<br>4. Inspect the HTTP status and `error.details`. |
| Expected result | The UI prevents invalid input or reports an error; API returns 400 validation details. |
| Recorded result | NOT RUN |

### TC-AUTH-06: Validate an empty password

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-AUTH-02](00-Requirements.md#req-auth-02) |
| Test steps | 1. Open login, enter `user@samplebooks.test`, leave the password empty and submit.<br>2. Observe the form response and whether a session starts.<br>3. Send `POST /api/auth/login` with JSON `{"email":"user@samplebooks.test","password":""}`.<br>4. Inspect the HTTP status and validation message. |
| Expected result | No session is created; validation indicates password is required. |
| Recorded result | NOT RUN |

### TC-AUTH-07: Normalize the email at login

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-AUTH-02](00-Requirements.md#req-auth-02) |
| Test steps | 1. Open login while logged out.<br>2. Enter ` USER@SAMPLEBOOKS.TEST ` with a leading and trailing space.<br>3. Enter `User@1234` and select **Log in**.<br>4. Verify that the catalog and signed-in user name appear. |
| Expected result | Email is normalized; valid credentials log in successfully. |
| Recorded result | NOT RUN |

### TC-AUTH-08: Check the logged-out header

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-AUTH-01](00-Requirements.md#req-auth-01) |
| Test steps | 1. Open `/login` in a fresh browser session.<br>2. Inspect the header and the links around the login form.<br>3. Look specifically for a duplicate Log in link, Register, Books and Cart.<br>4. Record any unexpected link. |
| Expected result | No duplicate header login link, registration link, Books link, or Cart link appears. |
| Recorded result | NOT RUN |

### TC-AUTH-09: Restore a valid session

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-AUTH-03](00-Requirements.md#req-auth-03) |
| Test steps | 1. Log in with the seeded account and wait for the catalog.<br>2. Reload the current page using the browser.<br>3. Wait for session restoration to finish.<br>4. Select **Cart** and confirm the protected page opens without another login. |
| Expected result | Valid session is restored and protected navigation remains available. |
| Recorded result | NOT RUN |

### TC-AUTH-10: Prevent access after logout

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-AUTH-03](00-Requirements.md#req-auth-03) |
| Test steps | 1. Log in with the seeded account and open Cart.<br>2. Select **Log out**.<br>3. Enter `/cart` directly, then use the browser Back button.<br>4. Inspect each page and confirm protected content is not shown. |
| Expected result | Logged-out user is returned to login; protected page content is not shown. |
| Recorded result | NOT RUN |

### TC-AUTH-11: Return to a requested page after login

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-AUTH-01](00-Requirements.md#req-auth-01) |
| Test steps | 1. In a fresh session open `http://localhost:3000/cart`.<br>2. Confirm the login page is displayed.<br>3. Use **Fill** and select **Log in**.<br>4. Observe which page opens after successful authentication. |
| Expected result | The user is redirected back to /cart after authentication. |
| Recorded result | NOT RUN |

### TC-AUTH-12: Reject missing and invalid tokens

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-AUTH-03](00-Requirements.md#req-auth-03) |
| Test steps | 1. Send `GET /api/auth/me` without an Authorization header.<br>2. Record the status and error response.<br>3. Repeat with `Authorization: Bearer invalid-token`.<br>4. Compare the two responses. |
| Expected result | Both requests return 401 with an error response. |
| Recorded result | NOT RUN |

### TC-AUTH-13: Apply the login rate limit

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-AUTH-04](00-Requirements.md#req-auth-04) |
| Test steps | 1. Start a fresh isolated server with the default rate-limit settings.<br>2. From one client, send 21 `POST /api/auth/login` requests with a valid-format email and wrong password within one minute.<br>3. Record each response status in order.<br>4. Check the 21st status and compare the earlier responses with normal login failures. |
| Expected result | The 21st request within one minute receives 429; earlier attempts use their normal response codes. |
| Recorded result | NOT RUN |

### TC-AUTH-14: Confirm registration is unavailable

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-AUTH-05](00-Requirements.md#req-auth-05) |
| Test steps | 1. Send `POST /api/auth/register` with an empty JSON object.<br>2. Record the HTTP status.<br>3. Open `/register` in a browser.<br>4. Inspect the page and navigation for any registration flow. |
| Expected result | API returns 404; UI shows its not-found page; no registration flow is available. |
| Recorded result | NOT RUN |

## Catalog and book details

### TC-CAT-01: Display a single catalog page

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CAT-01](00-Requirements.md#req-cat-01) |
| Test steps | 1. Reset the isolated database and log in with the seeded account.<br>2. Wait for the catalog to load.<br>3. Count the book cards and inspect the page for search, filters, sorting and pagination.<br>4. Record the displayed count and controls. |
| Expected result | Catalog shows at most eight book cards on one page, with no search, filter, sort or pagination controls. |
| Recorded result | NOT RUN |

### TC-CAT-02: Open a book from its card

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-02](00-Requirements.md#req-cat-02) |
| Test steps | 1. Log in and choose a visible book card.<br>2. Record its title, author, category, price, stock and rating.<br>3. Select the title to open its details.<br>4. Compare the detail information with the selected card. |
| Expected result | Title, author, category, price, stock and rating are shown; details match the selected book. |
| Recorded result | NOT RUN |

### TC-CAT-03: Return from book details

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-02](00-Requirements.md#req-cat-02) |
| Test steps | 1. Log in and select a visible book title.<br>2. Wait for the details page to load.<br>3. Select **Back to books**.<br>4. Confirm the catalog and its book cards are visible. |
| Expected result | The catalog is shown again. |
| Recorded result | NOT RUN |

### TC-CAT-04: Handle invalid and unknown book IDs

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-02](00-Requirements.md#req-cat-02) |
| Test steps | 1. Log in, then open `/books/999999` directly.<br>2. Record the displayed message.<br>3. Open `/books/abc` directly.<br>4. Record the displayed message and check that no book details are shown. |
| Expected result | The UI shows the corresponding not-found or invalid-ID error, not book content. |
| Recorded result | NOT RUN |

### TC-CAT-05: Display an out-of-stock book

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CAT-02](00-Requirements.md#req-cat-02) |
| Test steps | 1. Reset the isolated database and log in.<br>2. Open `/books/12`, the seeded out-of-stock book.<br>3. Inspect its stock text.<br>4. Attempt to use **Add to cart** and check whether it is disabled. |
| Expected result | Out-of-stock text is visible and Add to cart is disabled. |
| Recorded result | NOT RUN |

### TC-CAT-06: Handle a catalog API failure

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-01](00-Requirements.md#req-cat-01) |
| Test steps | 1. Log in and arrange the reusable mock for `GET /api/books?limit=8` to return HTTP 500.<br>2. Navigate to `/` or reload the catalog after enabling the mock.<br>3. Wait for the intercepted response to complete.<br>4. Inspect the page for an error and whether loading ends. |
| Expected result | An actionable catalog error is shown instead of an indefinite loading state. |
| Recorded result | NOT RUN |

### TC-CAT-07: Display an empty catalog

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-01](00-Requirements.md#req-cat-01) |
| Test steps | 1. Prepare the `empty-books` fixture in a disposable database using the shared fixture procedure.<br>2. Start the app against that database and log in.<br>3. Open the catalog.<br>4. Inspect the empty-state message and count the book cards. |
| Expected result | An empty-state message is shown, without book cards. |
| Recorded result | NOT RUN |

### TC-CAT-08: Compare full API catalog and UI

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-01](00-Requirements.md#req-cat-01) |
| Test steps | 1. Reset the isolated database and log in.<br>2. Count the visible book cards.<br>3. Send `GET /api/books?limit=100`.<br>4. Compare the API `data` length with the number displayed in the UI. |
| Expected result | API returns the full seeded catalog; the UI still displays at most eight books. |
| Recorded result | NOT RUN |

## Reviews

### TC-REV-01: Show an empty review list

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-REV-01](00-Requirements.md#req-rev-01) |
| Test steps | 1. Reset the isolated database and log in.<br>2. Open `/books/1`.<br>3. Scroll to **Reviews**.<br>4. Inspect the review count and empty-state message. |
| Expected result | The review section shows that there are no reviews. |
| Recorded result | NOT RUN |

### TC-REV-02: Submit a review

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-REV-01](00-Requirements.md#req-rev-01) |
| Test steps | 1. Reset the isolated database, log in and open `/books/1`.<br>2. In **Write a review**, select rating `5` and enter `Great read`.<br>3. Select **Submit review** and wait for the page to update.<br>4. Check the review text, reviewer, displayed rating, average and review count. |
| Expected result | Review appears with reviewer and rating; book average and count update. |
| Recorded result | NOT RUN |

### TC-REV-03: Reject a duplicate review

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-REV-01](00-Requirements.md#req-rev-01) |
| Test steps | 1. Reset the isolated database, log in and open `/books/1`.<br>2. Submit a review with rating `5` and comment `Great read`.<br>3. Submit a second review for the same book with rating `4` and comment `Another review`.<br>4. Inspect the visible error and the response status in the browser network panel. |
| Expected result | The second submission is rejected with 409 and a visible error. |
| Recorded result | NOT RUN |

### TC-REV-04: Validate review rating boundaries

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-REV-01](00-Requirements.md#req-rev-01) |
| Test steps | 1. Obtain a bearer token for the seeded account.<br>2. For each rating `0`, `6` and `2.5`, send `POST /api/books/1/reviews` with that rating and comment `Valid comment`.<br>3. Record the HTTP status for each request.<br>4. GET `/api/books/1/reviews` and check that none of the invalid reviews was created. |
| Expected result | Each request returns 400; no review is created. |
| Recorded result | NOT RUN |

### TC-REV-05: Validate review comment length

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-REV-01](00-Requirements.md#req-rev-01) |
| Test steps | 1. Obtain a bearer token and send a review for book 1 with rating `5` and comment `ok`.<br>2. Send another review with rating `5` and a comment of 1001 characters; generate the value with `'x'.repeat(1001)` in a JavaScript console if useful.<br>3. Record both response statuses.<br>4. GET `/api/books/1/reviews` and confirm neither invalid review was created. |
| Expected result | Each invalid comment receives 400; no review is created. |
| Recorded result | NOT RUN |

### TC-REV-06: Check review authentication and book existence

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-REV-01](00-Requirements.md#req-rev-01), [REQ-API-02](00-Requirements.md#req-api-02) |
| Test steps | 1. Send `POST /api/books/1/reviews` without a bearer token using `{"rating":5,"comment":"Valid comment"}`.<br>2. Record the status.<br>3. Obtain a token and send the same payload to `/api/books/999999/reviews`.<br>4. Compare the two response statuses. |
| Expected result | Requests return 401 and 404 respectively. |
| Recorded result | NOT RUN |

### TC-REV-07: Calculate the average of two reviews

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-REV-01](00-Requirements.md#req-rev-01) |
| Test steps | 1. Reset the isolated database and prepare the `second-user` fixture.<br>2. Obtain tokens for the seeded user and the fixture user.<br>3. Using separate tokens, POST reviews for book 1 with ratings `4` and `5` and valid comments.<br>4. GET the book and its reviews; check the two reviews, average and count. |
| Expected result | Review list has both entries; average is 4.5 and count is 2. |
| Recorded result | NOT RUN |

## Cart and pricing

### TC-CART-01: Add one book to the cart

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CART-01](00-Requirements.md#req-cart-01) |
| Test steps | 1. Reset the isolated database and log in.<br>2. Open `/books/1`, leave quantity at `1`, and select **Add to cart**.<br>3. Wait for confirmation and select **Cart**.<br>4. Check the item, quantity and header cart count. |
| Expected result | Cart contains book 1, quantity 1; navigation count is 1. |
| Recorded result | NOT RUN |

### TC-CART-02: Add the same book twice

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CART-01](00-Requirements.md#req-cart-01) |
| Test steps | 1. Reset the isolated database, log in and open `/books/1`.<br>2. Add quantity `1` and wait for confirmation.<br>3. Add quantity `1` again and open Cart.<br>4. Check the number of cart lines, quantity and header badge. |
| Expected result | One cart line has quantity 2 and the badge shows 2. |
| Recorded result | NOT RUN |

### TC-CART-03: Calculate totals above free shipping

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-PRICE-01](00-Requirements.md#req-price-01) |
| Test steps | 1. Reset the isolated database, log in and open `/books/1`.<br>2. Set quantity to `2`, select **Add to cart** and open Cart.<br>3. Read the subtotal, shipping, tax and total.<br>4. Compare each value with the expected amounts. |
| Expected result | Subtotal $69.00, shipping $0.00, tax $5.52 and total $74.52. |
| Recorded result | NOT RUN |

### TC-CART-04: Calculate totals below free shipping

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-PRICE-01](00-Requirements.md#req-price-01) |
| Test steps | 1. Reset the isolated database, log in and open `/books/1`.<br>2. Add quantity `1` and open Cart.<br>3. Read the subtotal, shipping, tax and total.<br>4. Compare each value with the expected amounts. |
| Expected result | Subtotal $34.50, shipping $4.99, tax $2.76 and total $42.25. |
| Recorded result | NOT RUN |

### TC-CART-05: Check the free-shipping boundary

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-PRICE-01](00-Requirements.md#req-price-01) |
| Test steps | 1. Reset the disposable database and prepare the `price-4999` fixture; restart the app.<br>2. Add one copy of book 1 and record subtotal, shipping, tax and total.<br>3. Reset, prepare `price-5000`, restart and repeat.<br>4. Reset, prepare `price-5001`, restart and repeat; compare all three totals against the expected boundary rule. |
| Expected result | Shipping is $4.99 below $50, and $0.00 at or above $50; tax is 8% rounded to cents. |
| Recorded result | NOT RUN |

### TC-CART-06: Update a cart quantity

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CART-01](00-Requirements.md#req-cart-01) |
| Test steps | 1. Reset the isolated database, log in and add one copy of book 1.<br>2. Open Cart and change the quantity field from `1` to `3`.<br>3. Move focus away from the field and wait for the update.<br>4. Check the line and totals, header badge, and `GET /api/cart` using the bearer token. |
| Expected result | API and displayed quantity, line total, totals and badge update to 3. |
| Recorded result | NOT RUN |

### TC-CART-07: Accept the maximum cart quantity

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CART-02](00-Requirements.md#req-cart-02) |
| Test steps | 1. Reset the isolated database and obtain the seeded user's token.<br>2. Send `POST /api/cart/items` with `{"bookId":1,"quantity":10}`.<br>3. Record the status and returned quantity.<br>4. GET `/api/cart` and check the saved quantity and stock availability. |
| Expected result | Quantity 10 is accepted when sufficient stock is available. |
| Recorded result | NOT RUN |

### TC-CART-08: Reject invalid cart quantities

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CART-02](00-Requirements.md#req-cart-02) |
| Test steps | 1. Reset the isolated database and obtain a bearer token.<br>2. Send separate `POST /api/cart/items` requests for book 1 with quantities `0`, `-1`, `11`, `1.5` and `"2"`.<br>3. Record the status of each request.<br>4. GET `/api/cart` and verify no invalid request added an item. |
| Expected result | Each invalid payload returns 400 and the cart remains unchanged. |
| Recorded result | NOT RUN |

### TC-CART-09: Reject an accumulated quantity over ten

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CART-02](00-Requirements.md#req-cart-02) |
| Test steps | 1. Reset the isolated database and obtain a bearer token.<br>2. POST book 1 with quantity `10` and confirm it is added.<br>3. POST book 1 again with quantity `1`.<br>4. Inspect the second response and GET the cart to check the saved quantity. |
| Expected result | Second request returns 409 and existing cart quantity remains 10. |
| Recorded result | NOT RUN |

### TC-CART-10: Reject adding an out-of-stock book

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CART-02](00-Requirements.md#req-cart-02) |
| Test steps | 1. Reset the isolated database and obtain a bearer token.<br>2. GET `/api/books/12` and record its stock.<br>3. POST `/api/cart/items` with `{"bookId":12,"quantity":1}`.<br>4. Inspect the response and GET the cart. |
| Expected result | Request returns 409 because stock is zero; cart does not change. |
| Recorded result | NOT RUN |

### TC-CART-11: Reject changes to a missing cart line

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CART-01](00-Requirements.md#req-cart-01), [REQ-CART-02](00-Requirements.md#req-cart-02) |
| Test steps | 1. Reset the isolated database and obtain a bearer token.<br>2. PATCH `/api/cart/items/1` with `{"quantity":2}` while the cart is empty.<br>3. DELETE `/api/cart/items/1`.<br>4. Record both statuses and GET the cart to confirm its state. |
| Expected result | Each operation returns 404 and the cart is unchanged. |
| Recorded result | NOT RUN |

### TC-CART-12: Remove a line and clear the cart

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CART-01](00-Requirements.md#req-cart-01), [REQ-PRICE-01](00-Requirements.md#req-price-01) |
| Test steps | 1. Reset the isolated database, log in, and add one copy each of books 1 and 2.<br>2. Open Cart and select **Remove** for one of the two lines.<br>3. Check that only the chosen line disappeared.<br>4. Select **Clear cart**, then inspect the empty state and header badge. |
| Expected result | The chosen line is removed; clearing leaves an empty cart and badge 0. |
| Recorded result | NOT RUN |

### TC-CART-13: Require authentication for cart operations

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-API-02](00-Requirements.md#req-api-02) |
| Test steps | 1. Remove the Authorization header or use a fresh API client.<br>2. Send GET and DELETE to `/api/cart`.<br>3. Send POST to `/api/cart/items`, and PATCH and DELETE to `/api/cart/items/1`.<br>4. Record the status of each request. |
| Expected result | Each protected operation returns 401. |
| Recorded result | NOT RUN |

### TC-CART-14: Reject quantity above stock

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CART-02](00-Requirements.md#req-cart-02) |
| Test steps | 1. Reset the disposable database and prepare the `stock-1` fixture.<br>2. Restart the app and obtain a bearer token.<br>3. POST `/api/cart/items` with `{"bookId":1,"quantity":2}`.<br>4. Inspect the response and GET the cart to verify its state. |
| Expected result | The request returns 409; no cart change is made. |
| Recorded result | NOT RUN |

## Checkout and orders

### TC-ORDER-01: Place a simulated order

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-ORDER-01](00-Requirements.md#req-order-01) |
| Test steps | 1. Reset the isolated database, log in and add one copy of book 1.<br>2. Open Cart and select **Proceed to checkout**.<br>3. Enter the shared valid fictional address, select `Credit card`, and select **Place order**.<br>4. Inspect the resulting order details, item, totals, address and payment method. |
| Expected result | Order detail shows PLACED with the correct item, quantity, totals, address and payment method. |
| Recorded result | NOT RUN |

### TC-ORDER-02: Update stock and cart after checkout

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-ORDER-02](00-Requirements.md#req-order-02) |
| Test steps | 1. Reset the isolated database and GET `/api/books/1`; record stock.<br>2. Log in, add one copy of book 1 and complete checkout with the shared valid address.<br>3. GET `/api/books/1` again and compare stock with the original value.<br>4. Open Cart and check that it is empty. |
| Expected result | Cart is empty and stock decreases by the purchased quantity. |
| Recorded result | NOT RUN |

### TC-ORDER-03: Cancel and restock an order

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-ORDER-03](00-Requirements.md#req-order-03) |
| Test steps | 1. Reset the isolated database and record the stock of book 1.<br>2. Log in, buy one copy of book 1 using the shared valid address, and open the order details.<br>3. Select **Cancel order** and wait for the status update.<br>4. GET `/api/books/1` again and compare its stock with the original stock. |
| Expected result | Status becomes CANCELLED and stock is restored once. |
| Recorded result | NOT RUN |

### TC-ORDER-04: Reject a repeated cancellation

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-ORDER-03](00-Requirements.md#req-order-03) |
| Test steps | 1. Reset the isolated database and place an order for book 1.<br>2. Record the order ID and cancel it once.<br>3. GET `/api/books/1` and record stock after cancellation.<br>4. With the same bearer token POST `/api/orders/{id}/cancel` again; record the response and stock. |
| Expected result | API returns 409 and stock does not increase again. |
| Recorded result | NOT RUN |

### TC-ORDER-05: Reject checkout with an empty cart

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-ORDER-01](00-Requirements.md#req-order-01) |
| Test steps | 1. Reset the isolated database and obtain a bearer token.<br>2. GET `/api/cart` to confirm it has no items.<br>3. POST `/api/orders` using the shared valid checkout JSON.<br>4. Record the response and GET `/api/orders` to check that no order was added. |
| Expected result | API returns 400 and creates no order. |
| Recorded result | NOT RUN |

### TC-ORDER-06: Validate checkout address fields

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-ORDER-01](00-Requirements.md#req-order-01) |
| Test steps | 1. Reset the isolated database, log in and add one copy of book 1.<br>2. For each address field, submit the shared checkout JSON with that field empty or below its minimum: fullName, city and country `1` character; line1 and postalCode `2` characters.<br>3. Record each response; also submit an invalid address through the checkout UI and inspect the validation message.<br>4. GET the orders and book stock after the attempts to verify no order or stock change occurred. |
| Expected result | Validation is displayed; API returns 400; no order is created or stock changed. |
| Recorded result | NOT RUN |

### TC-ORDER-07: Reject an unsupported payment method

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-ORDER-01](00-Requirements.md#req-order-01) |
| Test steps | 1. Reset the isolated database, obtain a token and add one copy of book 1 to the cart.<br>2. Take the shared valid checkout JSON and replace `paymentMethod` with `"bitcoin"`.<br>3. POST the modified JSON to `/api/orders`.<br>4. Record the status and GET the user's orders to check for a new order. |
| Expected result | API returns 400 and does not create an order. |
| Recorded result | NOT RUN |

### TC-ORDER-08: Find an order in order history

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-ORDER-03](00-Requirements.md#req-order-03) |
| Test steps | 1. Reset the isolated database, log in, and buy one copy of book 1 using the shared valid address.<br>2. Record the order ID, total and status from the confirmation.<br>3. Select **My Orders**, locate the recorded order and open it.<br>4. Compare its details with the confirmation. |
| Expected result | The order is listed and details match the original checkout. |
| Recorded result | NOT RUN |

### TC-ORDER-09: Protect another user's order

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-ORDER-03](00-Requirements.md#req-order-03), [REQ-API-02](00-Requirements.md#req-api-02) |
| Test steps | 1. Reset the disposable database and prepare the `second-user` fixture.<br>2. With the seeded user's token, add book 1, create an order and record its ID and current stock.<br>3. With the fixture user's token, GET `/api/orders/{id}` and POST `/api/orders/{id}/cancel`.<br>4. Record both statuses, then check the seeded user's order status and book stock. |
| Expected result | Both operations return 404; the other order and its stock remain unchanged. |
| Recorded result | NOT RUN |

### TC-ORDER-10: Reject checkout after a competing purchase

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-ORDER-02](00-Requirements.md#req-order-02) |
| Test steps | 1. Reset the disposable database, prepare the `second-user` fixture and set book 1 stock to `2` using `stock-2`.<br>2. As the seeded user add `2` copies of book 1 to the cart; as the fixture user add `1` copy and complete a valid checkout.<br>3. Attempt the seeded user's checkout using the shared valid checkout JSON.<br>4. Check its response, remaining stock, the seeded user's order list and cart contents. |
| Expected result | Checkout returns 409; no partial order, stock decrement or cart clearing occurs. |
| Recorded result | NOT RUN |

### TC-ORDER-11: Handle a nonexistent order

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-ORDER-03](00-Requirements.md#req-order-03) |
| Test steps | 1. Log in with the seeded account.<br>2. Open `/orders/999999` directly.<br>3. Wait for the request to finish.<br>4. Inspect the error message instead of order details. |
| Expected result | A not-found error is visible. |
| Recorded result | NOT RUN |

### TC-ORDER-12: Exercise all simulated payment choices

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-ORDER-01](00-Requirements.md#req-order-01) |
| Test steps | 1. Reset the isolated database and log in.<br>2. For each method `Credit card`, `PayPal` and `Cash on delivery`, add one in-stock book and open checkout.<br>3. Enter the shared valid address, select the method and place the order.<br>4. Inspect each saved order's payment method and confirm the UI states that no real payment is taken. |
| Expected result | Each supported method is saved with the order; no real payment is taken. |
| Recorded result | NOT RUN |

## API, Swagger and validation

### TC-API-01: Open health and API documentation

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-API-01](00-Requirements.md#req-api-01) |
| Test steps | 1. Send `GET /api/health`.<br>2. Check the HTTP status and `status` property in the JSON body.<br>3. GET `/api-docs.json` and confirm it contains an OpenAPI document.<br>4. Open `/api-docs` in a browser and confirm Swagger UI loads. |
| Expected result | Health is 200 with status ok; OpenAPI JSON and Swagger UI are available. |
| Recorded result | NOT RUN |

### TC-API-02: Authenticate and retrieve a profile

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-AUTH-02](00-Requirements.md#req-auth-02), [REQ-API-02](00-Requirements.md#req-api-02) |
| Test steps | 1. POST `/api/auth/login` with the shared valid login JSON.<br>2. Record the HTTP status, returned token and user.<br>3. Send `GET /api/auth/me` with `Authorization: Bearer <token>`.<br>4. Compare the returned profile with the login user and confirm no password hash is present. |
| Expected result | Login is 200 with token and user; /me returns that user. |
| Recorded result | NOT RUN |

### TC-API-03: Compare Swagger with API behavior

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-API-01](00-Requirements.md#req-api-01) |
| Test steps | 1. Open `/api-docs` and `/api-docs.json`.<br>2. List the documented auth, books, reviews, cart and order operations and their required authentication.<br>3. Execute representative operations using the documented requests and inspect status codes and response fields.<br>4. Compare each observed operation and response with its Swagger description; record discrepancies. |
| Expected result | Documented methods, authentication and response shapes reflect the implemented routes. |
| Recorded result | NOT RUN |

### TC-API-04: Search and escape a wildcard

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-03](00-Requirements.md#req-cat-03) |
| Test steps | 1. Reset the isolated database.<br>2. GET `/api/books?q=compiler` and record the result count and title.<br>3. GET `/api/books?q=%25`, which sends a literal percent sign.<br>4. Inspect the results and ensure the percent character did not match everything as a wildcard. |
| Expected result | First returns the compiler title; literal percent search does not act as a wildcard. |
| Recorded result | NOT RUN |

### TC-API-05: Filter books by category and stock

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-03](00-Requirements.md#req-cat-03) |
| Test steps | 1. Reset the isolated database.<br>2. GET `/api/books?category=Technology&inStock=true&limit=100`.<br>3. Inspect every returned `category` and `stock` field.<br>4. Record any entry that is not Technology or has no stock. |
| Expected result | Each returned book matches the category and has stock above zero. |
| Recorded result | NOT RUN |

### TC-API-06: Filter books by price

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-03](00-Requirements.md#req-cat-03) |
| Test steps | 1. Reset the isolated database.<br>2. GET `/api/books?minPrice=20&maxPrice=30&limit=100`.<br>3. Inspect the `price` field of every returned item.<br>4. Check each price against the inclusive range 20 through 30. |
| Expected result | All returned prices are within the inclusive range. |
| Recorded result | NOT RUN |

### TC-API-07: Sort books by descending price

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-03](00-Requirements.md#req-cat-03) |
| Test steps | 1. Reset the isolated database.<br>2. GET `/api/books?sort=price&order=desc&limit=5`.<br>3. Record the five prices in response order.<br>4. Compare each price with the next one. |
| Expected result | Five books are returned in non-increasing price order. |
| Recorded result | NOT RUN |

### TC-API-08: Check book API pagination

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-03](00-Requirements.md#req-cat-03) |
| Test steps | 1. Reset the isolated database.<br>2. GET `/api/books?page=1&limit=5` and save IDs and metadata.<br>3. GET `/api/books?page=2&limit=5` and save IDs and metadata.<br>4. Compare page sizes, IDs, total, page and totalPages across responses. |
| Expected result | Each page contains up to five distinct results and correct paging metadata. |
| Recorded result | NOT RUN |

### TC-API-09: Reject invalid book query parameters

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-03](00-Requirements.md#req-cat-03) |
| Test steps | 1. Send separate GET requests to `/api/books` using `sort=invalid`, `order=invalid`, `inStock=yes`, `page=0` and `limit=101`.<br>2. Record each response status and validation message.<br>3. Compare each response with the API's documented parameter constraints.<br>4. Confirm none of the invalid requests is treated as a successful valid query. |
| Expected result | Each invalid query returns 400. |
| Recorded result | NOT RUN |

### TC-API-10: List book categories

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-03](00-Requirements.md#req-cat-03) |
| Test steps | 1. Reset the isolated database.<br>2. GET `/api/books/categories`.<br>3. Record each category name and its `bookCount`.<br>4. GET `/api/books?limit=100` and independently count books in each category for comparison. |
| Expected result | Response contains category names and correct book counts. |
| Recorded result | NOT RUN |

### TC-API-11: Validate book IDs

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-03](00-Requirements.md#req-cat-03) |
| Test steps | 1. GET `/api/books/abc` and record the status and error.<br>2. GET `/api/books/999999` and record the status and error.<br>3. Confirm the second ID is positive but absent from the seeded catalog.<br>4. Compare the statuses for malformed and nonexistent IDs. |
| Expected result | Invalid ID returns 400; nonexistent positive ID returns 404. |
| Recorded result | NOT RUN |

### TC-API-12: Reject malformed JSON

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-API-02](00-Requirements.md#req-api-02) |
| Test steps | 1. Send `POST /api/auth/login` with `Content-Type: application/json`.<br>2. Use an incomplete body such as `{"email":`.<br>3. Record the HTTP status and response body.<br>4. Check that the server reports malformed JSON without exposing an internal error. |
| Expected result | API returns 400 with a readable error response. |
| Recorded result | NOT RUN |

### TC-API-13: Reject an oversized JSON body

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-API-02](00-Requirements.md#req-api-02) |
| Test steps | 1. Prepare a valid JSON object containing a string longer than 102400 bytes.<br>2. POST it to `/api/auth/login` with `Content-Type: application/json`.<br>3. Record the HTTP status and error response.<br>4. Confirm that the request was rejected before a login could be processed. |
| Expected result | API returns 413 and does not process the request. |
| Recorded result | NOT RUN |

### TC-API-14: Confirm admin operations are unavailable

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-AUTH-05](00-Requirements.md#req-auth-05) |
| Test steps | 1. Send `GET /api/admin/orders`.<br>2. Send `POST /api/books` with an empty JSON object.<br>3. Record the status of each request.<br>4. Inspect Swagger and confirm these removed operations are not documented. |
| Expected result | Removed admin and book-management operations return 404. |
| Recorded result | NOT RUN |

### TC-API-15: Return a structured API 404

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-API-02](00-Requirements.md#req-api-02) |
| Test steps | 1. GET `/api/no-such-endpoint`.<br>2. Record the HTTP status and JSON body.<br>3. Inspect `error.code` and `error.message`.<br>4. Compare the response with the documented error shape. |
| Expected result | API returns 404 in the documented error shape. |
| Recorded result | NOT RUN |

### TC-API-16: Check unrated books and profile fields

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-API-02](00-Requirements.md#req-api-02) |
| Test steps | 1. Reset the isolated database.<br>2. GET `/api/books/1` and inspect `averageRating` and `reviewCount`.<br>3. Log in using the shared login JSON and GET `/api/auth/me` with the token.<br>4. Inspect the profile fields and check for the absence of `password_hash`. |
| Expected result | Book rating is null with zero reviews; profile excludes the password hash. |
| Recorded result | NOT RUN |

### TC-API-17: Check public book reads

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-CAT-03](00-Requirements.md#req-cat-03) |
| Test steps | 1. Use a fresh API client with no Authorization header.<br>2. GET `/api/books/1` and record status and response.<br>3. GET `/api/books/1/reviews` and record status and response.<br>4. Compare the observed access with the documented current API policy. |
| Expected result | Public book and review reads work as currently implemented; access policy is documented. |
| Recorded result | NOT RUN |

## Failure handling

### TC-ERR-01: Show an error when the cart request fails

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CART-01](00-Requirements.md#req-cart-01) |
| Test steps | 1. Log in and wait for the catalog to load.<br>2. Use the shared interception method to return HTTP 500 for `GET /api/cart`.<br>3. Select **Cart** and wait for the intercepted request to finish.<br>4. Inspect the page for a recoverable error and whether loading stops. |
| Expected result | A visible recoverable error is shown instead of indefinite loading. |
| Recorded result | FAIL |

### TC-ERR-02: Reconcile a rejected cart quantity

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-CART-02](00-Requirements.md#req-cart-02) |
| Test steps | 1. Reset the isolated database, log in and add one copy of book 1.<br>2. Open Cart, enter `0` in the book 1 quantity field, and move focus away.<br>3. Inspect the error, the displayed quantity and whether checkout remains available.<br>4. GET `/api/cart` using the token and compare its saved quantity with the UI. |
| Expected result | Validation is shown and the visible quantity clearly reflects the saved quantity before checkout. |
| Recorded result | FAIL |

### TC-ERR-03: Preserve a session on a transient profile failure

| Field | Details |
|---|---|
| Priority | P1 |
| Requirement | [REQ-AUTH-03](00-Requirements.md#req-auth-03) |
| Test steps | 1. Log in and confirm the catalog is visible.<br>2. Intercept `GET /api/auth/me` with an HTTP 500 response using the shared interception method.<br>3. Reload the browser and wait for the response.<br>4. Inspect the page message and `sb_token` in browser local storage. |
| Expected result | A temporary service failure is shown without discarding the valid local session. |
| Recorded result | FAIL |

### TC-ERR-04: Report a review submission failure

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-REV-01](00-Requirements.md#req-rev-01) |
| Test steps | 1. Reset the isolated database, log in and open `/books/1`.<br>2. Intercept `POST /api/books/1/reviews` with an HTTP 500 response.<br>3. Enter rating `5` and comment `Great read`, then select **Submit review**.<br>4. Inspect the error and the review list; GET reviews to confirm no review was created. |
| Expected result | An error is displayed and the review is not falsely reported as submitted. |
| Recorded result | NOT RUN |

### TC-ERR-05: Report an order submission failure

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-ORDER-01](00-Requirements.md#req-order-01) |
| Test steps | 1. Reset the isolated database, log in, add book 1 and open checkout.<br>2. Fill in the shared valid address and intercept `POST /api/orders` with an HTTP 500 response.<br>3. Select **Place order** and wait for the response.<br>4. Inspect the error, current page and order list for any false success. |
| Expected result | A visible error is shown and the page does not claim that an order was placed. |
| Recorded result | NOT RUN |

## Test helpers and configuration

### TC-HELP-01: Reset test data

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-HELP-01](00-Requirements.md#req-help-01) |
| Test steps | 1. On a dedicated disposable instance, place an order and submit a review, then add an item to the cart.<br>2. POST `/api/test/reset`; note that this destroys all current test data in that database.<br>3. Log in again using the seeded account.<br>4. GET the cart, orders, book 1 and reviews and compare them with the seed state. |
| Expected result | Seeded user and books are restored; prior cart, orders and reviews are removed. |
| Recorded result | NOT RUN |

### TC-HELP-02: Measure a slow response

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-HELP-01](00-Requirements.md#req-help-01) |
| Test steps | 1. Start the disposable server with test helpers enabled.<br>2. Measure elapsed time while sending `GET /api/test/slow?ms=200`.<br>3. Inspect the response status and `delayedMs` field.<br>4. Compare elapsed time with 200 ms, allowing normal network and scheduling overhead. |
| Expected result | Response is 200 with delayedMs=200 after approximately the requested delay; allow scheduling tolerance. |
| Recorded result | NOT RUN |

### TC-HELP-03: Validate slow-helper limits

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-HELP-01](00-Requirements.md#req-help-01) |
| Test steps | 1. With test helpers enabled, send separate GET requests for `ms=-1`, `ms=10001` and `ms=abc` to `/api/test/slow`.<br>2. Record the response status and message for each.<br>3. Compare each response with the allowed integer range of 0 through 10000.<br>4. Confirm invalid requests do not return a successful delay response. |
| Expected result | Each request returns 400. |
| Recorded result | NOT RUN |

### TC-HELP-04: Disable test helpers

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-HELP-01](00-Requirements.md#req-help-01) |
| Test steps | 1. Stop the disposable app and set `$env:ENABLE_TEST_ENDPOINTS='false'` in the server terminal.<br>2. Restart the app with the same disposable database.<br>3. POST `/api/test/reset` and GET `/api/test/slow?ms=0`.<br>4. Record both statuses; remove the environment variable before subsequent default-configuration tests. |
| Expected result | Both test-helper paths return 404. |
| Recorded result | NOT RUN |

### TC-HELP-05: Protect test helpers with a token

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-HELP-01](00-Requirements.md#req-help-01) |
| Test steps | 1. Stop the disposable app and set `$env:TEST_TOKEN='local-test-token'` in its server terminal; restart it.<br>2. POST `/api/test/reset` without `X-Test-Token`, then with `X-Test-Token: wrong`.<br>3. POST it again with `X-Test-Token: local-test-token`; do this only on a disposable database because it resets the data.<br>4. Record all three statuses and remove the environment variable after the test. |
| Expected result | Missing/wrong token returns 403; correct token allows reset. |
| Recorded result | NOT RUN |

## Usability, accessibility and performance

### TC-NFR-01: Exercise keyboard navigation

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-QUAL-01](00-Requirements.md#req-qual-01) |
| Test steps | 1. Open the app in a fresh session without using the mouse.<br>2. Use Tab, Shift+Tab, Enter and Space to log in and navigate the catalog, book details, cart and checkout.<br>3. Watch the focus indicator at each interactive element and try to activate it.<br>4. Record any unreachable control, keyboard trap or missing focus indicator. |
| Expected result | Interactive controls are reachable, visibly focused and operable without a mouse. |
| Recorded result | NOT RUN |

### TC-NFR-02: Inspect accessible names and errors

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-QUAL-01](00-Requirements.md#req-qual-01) |
| Test steps | 1. Open login, cart and checkout in browser accessibility tools.<br>2. Inspect the accessible name and role of each input, select and button.<br>3. Trigger a validation error and inspect whether it is discoverable or announced.<br>4. Record controls with missing or ambiguous names and inaccessible errors. |
| Expected result | Controls have meaningful accessible names and errors are discoverable. |
| Recorded result | NOT RUN |

### TC-NFR-03: Check narrow and desktop viewports

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-QUAL-01](00-Requirements.md#req-qual-01) |
| Test steps | 1. Open the app with browser device emulation at approximately 375 x 812 pixels.<br>2. Log in and inspect the catalog, cart and checkout, including all totals and action buttons.<br>3. Repeat at approximately 1280 x 800 pixels.<br>4. Record clipped content, unusable controls or unreadable text. |
| Expected result | Essential navigation, forms and totals remain readable and usable. |
| Recorded result | NOT RUN |

### TC-NFR-04: Inspect the password field

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-QUAL-01](00-Requirements.md#req-qual-01) |
| Test steps | 1. Open the login page.<br>2. Type a sample password into the password field.<br>3. Observe whether the characters are masked and whether the field has a clear label.<br>4. Inspect the field's autocomplete attribute with browser developer tools. |
| Expected result | Password characters are masked and the field is labeled. |
| Recorded result | NOT RUN |

### TC-NFR-05: Run the journey in another browser

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-QUAL-02](00-Requirements.md#req-qual-02) |
| Test steps | 1. Select an installed browser other than the baseline Chromium and record its name and version.<br>2. Reset the isolated test database and log in.<br>3. Open a book, add it to the cart and complete a simulated checkout.<br>4. Compare the flow with the Chromium baseline and record any differences. |
| Expected result | Behavior matches the baseline; record browser/version and any differences. |
| Recorded result | NOT RUN |

### TC-NFR-06: Measure an exploratory API workload

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | [REQ-QUAL-03](00-Requirements.md#req-qual-03) |
| Test steps | 1. Agree a local workload, duration, concurrency and any acceptance targets before execution.<br>2. Use an isolated app instance and configure rate limiting as appropriate for the agreed exercise.<br>3. Run the workload against the selected API endpoint while capturing response times and errors.<br>4. Record the tool, configuration, workload and measured results; compare them only with agreed targets. |
| Expected result | Report workload and measurements; compare against agreed targets only if targets exist. |
| Recorded result | NOT RUN |

### TC-NFR-07: Observe waiting and recovery

| Field | Details |
|---|---|
| Priority | P2 |
| Requirement | None; exploratory recovery check. |
| Test steps | 1. Log in on a disposable instance and use a controlled network delay or the provided Playwright interception method for a relevant UI API request.<br>2. Trigger the request and observe the loading feedback while the response is delayed.<br>3. Remove the delay or restore the API response, then retry or reload as appropriate.<br>4. Record whether the UI recovers and whether its feedback is understandable. |
| Expected result | UI provides appropriate feedback and recovers after service availability returns. |
| Recorded result | NOT RUN |

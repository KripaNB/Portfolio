# Defect Report - Sample Bookstore

## Setup for simulated errors

1. Start the app on `http://localhost:3000` using a disposable database as described in the [setup guide](README.md#disposable-database). Keep the app running.
2. Open the app in Chrome. Press **F12** to open Developer Tools and select the **Network** tab.
3. Select **Fill**, then **Log in**. Once the catalog appears, reload the page while Developer Tools is open. The Network list should include requests named `cart` and `me`.
4. Follow the relevant defect steps below to block the required request. Keep Developer Tools open while reproducing the issue.
5. Afterward, disable or remove the block in the **Request conditions** drawer. Closing Developer Tools also disables blocking.

Blocking simulates a network failure; it does **not** return HTTP 500. The original recorded checks used simulated 500 responses. The same symptoms were also reproduced with requests aborted through Playwright; the manual DevTools steps are an alternative to try. See [Chrome's request-blocking guide](https://developer.chrome.com/docs/devtools/request-conditions) if the menu names differ.

## DEF-001: Cart request failure leaves the page loading

| Field | Details |
|---|---|
| Status | Open - not fixed or retested |
| Related case | TC-ERR-01 |
| Related requirement | [REQ-CART-01](00-Requirements.md#req-cart-01) - related cart functionality. |
| Severity / priority | Major / P1 |
| Environment | Windows; Node.js 24.14.0; local Chromium via Playwright; isolated in-memory database. |
| Preconditions | Complete the simulated-error setup above and remain logged in with the catalog open. |
| Steps | 1. In Developer Tools, select **Network** and find the request named `cart`. Select it and check **Headers** to confirm the URL ends in `/api/cart`.<br>2. Right-click that request in the Network list and select **Block request**. Confirm blocking is enabled in the **Request conditions** drawer.<br>3. Select **Cart** in the app header.<br>4. In the Network list, confirm the new cart request is marked as blocked. Observe the page after the request fails.<br>5. Check whether a cart error or retry option appears instead of the loading message.<br>6. Disable or remove the request block when finished. |
| Expected | The page reports that the cart could not be loaded and offers a way to retry. |
| Actual | The page remains on Loading and no cart error is displayed after the failed request. |
| Impact | Users cannot tell whether the cart is unavailable or still loading. |
| Evidence | Originally observed with a simulated HTTP 500 using Playwright; the same loading symptom was observed with a Playwright-aborted request. No screenshot or issue-tracker ticket was recorded. |

## DEF-002: Rejected cart quantity remains visible

| Field | Details |
|---|---|
| Status | Open - not fixed or retested |
| Related case | TC-ERR-02 |
| Related requirement | [REQ-CART-02](00-Requirements.md#req-cart-02) - related quantity validation. |
| Severity / priority | Major / P1 |
| Environment | Windows; Node.js 24.14.0; local Chromium via Playwright; isolated in-memory database. |
| Preconditions | Run the app with a disposable database. Use a fresh seeded cart; reset only the disposable instance if necessary. No interception is required. |
| Steps | 1. Open `http://localhost:3000/login`, select **Fill**, and select **Log in**.<br>2. Open `http://localhost:3000/books/1` and select **Add to cart** once. Confirm the success message appears.<br>3. Select **Cart** in the header. Confirm the book quantity is `1`.<br>4. Replace the quantity with `0` and click outside the field to trigger validation.<br>5. Observe the validation error, the quantity field and the order total. The field still shows `0` although the total remains for one copy.<br>6. Reload the page and check the quantity again. It returns to `1`, showing the invalid value was not saved. |
| Expected | The rejected value is clearly reverted to or reconciled with the saved quantity before checkout. |
| Actual | Validation error appears, but the input still displays 0 while the API retains quantity 1; checkout remains available. |
| Impact | The visible quantity can disagree with what the user will purchase. |
| Evidence | Observed from Playwright assertions and console output; no screenshot or issue-tracker ticket was recorded. The reload in step 6 provides a UI-only way to check the saved value. |

## DEF-003: Temporary profile failure discards the session

| Field | Details |
|---|---|
| Status | Open - not fixed or retested |
| Related case | TC-ERR-03 |
| Related requirement | [REQ-AUTH-03](00-Requirements.md#req-auth-03) - related session functionality. |
| Severity / priority | Major / P1 |
| Environment | Windows; Node.js 24.14.0; local Chromium via Playwright; isolated in-memory database. |
| Preconditions | Complete the simulated-error setup above and remain logged in with the catalog open. |
| Steps | 1. In Developer Tools, open **Application** > **Local storage** > `http://localhost:3000` and confirm the `sb_token` entry exists. Do not copy or share its value.<br>2. Return to **Network** and find the request named `me`. Select it and check **Headers** to confirm the URL ends in `/api/auth/me`.<br>3. Right-click that request in the Network list and select **Block request**. Confirm blocking is enabled in the **Request conditions** drawer.<br>4. Reload the page. Confirm the new profile request is marked as blocked and observe whether the app reports an error or redirects to login.<br>5. Check the same local storage area again: the `sb_token` entry has been removed. Refresh the storage view if necessary.<br>6. Disable or remove the request block when finished. |
| Expected | A temporary service failure is reported without treating the existing token as invalid. |
| Actual | The saved token is cleared and the user is redirected to login. |
| Impact | A transient service issue causes an unexpected logout and hides the underlying error. |
| Evidence | Originally observed with a simulated HTTP 500 using Playwright; the same logout and token removal were observed with a Playwright-aborted request. No screenshot or issue-tracker ticket was recorded. |

## DEF-004: Cart validation error remains after correcting the quantity

| Field | Details |
|---|---|
| Status | Open - not fixed or retested |
| Related case | Exploratory check; related to TC-ERR-02, but not recorded as a separate case result. |
| Related requirement | [REQ-CART-02](00-Requirements.md#req-cart-02) - related quantity validation. |
| Severity / priority | Minor / P2 |
| Environment | Windows; Node.js 24.14.0; local Chromium via Playwright; isolated in-memory database. |
| Preconditions | Start with a fresh seeded cart in a disposable database. No interception is required. |
| Steps | 1. Open `http://localhost:3000/login`, select **Fill**, and select **Log in**.<br>2. Open `http://localhost:3000/books/1` and select **Add to cart** once.<br>3. Open **Cart** and confirm the quantity is `1`.<br>4. Change the quantity to `0`, click outside the field and observe the validation error.<br>5. Change the quantity back to `1` and click outside the field again.<br>6. Check the quantity and the validation message. |
| Expected | Once the user corrects the quantity to the saved value, the obsolete quantity-validation error is cleared. |
| Actual | The field shows `1`, but the error still says the quantity must be at least `1`. |
| Impact | The user may believe the corrected quantity is still invalid. |
| Evidence | Reproduced through Playwright UI interactions; the error remained visible after the quantity was corrected. No screenshot or issue-tracker ticket was recorded. This is a separate usability symptom of the same invalid-quantity scenario as DEF-002. |

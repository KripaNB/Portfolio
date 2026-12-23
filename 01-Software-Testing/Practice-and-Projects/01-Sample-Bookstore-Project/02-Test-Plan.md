# Test Plan - Sample Bookstore

23 December 2026

## 1. Purpose and scope

Execute the risk-based strategy in [01-Test-Strategy.md](01-Test-Strategy.md) against the reviewable [requirements baseline](00-Requirements.md). Cover login and access, catalog and book details, reviews, cart and pricing, simulated checkout, order history/cancellation, API documentation and relevant error handling. The UI shows at most eight books; the API retains the full catalog.

Excluded: registration, real payments, deployment, full penetration testing, formal accessibility certification and production-scale performance certification.

## 2. Test items and environment

- Application: React UI, Express API and SQLite; local Windows environment, Node 22.13 or later. Record the actual build, versions and browser used for each run.

- Application: http://localhost:3000; Swagger: http://localhost:3000/api-docs; OpenAPI: http://localhost:3000/api-docs.json.

- Suggested tools: Chromium and Playwright, Swagger or Postman, browser developer tools, and an agreed local load tool if performance testing is scheduled.

- The UI gates book and cart pages behind login; the book-read API is currently public. Validate behavior against agreed requirements.

## 3. Test data and setup

- Run npm run setup once and npm start from 00-Sample-Bookstore. Seed account: user@samplebooks.test / User@1234.

- Use fictional data. Reset on a dedicated local test instance only: POST /api/test/reset deletes existing orders, carts, reviews and other database data before restoring seed data.

- Seed reference: book 1 costs $34.50 with stock 25; book 12 has zero stock. Use a valid fictional address such as Test User, 1 Test Street, Town, 12345, Testland.

- Some ownership, exact shipping-boundary and concurrency tests require controlled isolated fixtures; registration and admin APIs cannot create them. Mark dependent cases blocked if the fixtures cannot be prepared.

- Follow the setup guide for a [disposable database](README.md#disposable-database), [controlled fixtures](README.md#controlled-fixtures) and [controlled network failures](README.md#controlled-network-failures).

### Shared test data

- Start with a disposable, seeded database and a fresh browser session unless the case says otherwise.
- For protected APIs, POST `{"email":"user@samplebooks.test","password":"User@1234"}` to `/api/auth/login` and send the returned value as `Authorization: Bearer <token>`. Set `Content-Type: application/json` for JSON bodies.
- Valid checkout JSON: `{"shippingAddress":{"fullName":"Test User","line1":"1 Test Street","city":"Town","postalCode":"12345","country":"Testland"},"paymentMethod":"card"}`. Use the same fictional address for UI checkout.
- After reset, book 1 costs $34.50 and has stock 25; book 12 has no stock. The seeded catalog contains 30 books.

## 4. Execution approach and sequence

1. Confirm build, startup, seed login, UI availability and Swagger; stop and investigate if entry checks fail.

2. Run P1 login, catalog, cart, totals, checkout, stock and order tests; then run P2 validations, reviews, API and exploratory checks.

3. Log reproducible failures with evidence. Retest changes, then run relevant regression across UI and API.

4. Record executed, passed, failed, blocked and not-run cases; produce a summary with open risks. Re-run cases on an isolated known data state.

For each case, record its ID, environment/build, date, actual result, status, supporting evidence and any defect ID. Simulated failures must be identified as such.

## 5. Scope, traceability and priorities

The [test-case set](03-Test-Cases.md) contains 89 baseline cases: 30 P1 and 59 P2. P1 covers critical flows and data integrity; P2 covers secondary and non-functional checks. These are designed cases, not a claim of exhaustive or completed testing. Extend or revise the suite as requirements change.

[Test cases](03-Test-Cases.md) link to relevant requirement IDs where applicable; TC-NFR-07 is an exploratory recovery check without a linked requirement. 

| Requirement / risk | Case groups |
|---|---|
| Login and access | TC-AUTH, TC-ERR-03, TC-API-02 |
| Catalog and reviews | TC-CAT, TC-REV, TC-API-04 to TC-API-11 |
| Cart, pricing and checkout | TC-CART, TC-ORDER, TC-ERR-01/02/05 |
| API contract and operations | TC-API, TC-HELP |
| Accessibility, compatibility and performance | TC-NFR |

## 6. Criteria, dependencies and risks

- Proposed entry: build starts; UI/API and Swagger respond; test data and environment are available.

- Proposed exit: all P1 cases executed; critical/high defects fixed and retested or explicitly accepted; summary records all outcomes and limitations.

- Dependencies: access to local application and seeded data; controlled extra-user, stock and pricing fixtures for selected cases; agreed non-functional targets.

- Risks: shared resets destroy data, concurrent tests alter stock, rate limits affect load exercises, and mocking failures does not prove a real outage occurred.

### Suspension and resumption

- Pause affected tests if the application, test environment or required data is unavailable, or if a blocking defect prevents meaningful execution. Record affected case IDs as blocked and identify the cause.
- Resume after the blocker is addressed and the environment and test data are restored; rerun the affected cases and relevant smoke checks.

### Results and reporting

- Report total planned cases and counts for passed, failed, blocked and not run. Count a case once using its latest result for the cycle; retain earlier attempts as history.
- Case statuses reflect the historical run in the test summary, not execution of every subsequently expanded step.
- Calculate execution coverage as `(passed + failed) / planned cases`; report blocked cases separately. If no cases have executed, the pass rate is not applicable.
- Link failures to the [defect report](04-Defect-Report.md), and document unresolved risks and any accepted exceptions in the [test summary](05-Test-Summary.md). A partial run is not evidence that the full suite passed.

## 7. Ownership, schedule and deliverables

### Ownership

Kripa Bangera is the tester and reviewer, responsible for preparing and executing tests, recording results and defects, and producing the test summary.

### Schedule

Dates and duration will be agreed before execution. The intended sequence is:

1. Prepare the environment and test data; run smoke checks.
2. Execute functional and API tests, starting with P1 cases.
3. Retest fixes and run relevant regression tests.
4. Review outstanding risks and prepare the test summary.

### Deliverables

- [Requirements](00-Requirements.md), [test strategy](01-Test-Strategy.md) and this test plan.
- [Test setup guide](README.md) and [test cases](03-Test-Cases.md) with execution results.
- [Defect report](04-Defect-Report.md) and [test summary](05-Test-Summary.md).

# Test Strategy - Sample Bookstore

23 December 2026

This strategy describes the testing approach for a local practice application. The [requirements](00-Requirements.md) provide a baseline; the [test cases](03-Test-Cases.md) link back to relevant requirements. Execution details and results are recorded separately in the [test plan](02-Test-Plan.md) and [test summary](05-Test-Summary.md).

## 1. Objective

Assess whether users can log in, browse the available books and complete a simulated purchase reliably. Prioritize login and access, cart and pricing, checkout and orders, and API behavior. Provide evidence of results and clearly communicate unresolved risks.

## 2. Scope

### In scope

- Login, session behavior, logout, protected UI navigation and error messages.
- Catalog, book details, stock information and reviews.
- Cart changes, quantity and stock validation, pricing calculations, simulated checkout, order history and cancellation.
- Documented APIs for authentication, books, reviews, cart, orders and local test helpers; Swagger/OpenAPI accuracy.
- Basic usability, accessibility, compatibility, security-focused checks and exploratory performance checks relevant to these flows.

### Out of scope

- Registration, real payment processing, delivery, external payment providers and production deployment.
- Full penetration testing, formal accessibility certification and production-scale performance certification.

The book-search, filter, sort and pagination options remain available in the API, but the simplified UI does not provide those controls.

## 3. Test approach

- Use risk-based testing: cover the critical login-to-checkout journey and financial calculations first, followed by validation, recovery and secondary flows.
- Start with manual exploratory and structured UI checks, then use API checks to isolate business rules and response behavior. Add repeatable Playwright and API automation where valuable.
- Apply positive, negative, boundary and state-transition tests. Check both the user-visible result and persisted API state where appropriate.
- Use equivalence partitioning and boundary values for quantities, address fields, price thresholds and validation. Exercise error handling using controlled failures in a local test environment.
- Run smoke checks after a build, targeted regression after fixes and a broader regression before declaring the practice cycle complete.
- Trace requirements and prioritized risks to test cases and record results against case IDs. Use UI tests for the customer journey and API tests for focused validation and business-rule coverage.

## 4. Test types and levels

| Type / level | Approach |
|---|---|
| Functional and integration | Exercise user journeys and interactions between React UI, REST API and SQLite data. |
| API and contract | Use Swagger/Postman or scripts to check status codes, response shapes, validation, authentication and documented operations. |
| Usability | Review labels, keyboard navigation, focus, error messages and responsive behavior; record limitations. |
| Compatibility | Use Chromium as the initial browser; run other browsers or screen sizes when available and record coverage. |
| Security-focused | Check protected routes and user-owned orders, missing/invalid tokens and input handling. This is not a security certification. |
| Performance (exploratory) | Record response-time and error-rate baselines under a defined local workload. Agree measurable targets before making pass/fail claims. |

## 5. Priority areas and risks

| Priority | Risk | Testing response |
|---|---|---|
| High | Unauthorized access or inability to sign in. | Check login outcomes, session recovery, logout, protected UI routes and API authorization. |
| High | Incorrect cart, shipping, tax or order total. | Verify price calculations and boundaries, including the $50 shipping threshold and quantity limits. |
| High | Checkout fails, creates the wrong order or corrupts stock. | Check order creation, cart clearing, stock decrement, cancellation and stock restoration. |
| Medium | Validation or error handling leaves misleading or unusable UI. | Exercise invalid inputs, unavailable services, retries and recovery with controlled local failures. |
| Medium | API behavior differs from documentation or another user's data is exposed. | Check Swagger against responses and exercise ownership and negative API scenarios. |

## 6. Environment and tools

- Local application: Windows, Node.js 22.13 or later, React UI, Express API and SQLite. Use an isolated local instance and record actual versions when executing tests.
- UI: http://localhost:3000; Swagger: http://localhost:3000/api-docs; OpenAPI JSON: http://localhost:3000/api-docs.json.
- Tools: browser developer tools and Playwright for UI; Swagger, Postman or API scripts for API checks. Use a suitable load tool only for an agreed local performance exercise.
- Use test IDs for robust UI locators where appropriate; also test user-facing labels and keyboard access. Capture screenshots, request/response details and logs without exposing real credentials.

## 7. Test data and isolation

- Use the seeded practice account user@samplebooks.test / User@1234 and fictional book, address and payment data. The application does not take a real payment.
- Start each scenario from a known cart, stock and order state. Use POST /api/test/reset only on a dedicated local test instance: it removes existing test data and restores the seed data.
- Use additional isolated test users only when a controlled fixture is available; registration is not provided. Never assume another user exists in a fresh database.
- Keep destructive reset and load tests away from shared environments. Record environment configuration; test-helper endpoints and rate limits may be configured.
- Prepare multi-user, price-boundary and low-stock fixtures using the [setup guide](README.md#controlled-fixtures); mark dependent cases blocked if the required fixture is unavailable.

## 8. Entry and exit criteria

Entry criteria (to agree before execution):

- The selected build starts locally, the UI and API are reachable, Swagger is available and the seeded account works.
- Test scope, test cases, test data, environment and the intended cycle are identified.

Exit criteria (to agree before execution):

- All planned high-priority cases are executed, with results and evidence recorded. Identify blocked or unexecuted cases and agree any exceptions before closing the cycle.
- Critical and high-severity defects are resolved and retested, or explicitly accepted with a documented owner and risk.
- A summary reports coverage, pass/fail/blocked/not-run counts, open defects, limitations and a recommendation. Performance or accessibility claims are limited to what was actually tested.

## 9. Defect management

Record each observed issue with an ID, environment/build, preconditions, reproducible steps, expected and actual results, evidence, severity, priority and status. Reproduce when practical, avoid reporting unverified examples as defects, and retest fixes before closing. Record any remaining risk in the test summary.

Distinguish severity (impact) from priority (order of attention). Label simulated failures and document any unverified assumptions; assign ownership and obtain explicit acceptance for unresolved critical or high-severity risks.

## 10. Deliverables

- [Requirements](00-Requirements.md) with acceptance criteria and open decisions.
- [Test plan](02-Test-Plan.md) with scope, execution details and traceability.
- [Test cases](03-Test-Cases.md) with steps, expected results and recorded statuses.
- [Defect report](04-Defect-Report.md) with observed issues and evidence.
- [Test summary](05-Test-Summary.md) reporting only checks actually executed and their outcomes.

## 11. Assumptions and limitations

- This is a local practice application with fictional data, not a production storefront. Checkout is simulated.
- The UI requires login to reach the catalog and cart; the book-list API is currently publicly accessible. API access rules should be evaluated against the intended requirements rather than assumed.
- Testing cannot prove the absence of all defects. Browser coverage, workload targets, additional user fixtures, schedule and final acceptance criteria require agreement.
- This document defines an approach and does not assert that the full suite has been executed or passed.

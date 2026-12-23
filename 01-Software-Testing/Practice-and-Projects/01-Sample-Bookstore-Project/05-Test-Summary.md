# Test Summary - Sample Bookstore

23 December 2026

## 1. Scope and environment

Limited local verification of login/catalog and three failure-handling scenarios, following the current app build. Windows; Node.js 24.14.0; Chromium via Playwright; Express application with isolated in-memory SQLite. Exact browser version was not recorded. HTTP 500 responses in two checks were simulated by request interception.

The [requirements baseline](00-Requirements.md) was created. The [test cases](03-Test-Cases.md) link to relevant requirements; these links do not change the recorded outcomes below. Proposed failure-handling expectations have not yet been agreed.

## 2. Build and case results

Current npm run build completed successfully for both UI and API. The following counts apply only to the case-level evidence recorded for this interim run; they are not a claim that the full suite was executed.

| Measure | Count |
|---|---|
| Designed baseline cases | 89 |
| Executed | 4 |
| Passed | 1 |
| Failed | 3 |
| Blocked | 0 |
| Not run | 85 |

| Case | Outcome | Observed result |
|---|---|---|
| TC-AUTH-01 | PASS | Seeded login succeeded and the catalog displayed eight books. |
| TC-ERR-01 | FAIL | Simulated cart 500 left a loading message without a cart error; DEF-001. |
| TC-ERR-02 | FAIL | After entering 0, the quantity field still showed 0 while the API retained 1; DEF-002. |
| TC-ERR-03 | FAIL | Simulated profile 500 on reload cleared the stored token and led to login; DEF-003. |

## 3. Defects and limitations

The three failures in the recorded case-level run remain open: DEF-001, DEF-002 and DEF-003. A subsequent exploratory check also reproduced DEF-004, a stale cart-validation message; it is not included in the case counts above. The simulated 500 scenarios in DEF-001 and DEF-003 verify error handling under controlled conditions, not an actual service outage. No fixes or retests have been performed.

Most designed cases have not been executed in this recorded cycle. Other exploratory checks may have occurred earlier, but are not counted without a case-level record. Multi-user, stock-conflict and exact price-boundary fixtures, cross-browser testing, accessibility evaluation and performance baselines remain outstanding. A dedicated case for corrected-quantity error clearing is also outstanding.

## 4. Recommendation and next steps

Recommendation: testing is incomplete; do not treat this report as a release approval. Triage the four defects, agree their expected behavior and priorities, fix and retest as appropriate, execute remaining P1 cases and targeted regression, then update the counts and outstanding risks.

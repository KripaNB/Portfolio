# Differences Between


## 1. Verification vs Validation

| Aspect | Verification | Validation |
|---|---|---|
| Testing type | Static testing (does not involve code execution). | Dynamic testing (involves code execution). |
| Timing | Performed throughout the development process (early stages). | Performed after development, in the later stages (e.g., testing phase, before release). |
| Methods used | Reviews, walkthroughs, inspections and static analysis. | Functional testing, system testing, user acceptance testing (UAT), black-box and white-box testing. |
| Performed by | Developers, peer reviewers and QA teams. | Testers, end users and stakeholders. |
| Goal | Prevent defects early in the development cycle. | Detect defects that verification might miss and ensure the software works in real-world scenarios. |
| Focus | Internal aspects: documents, design, architecture and code. | External aspects: final product functionality, usability and user experience. |

**Memory hook:** Verification asks *"Are we building the product right?"* Validation asks *"Are we building the right product?"*

---

## 2. Smoke Testing vs Sanity Testing

| Aspect | Smoke testing | Sanity testing |
|---|---|---|
| Scope | Covers the major functionalities of the system to ensure its stability. | Focuses on the specific changes or fixes made in the software. |
| Timing | Typically performed after a build or deployment. | Conducted after making specific changes or fixes. |
| Goal | Identify critical issues early in the testing process. | Quickly verify that recent changes or fixes did not introduce new issues. |
| Coverage | Broader coverage of functionalities. | Narrow and targeted coverage. |
| Depth | Relatively shallow; aims to determine whether the application is ready for further testing. | More focused; verifies the specific areas affected by recent changes. |

**Memory hook:** Smoke asks *"Is this build stable enough to test?"* Sanity asks *"Does this change or fix work reasonably?"*

---

## 3. Test Strategy vs Test Plan

| Aspect | Test strategy | Test plan |
|---|---|---|
| Definition | A high-level document outlining the overall approach, principles and goals of the testing process across the organization. | A detailed document describing specific testing activities, resources, schedules and responsibilities for a particular project. |
| Objectives | To define the principles followed during the QA test procedure. | To outline how, when and what to test, who will test it, and who will authenticate the results. |
| Purpose | Provides high-level guidance for testing. | Offers detailed instructions for testing. |
| Scope | Outlines the overall approach and methodology. | Defines the specific testing objectives and scope. |

**Memory hook:** The strategy is the long-lived *approach*; the plan is the project-specific *execution* of that approach.

---

## 4. Alpha Testing vs Beta Testing

| Aspect | Alpha testing | Beta testing |
|---|---|---|
| Technique used | Uses both white-box and black-box testing. | Commonly uses black-box testing. |
| Performed by | Testers who are usually internal employees of the organization. | Clients or users who are not part of the organization. |
| Performed at | The developer's site. | The end user's site or environment. |
| Ensures | The quality of the product before it is forwarded to beta testing. | Also concentrates on quality, but collects users' input on the product and ensures the product is ready for real users. |
| Issues | Developers can immediately address critical issues or fixes found in alpha testing. | Most issues and feedback collected from beta testing are implemented in future versions of the product. |

---

## 5. Re-testing vs Regression Testing

| Aspect | Re-testing | Regression testing |
|---|---|---|
| Objective | Ensure that the test cases which failed in the last execution are fixed. It is performed on a specific part of the system to verify that a specific defect has been fixed. | Ensure that changes have not affected the unchanged parts of the product. |
| Manual / automation | Usually done manually on the specific failed case, though it can be automated. | Can be done manually or with automation; as it is repeated often, it is a strong candidate for automation. |
| Priority | Has higher priority than regression testing. | Has lower priority than re-testing, but in some cases it can be done in parallel with re-testing. |
| Test cases executed | Only the failed test cases are re-executed. | Existing, previously passing test cases (usually a regression suite) are executed. These are good candidates for automation. |
| When to perform | In the same environment and with the same data, but on a new build. | After a code change, such as a fix, a new feature or an enhancement. |

> **Notes:**
> - Re-testing is also called **confirmation testing**.

---

## 6. Priority vs Severity

| Aspect | Priority | Severity |
|---|---|---|
| Definition | A parameter to decide the order in which defects should be fixed. | A parameter to denote the impact of a particular defect on the software. |
| Purpose | How fast the defect has to be fixed. | How severely the defect affects the functionality. |
| Relation | Related to scheduling the fix. | Related to the quality standard. |
| Categories | Divided into 3 categories: Low, Medium, High. | Divided into 4 categories: Critical, Major, Medium, Low (also written as Critical, High, Medium, Low). |
| Based on | The customer's and business requirements. | The technical aspect of the product. |
| Assesses | The urgency with which a defect needs to be addressed. | How severe the consequences of a defect can be. |
| Context | Takes into account the business context and how quickly a defect needs to be resolved to meet project goals and deadlines. | Focuses on the technical and functional aspects of the defect itself, regardless of business context. |
| Classified by | Business impact, project timelines and customer needs. | Impact on the software's functionality. |

> Category names and the number of levels vary between organizations and defect-tracking tools. Use the scale your project defines.

**Examples (added):**

| Combination | Example |
|---|---|
| High severity, high priority | The application crashes when a user tries to log in. |
| High severity, low priority | A crash in a rarely used feature, such as an old report that few people open. |
| Low severity, high priority | A spelling mistake in the company name or logo on the home page just before launch. |
| Low severity, low priority | A minor alignment issue on a rarely visited page. |

---

## 7. QA vs QC vs Testing

| Aspect | Quality assurance (QA) | Quality control (QC) | Testing |
|---|---|---|---|
| Focus | The **process** used to build the product. | The **product** itself. | Running the software to find defects. |
| Approach | Proactive and preventive. | Reactive and detective. | Execution of test cases and checks. |
| Goal | Prevent defects by improving the process. | Find defects in the built product. | Report defects and give information about quality. |
| Scope | The whole life cycle. | Checks of the product against requirements. | A part of QC. |
| Examples | Defining standards, process audits, reviews, training. | Inspections, test execution, defect reports. | Running functional, regression or performance tests. |

---

## 8. Error vs Defect vs Failure

| Term | Meaning | Example |
|---|---|---|
| Error (mistake) | A human mistake made by a developer, analyst or designer. | A developer misreads the discount rule. |
| Defect (bug / fault) | A flaw in the code or a document caused by an error. It is found by reviews or testing. | The code applies 10% discount instead of 15%. |
| Failure | The wrong behaviour observed when a defect is executed in the running system. | A customer is charged the wrong amount. |

**Chain:** error → defect → failure.

---

## 9. Test Scenario vs Test Case

| Aspect | Test scenario | Test case |
|---|---|---|
| Level of detail | High level: *what* to test. | Detailed: *how* to test. |
| Contents | A one-line description of a situation, for example "Verify login". | ID, preconditions, steps, test data, expected result and status. |
| Relationship | One scenario can lead to many test cases. | Derived from a scenario or requirement. |
| Use | Planning and estimating coverage. | Execution and traceability. |

---

## 10. Black-box vs White-box vs Grey-box Testing

| Aspect | Black-box | White-box | Grey-box |
|---|---|---|---|
| Knowledge of internals | None. | Full knowledge of the code. | Partial knowledge (for example the database or architecture). |
| Based on | Requirements and specifications. | Code structure and logic. | Requirements plus some internal knowledge. |
| Usually performed by | Testers. | Developers (and technical testers). | Testers with technical knowledge. |
| Example techniques | Equivalence partitioning, boundary value analysis. | Statement and branch coverage. | Checking a UI action and verifying the database record. |

---

## 11. Functional vs Non-functional Testing

| Aspect | Functional testing | Non-functional testing |
|---|---|---|
| Question answered | *What* does the system do? | *How well* does the system do it? |
| Based on | Functional requirements. | Quality attributes. |
| Examples | Login, search, checkout, regression, smoke. | Performance, security, usability, reliability, compatibility. |
| Result | Pass or fail against expected behaviour. | Measured against targets such as response time or availability. |

---

## 12. Manual vs Automation Testing

| Aspect | Manual testing | Automation testing |
|---|---|---|
| Execution | A person runs the tests. | Scripts and tools run the tests. |
| Best for | Exploratory, usability, ad hoc and one-off checks. | Regression, repetitive, data-driven and performance tests. |
| Up-front cost | Low. | Higher (framework, scripts, tools). |
| Repeat cost | High, since a person runs each cycle. | Low once the scripts are stable. |
| Maintenance | Update the test cases. | Update the scripts when the application changes. |
| Limitation | Slow and prone to human error. | Cannot judge look and feel or usability by itself. |

---

## 13. Unit vs Integration vs System vs Acceptance Testing

| Level | Scope | Usually performed by | Focus |
|---|---|---|---|
| Unit | A single function, method or class. | Developers. | Correct logic of the smallest part. |
| Integration | Interaction between modules, services or APIs. | Developers and testers. | Interfaces and data flow between components. |
| System | The complete, integrated application. | Testers. | Behaviour against the requirements, end to end. |
| Acceptance (UAT) | The product in a business scenario. | Business users or the client. | Whether the product meets business needs and is ready to go live. |

---

## 14. Stub vs Driver

Both are temporary stand-ins used in integration testing when some modules are not ready.

| Aspect | Stub | Driver |
|---|---|---|
| Role | A dummy module that is **called by** the module under test. | A dummy module that **calls** the module under test. |
| Replaces | A lower-level module that is not yet built. | A higher-level module that is not yet built. |
| Used in | Top-down integration. | Bottom-up integration. |

---

## 15. Load vs Stress vs Spike vs Soak Testing

| Type | What it does | What it finds |
|---|---|---|
| Load | Applies the expected or peak number of users. | Whether response times and stability meet targets under normal load. |
| Stress | Pushes load beyond capacity. | The breaking point and how the system recovers. |
| Spike | Applies a sudden, sharp increase or drop in load. | How the system copes with unexpected surges. |
| Soak (endurance) | Applies a normal load for a long time. | Memory leaks and gradual performance degradation. |

---

## 16. Positive vs Negative Testing

| Aspect | Positive testing | Negative testing |
|---|---|---|
| Input | Valid data and expected conditions. | Invalid data and unexpected conditions. |
| Goal | Confirm the system works as intended. | Confirm the system handles errors gracefully. |
| Example (login) | A valid username and password signs the user in. | A wrong password or an empty field shows an error and does not sign in. |

---

## 17. Exploratory vs Ad hoc Testing

| Aspect | Exploratory testing | Ad hoc testing |
|---|---|---|
| Structure | Simultaneous learning, test design and execution, often guided by a charter and time-boxed. | Informal and unstructured. |
| Planning | Has a goal and focus areas. | No planning or documentation. |
| Records | Notes and findings are documented. | Usually not documented. |
| Skill | Relies on the tester's experience and testing techniques. | Relies on the tester's intuition. |

---

## 18. Equivalence Partitioning vs Boundary Value Analysis

Both are black-box techniques for choosing test data.

| Aspect | Equivalence partitioning | Boundary value analysis |
|---|---|---|
| Idea | Divide inputs into classes that should behave the same way, and test one value from each class. | Test values at and around the edges of each class, where defects are most common. |
| Benefit | Fewer test cases with good coverage. | Finds off-by-one and limit errors. |

**Example:** a field accepts ages 18 to 60.

- Equivalence partitions: below 18 (invalid), 18-60 (valid), above 60 (invalid). Test one value from each, for example 10, 30 and 70.
- Boundary values: 17, 18, 19, 59, 60 and 61.

---

## 19. SDLC vs STLC

| Aspect | SDLC | STLC |
|---|---|---|
| Meaning | Software development life cycle. | Software testing life cycle. |
| Scope | The whole process of building software. | The testing activities within it. |
| Phases | Requirements, design, development, testing, deployment, maintenance. | Requirement analysis, test planning, test case design, environment setup, test execution, test closure. |
| Owners | The whole team. | The QA and test team. |

---

## 20. Waterfall vs Agile (from a testing point of view)

| Aspect | Waterfall | Agile |
|---|---|---|
| Process | Sequential phases. | Iterative sprints. |
| When testing happens | After development is complete. | Continuously, within each sprint. |
| Documentation | Detailed and written up front. | Lightweight; just enough. |
| Change | Costly and difficult. | Expected and welcomed. |
| Testing emphasis | A dedicated test phase. | Whole-team quality, plus continuous regression and automation. |

---

## 21. TDD vs BDD

| Aspect | Test-driven development (TDD) | Behaviour-driven development (BDD) |
|---|---|---|
| Idea | Write a failing unit test first, then the code, then refactor (red, green, refactor). | Describe expected behaviour in plain language before building it. |
| Written by | Developers. | Business, developers and testers together. |
| Format | Test code (for example JUnit, pytest, Jest). | Given-When-Then scenarios (Gherkin, for example Cucumber). |
| Focus | Correctness of small units of code. | Behaviour from the user's point of view. |

---

## 22. Authentication vs Authorization

| Aspect | Authentication | Authorization |
|---|---|---|
| Question | *Who are you?* | *What are you allowed to do?* |
| Based on | Credentials, tokens or other proof of identity. | Roles and permissions. |
| Order | First. | After authentication. |
| HTTP status when it fails | 401 Unauthorized (missing or invalid credentials). | 403 Forbidden (identity known, but not permitted). |

---

## 23. Test Coverage vs Code Coverage

| Aspect | Test coverage | Code coverage |
|---|---|---|
| Measures | How much of the requirements or features is covered by tests. | How much of the source code is executed by tests. |
| Viewpoint | Black-box (requirements). | White-box (code). |
| Example | 45 of 50 requirements have test cases (90%). | 80% of statements or branches executed. |
| Caution | A requirement can be covered by a weak test. | High code coverage does not prove the tests check the right behaviour. |

---

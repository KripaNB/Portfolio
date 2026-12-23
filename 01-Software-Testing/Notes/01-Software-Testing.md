# Software Testing - 1

Ref - https://www.udemy.com/course/comprehensive-software-testing-bootcamp-beginner-to-expert/

> **Note:** These are my personal study notes from the course linked above. The concepts, examples and code samples come from the course instructor's material, and all credit belongs to the instructor. They are shared for learning and reference only. For the full, original content, please take the course.

## Overview of Software Testing & the Industry:-

### What is Testing & Why is it important?:

Software Testing is a systematic process of verifying and validating whether the software (also called as Product or Application) is in compliance with the
requirements.

**It is a process which in principle is applied:**

- during the development of software.
- after the development of software.

As a standard Industry practice for any software or product development the first step is to capture all the requirements. The requirements captured are then
shared with development teams to build (or code) the software & the same requirements are shared with testing teams (also known as Quality Assurance teams)
to check if the software developed matches the requirements.

**Why is it important?:**

- Testing ensures product compliance.
- Testing helps identify defects/bugs early.
- Keeps the software in check.
- Ensures customer satisfaction.
- Helps in savings.

Software Testing helps check

- if the application is doing what is expected.
- if the application is not doing, what it is not expected.

**Two ways you can test your application:**

- Manual Testing
- Automated Testing

**Quality Assurance** is a process or set of activities performed in order to meet the expectations of stakeholders as per the requirements. [Process Oriented,
Preventive]

**Testing** is an activity performed with an intent to find/uncover defects [Product Oriented, Corrective]

## Software Lifecycles and What matters to QA:-

### SDLC - Software Development Life Cycle:

The software development lifecycle is a series of events usually in sequence giving organizations and individuals a systematic, step-by-step approach to develop
a successful software.

![Image from page 1](01-Software-Testing-Images/page-01-image-01.jpeg)

**Plan:**

- Usually the first stage of the SDLC.
- Teams will gather all the relevant information from stakeholders.
- Determine what is feasible or not. Also discuss the risks and opportunities.
- Compile the requirements.

**Design:**

- Answer the question - How will we build this?.
- Build the product roadmap.
- Obtain stakeholder signoff and agreement.
- Clear goals to accomplish for developers.

**Implement:**

- Also known as Coding/Development/Dev.
- Dev teams write the required code in the agreed technology.
- Follow the roadmap.
- Build the Minimum Viable Product (MVP) to start and then complete the assigned requirement.

**Test:**

- QA teams try to break the software.
- Teams test for features, functionality, performance, security and more.
- Defects are logged for developers to fix the code.
- Usually done in a test environment.

**Deploy:**

- Verify all the defects are fixed and goals are met.
- Prepare a checklist to release the software to production.
- Ensure customers are able to access the software for their use.

**Maintain:**

- New goals and enhancements are tracked.
- Prepare a checklist to release the software to production.
- Loops back into the beginning of SDLC process.
- Keep iterating.

A number of different SDLC models are used today by professionals and organization through their project based work:

- Waterfall Model
- V Model
- Spiral
- Agile

**Waterfall Model:**

- Oldest and most straightforward.
- Finish one phase and then move to the next one.
- The cost of fixing any problem from previous stage is extremely high and sometimes unlimited.
- Delay in any phase can prolong the entire cycle.
- The model does not work if flexibility is needed and project is for longer durations.

![Image from page 2](01-Software-Testing-Images/page-02-image-01.jpeg)

**V Model:**

- Involves parallel phases for development and testing.
- The model emphasizes verification (checking that the product is being built right) and validation (checking that the right product is being built) at each stage
of development.
- Provides a structured and predictable framework, making it easier to control the project.
- At each stage of development, defects and issues can be detected and addressed early in the lifecycle.
- Each phase generates specific documentation, providing a clear record of the project's progress, requirements, design decisions and testing outcomes.

![Image from page 2](01-Software-Testing-Images/page-02-image-02.jpeg)

**Spiral Model:**

- Iterative model based on support for risks.
- Each loop is called a phase. The exact number of loops can vary between projects.
- Evaluation includes identifying risks and technical feasibility.
- Usually used when risk evaluation is a key.
- Significant changes can be expected between the first prototype to final product.

![Image from page 3](01-Software-Testing-Images/page-03-image-01.jpeg)

**Agile:**

- Iterative and time boxed model.
- Focus on responding to change and changing requirements.
- Measures progress on completion of the product.
- Be more in control of the project schedule and state.

**2 important types of Agile methodology:**

- Scrum - Scrum is a framework of rules, roles, events and artifacts used to implement Agile projects. It is an iterative approach, consisting of sprints that
typically only last 1 - 4 weeks. This approach ensures that your team delivers a version of the product regularly.
- Kanban - Kanban is a method for defining, managing and improving services that deliver projects. It helps you visualize work, maximize efficiency,
and improve continuously. Work is represented on Kanban boards, allowing you to optimize work delivery across multiple teams and handle even the
most complex projects in a single environment.

![Image from page 3](01-Software-Testing-Images/page-03-image-02.jpeg)

### STLC - Software Testing Life Cycle:

While SDLC defines all the phases of Software Development Process, STLC is an integral process of SDLC which defines various phases to address and
improve the quality of the software.

![Image from page 3](01-Software-Testing-Images/page-03-image-03.jpeg)

**Why STLC?:**

- Provides guidelines to the testing process to make it more sophisticated, consistent and effective.
- STLC's focus is mainly on the Testing Life Cycle.
- Intent is to deliver bug/defect free software.
- Brings a structure to the project and project plan.
- Ensures highest quality standards always.

#### Requirement Analysis:

- Requirements collected in the SDLC process are evaluated to identify testable scenarios.
- Testing teams consult with architects, domain experts to clarify requirements.
- Requirements can either be functional or non-functional.
- Automated Testing coverage is also evaluated.

**Entry Criteria:**

- Documented requirements
- Acceptance criteria
- Software architecture

**Exit Criteria:**

- Requirements Traceability Matrix (RTM)
- Automation Feasibility Report

#### Test Planning:

- Test Strategy is clearly documented.
- Required tools identified.
- Roles and responsibilities outlined.
- Risk, cost and estimated timelines are clearly identified and documented.

**Entry Criteria:**

- Requirements Traceability Matrix (RTM)
- Automation Feasibility Report

**Exit Criteria:**

- Approved Test Plan
- Timelines
- Risk and Cost Analysis

#### Test Design:

- Test cases created and documented.
- Test coverage ensured towards requirements.
- Test inputs, expected results and assumptions are clearly defined.
- Automation testing scripts are created.

**Entry Criteria:**

- Approved Test Plan
- Timelines
- Risk and Cost Analysis

**Exit Criteria:**

- Test cases
- Automation scripts

#### Test Environment:

- Test environments are configured and deployed.
- Products and tools setup in the environment.
- Smoke tests are performed.
- Test servers and mocks setup.

**Entry Criteria:**

- Test cases
- Automation scripts

**Exit Criteria:**

- Approved Test cases
- Fully functional test environment

#### Test Execution:

- Test cases are executed.
- Test results are compared against the actual data.
- Defects logged and reported to development teams.
- Automation scripts are executed.

**Entry Criteria:**

- Approved Test cases
- Fully functional test environment

**Exit Criteria:**

- Tests are performed and results documented
- Defects are reported.

#### Reports and Closure:

- Last phase of STLC.
- Test reports summarizing the tests, coverage and defects.
- Full report including objectives met, actual time, actual cost, tests coverage, automation and defects reported.
- Serves as input to the next cycle or phase.

**Entry Criteria:**

- Tests are performed and results documented
- Defects are reported.

**Exit Criteria:**

- Approved test closure report

### Defect / Bug Lifecycle:

- Bug - Usually bugs are a result of programming errors.
- Defect - Defects are deviations from the requirements.

**Example:**

- Requirement - Addition of 2 numbers should result in a correct numerical answer.
- Test case - Validate 2 + 2
- Expected Output - 4
- Defect - The answer expected is 4 but instead of integer the application has been returning a string value "4".
- Bug - The answer expected is 4 but due to programming error it is returning 5.

**Defect Lifecycle:**

- None - Tester executes a test.
- New - Test fails and a defect/bug is discovered.
- Assigned - Defect is assigned to relevant team.
- Open / Rejected - Project Manager / Solutions Architect validates the defect.
- In Progress / Deferred / Duplicate - Defect is moved to development team.
- Fixed - Development team fixed the defect.
- Closed / Re-opened - Testing team re-tests the defect.

![Image from page 5](01-Software-Testing-Images/page-05-image-01.jpeg)

### Verification, Validation and Assertion:

**Validation:**

- Usually on the actual product.
- Always involves code execution.
- Uses method to test functionality hence functional testing and also non-functional such as performance.

**Verification:**

- Usually related to design, specification and architecture.
- Does not involve code execution.
- Includes check for design documents, code by visual scan and conformance to specification.

**Assertion:**

- Checking if the test behaves as expected or fails is the simple definition.
- These are checkpoints in Automated Testing determining if the test passed or not.

**Checkpoint:**

- Usually used in conjunction with verification.
- Checks for current value against the expected value.

**What is a Test Case?:**

- A test case is a detailed set of conditions or variables under which a tester will determine whether a software application, system, or feature functions as
intended.
- It outlines the steps to be taken, the inputs to be provided, and the expected outcomes to verify the correctness of a particular aspect of the software.
- Test cases serves as a guide for testers to systematically conduct testing activities and ensure that the software meets specified requirements.
- They are a fundamental component of the testing process, providing a structured approach to uncovering defects and ensuring the overall quality of the
software.

**Effective Test Cases:**

- Simple to read & understand.
- Needs to outline all the steps required to be performed as part of testing.
- Should inform the tester on pre-requisites, environment & test data.
- A good testcase must always trace back to the requirements.
- Should be parameterizable (repeatable) for several data.
- Identify priority & severity.
- Mention expected output at each step & for the overall test.

## Types of Software Testing:-

### Overview of Software Testing and its Types:

**Types of Manual Testing:**

- White Box Testing
- Black Box Testing
- Grey Box Testing

#### White Box Testing:

- White box testing, also known as clear box testing or structural testing, is a software testing technique that focuses on the internal structure, design, and
implementation details of a software application.
- In white box testing, the tester has access to the internal code, architecture, and logic of the system being tested.
- Techniques - Statement Coverage, Branch Coverage, Path Coverage, Condition Coverage, Loop Coverage, Equivalence Partitioning, Boundary Value
Analysis

#### Black Box Testing:

- Usually also referred to as "Testing".
- In black box testing, the tester interacts with the software as an end-user, without any knowledge of its internal workings. The tester treats the software as a
"black box," where the inputs and outputs are known, but the internal processes and code are not visible or considered.

**Broad classifications:**

- Functional Testing
- Non Functional Testing

#### Grey Box Testing:

- In grey box testing, the tester has partial knowledge of the internal workings and implementation details of the software being tested, unlike black box
testing where the internal structure is completely unknown.
- It aims to strike a balance between the detailed examination of white box testing and the user-focused approach of black box testing.
- Techniques - Input based Testing, Functional Testing, API Testing, Database Testing, Regression Testing

### Functional Testing:

- Functional testing is a type of software testing that focuses on verifying the functional requirements and behavior of the software application.
- It involves testing the system's features, functions, and interactions to ensure that they work as intended and meet the specified requirements.
- The primary goal of functional testing is to validate that the software performs its intended tasks accurately and reliably, without any errors or unexpected
behavior.

**Objectives of Functional Testing:**

- Validating Requirements
- Identifying Defects
- Verify System Integration
- Assessing Boundary Conditions
- Ensuring Compatibility
- Testing User Interactions
- Provide Confidence in Software Quality
- Evaluating Error Handling
- Regression Testing
- Validating Business Rules

**Testing Pyramid:**

![Image from page 7](01-Software-Testing-Images/page-07-image-01.jpeg)

**Unit Testing:**

- Unit testing is a software testing technique that focuses on testing individual units of code in isolation to ensure their correctness and reliability.
- Unit tests are designed to run independently of the rest of the application.
- Typically run by developers.
- Unit tests are usually automated, meaning they can be executed repeatedly without manual intervention
- Unit tests catch issues early in the development cycle, making it easier and cheaper to fix them.

**Integration Testing:**

- Integration testing is a type of software testing that checks how different components or modules of an application work together to ensure they function
correctly as a unified system.
- Focuses on testing the interactions and interdependencies between different components or modules of an application.
- Integration testing focuses on testing the interfaces or connections between different modules or components. During integration testing, the behavior and
functionality of multiple units are tested together to ensure they work correctly as a cohesive system.
- Integration testing helps uncover issues related to the interactions between different modules, such as data inconsistencies, communication failures, or
compatibility problems.

**System Testing:**

- System testing is a comprehensive software testing process that evaluates the behavior and functionality of an entire software system as a whole.
- Performed after integration testing and focuses on verifying that the system meets the specified requirements and functions as intended in a real-world or
environment.
- System testing is conducted in an environment that closely resembles the production environment to ensure realistic testing conditions.
- System testing aims to achieve high test coverage, ensuring that all system features, use cases, and user workflows are tested thoroughly.
- System testing helps identify defects or inconsistencies that may arise due to the interactions between different components or modules.

**Regression Testing:**

- Regression testing is a software testing technique that focuses on retesting previously tested functionalities or components after making modifications or
enhancements to the software.
- The purpose of regression testing is to ensure that any changes made to the system do not introduce new defects or cause unintended side effects that may
impact the existing functionality.
- Regression testing involves selecting a subset of existing test cases from a test suite that are relevant to the areas impacted by the changes.
- Regression testing is often automated to ensure efficiency and consistency. Test cases within the regression test suite may be prioritized based on their
criticality or the areas of the system that have been affected by the changes. High-priority test cases are executed first to quickly identify any major issues.
- Regression testing helps ensure that modifications or enhancements do not unintentionally introduce new defects or disrupt the stability and reliability of the
software system.

**Acceptance Testing:**

- Usually performed by a group of End Users.
- Acceptance testing, also known as user acceptance testing (UAT), is a software testing phase that focuses on determining whether a system meets the
requirements and expectations of the end-users or stakeholders.
- Acceptance testing is performed from the perspective of end-users or stakeholders who will be utilizing the software in real-world scenarios.
- Acceptance testing can be done in alpha or beta phases. Alpha testing involves limited users within the development team, testing in a controlled
environment. Beta testing involves a larger group of external users providing feedback based on real-world usage.
- Acceptance testing ensures that the software meets the requirements and expectations of the end- users, resulting in higher user satisfaction.
- By involving end-users in the testing process, acceptance testing helps uncover issues, usability problems, or missing features early, allowing for timely
resolution.

### Non Functional Testing:

- Non Functional Testing refers to the testing of a software application or system's performance, reliability, usability, and other attributes that are not directly
related to its functionality.
- It focuses on evaluating the system's behavior under different conditions and assessing its compliance with non-functional requirements.

**Why is it important?:**

- Ensures the overall quality and performance of the software or system.
- Helps identify and mitigate risks associated with non-functional aspects, such as scalability, security, and user experience.
- Enhances user satisfaction by addressing performance bottlenecks and usability issues.
- Assists in meeting regulatory compliance and industry standards.
- Contributes to optimizing system resources, such as memory and processing power.

**Common types of Non Functional Testing:**

- Performance Testing
- Security Testing
- Usability Testing
- Compatibility Testing
- Reliability Testing
- Scalability Testing
- Maintainability Testing

## Understanding Functional Testing:-

### Integration Testing:

- Integration testing is a software testing technique that focuses on testing the interaction between different components or modules of an application.

**Why Integration Testing?:**

- Identify and catch defects early in the development process.
- Validate the communication and data flow between components.
- Verify the behavior of the application as a whole.
- Ensure compatibility and proper integration of different modules.
- Provide confidence in the stability and reliability of the system.

### Smoke and Sanity Testing:

#### Smoke Testing:

- Smoke testing is a type of software testing that focuses on quickly determining whether the critical functionalities of an application are working correctly or
not.
- It is performed to ensure that the major functionalities or components of the system are functioning as expected before conducting more comprehensive
testing.
- Smoke tests are typically executed after a build or deployment to verify that the system is stable enough for further testing.
- The primary goal of smoke testing is to identify critical issues early in the testing process.

**When to use?:**

- After a new build or version of the software is available for testing.
- Before conducting more comprehensive testing to ensure the system's stability.
- To catch major issues early in the testing process.

#### Sanity Testing:

- Sanity testing is a subset of regression testing that aims to quickly verify that the recent changes or fixes in the software have not introduced any new issues
or defects and the system is still in a stable state.
- It is performed when a small change is made in the codebase or after a bug fix to ensure that the specific functionality or module affected by the change is
still functioning correctly.
- Sanity testing helps to save time and effort by focusing on the areas that were modified instead of retesting the entire system.
- The purpose of sanity testing is to provide a quick confirmation that the recent changes did not adversely affect the system's major functionalities

**When to use?:**

- After making specific changes, bug fixes, or patches to the software.
- To quickly verify that recent modifications have not introduced new issues.
- To ensure the critical functionalities related to the changes are still working correctly.
- Both smoke testing and sanity testing play important roles in software testing, and their usage depends on the specific context and objectives of the
testing process.

### System Testing:

- System Testing evaluates the entire system's functionality to ensure it meets the specified requirements.

**System Testing Process:**

- Test Planning - Define objectives, scope, and test criteria. Identify test scenarios and create test cases.
- Test Execution - Execute test cases and record results. Identify and log defects for resolution.
- Regression Testing - Ensures that new changes or fixes do not introduce new defects. Re-tests previously tested functionality.
- Test Reporting - Document test results, including defects and test coverage. Communicate findings to stakeholders.

**Benefits of System Testing:**

- Early Bug Detection
- Improved Software Quality
- Risk Mitigation
- Compliance and Security

### Regression Testing:

- Regression testing involves retesting previously tested functionalities to ensure that recent changes or bug fixes have not introduced new defects or caused any
regression.
- The goal of regression testing is to ensure that the software continues to function as expected after modifications or updates.

**Importance of Regression Testing:**

- Detecting Regression Issues - Regression testing helps identify any unintended side effects or issues introduced by changes in the software. It ensures that
the fixes or enhancements do not adversely impact existing functionalities.
- Ensuring Software Stability - By conducting regression testing, the stability of the software is maintained. It helps prevent the reintroduction of previously
resolved defects and ensures that the software remains reliable.

**Regression Testing Techniques:**

- Retest All - In this approach, all previously executed test cases are retested. It provides maximum coverage but can be time-consuming and resource-intensive.
- Regression Test Selection - This technique selects a subset of test cases from the existing test suite based on specific criteria. Criteria may include areas
impacted by changes or high-risk functionalities.
- Test Case Prioritization - Test cases are prioritized based on their importance and potential impact. Higher priority test cases, critical functionalities, or
frequently used features are given more attention during regression testing.
- Automated Regression Testing - Automation tools and scripts are used to execute regression tests efficiently. It helps save time and effort, especially when
regression testing needs to be performed frequently or on a large scale.

### User Acceptance Testing:

- User Acceptance Testing (UAT) involves testing the software from the end-user's perspective to ensure it meets their requirements and expectations.
- UAT is typically performed by actual users or stakeholders of the software.

**Importance of User Acceptance Testing:**

- Ensuring Customer Satisfaction
- Catching Functional Gaps

**Types of User Acceptance Testing:**

- Alpha Testing - Conducted in a controlled environment by a select group of users. Typically done in the development phase to gather early user feedback.
- Beta Testing - Conducted in a real-world environment with a larger group of external users. Helps uncover any usability or functionality issues before the
software's final release.

### Globalization and Localization Testing:

- Globalization testing ensures that software can function properly in different locales, cultures, and languages.
- Localization testing focuses on verifying that the software is adapted and translated accurately for specific target markets.

**Globalization Testing:**

- Language Support - Verify that the software can handle multiple languages and character sets. Test input, output, and display of different languages without
any errors or inconsistencies.
- Date and Time Formats - Test the software's ability to handle different date and time formats used worldwide. Validate that the software correctly interprets
and displays dates and times based on the user's locale.

**Localization Testing:**

- Language Translation - Verify the accuracy and quality of translated content. Test all user-visible text, including menus, error messages, and help
documentation, to ensure proper localization.
- Cultural Adaptation - Test the software's compatibility with different cultural norms and practices. Check for appropriate handling of currency symbols,
number formats, and address formats.

**UI and Layout Testing:**

- Text Expansion and Contraction - Test how the user interface handles varying lengths of translated text. Ensure that the Ul elements dynamically adjust to
accommodate longer or shorter text strings.
- Bi-directional (BiDi) Support - Verify the software's ability to handle languages that are written from right to left (e.g., Arabic, Hebrew). Test IJI alignment,
text rendering, and navigation in a bi- directional context.

## Understanding Non Functional Testing:-

### Performance Testing:

- Performance testing is a vital software testing process that evaluates the speed, responsiveness, stability, and scalability of a system under specific workload
conditions. It ensures that software applications can perform optimally and meet user expectations in real-world scenarios.

**Performance Testing Scenarios:**

- Load Testing - Simulating real-world user loads to assess the system's behavior under expected and peak usage conditions.
- Stress Testing - Applying extreme workloads to determine the system's breaking point and understand how it recovers from failures.
- Soak Testing - Monitoring the system's performance over an extended period to identify any potential performance degradation or resource leaks.
- Spike Testing - Evaluating how the system handles sudden, significant increases in workload to ensure it can cope with unexpected traffic surges.
- Scalability Testing - Measuring the system's ability to handle increased workload by adding resources, such as servers or bandwidth.

**Performance Testing Process:**

![Image from page 10](01-Software-Testing-Images/page-10-image-01.jpeg)

**Advantages of Performance Testing:**

- Prevents Downtime and Revenue Loss
- Supports Scalability Planning
- Enhances User Experience
- Identifies Bottlenecks
- Improves Software Quality

**Performance Testing Side Effects:**

- Poor User Experience
- Lost Business Opportunities
- Increased Support and Maintenance Costs
- Missed Scalability Potential
- Potential Reputation Damage

### Security Testing:

Security testing is a critical software testing process that identifies vulnerabilities, weaknesses, and potential risks in a system to ensure the confidentiality,
integrity, and availability of sensitive information. It involves evaluating the effectiveness of security controls and measures implemented within an application
or infrastructure.

**Security Testing Objectives:**

- Identify Vulnerabilities
- Assess Security Controls
- Test Data Protection
- Detect Threats and Risks
- Ensure Compliance

**Security Testing Types:**

- Penetration Testing
- Security Code Review
- Security Configuration Review
- Security Scanning
- Vulnerability Assessment

**Common Security Testing Techniques:**

- Authentication Testing - Assess the strength and effectiveness of authentication mechanisms, such as username/password, multi-factor authentication, or
biometrics.
- Authorization Testing - Verify that proper access controls are in place, ensuring that users can only access authorized resources and perform permitted
actions.
- Encryption Testing - Validate the encryption algorithms, key management, and data transmission security to protect sensitive information.
- Security Logging and Monitoring - Evaluate the effectiveness of security event logging and monitoring systems for detecting and responding to potential
security incidents.
- Session Management Testing - Test the mechanisms for managing user sessions, including session timeouts, session fixation, and session hijacking
prevention.

**Benefits of Security Testing:**

- Proactive Risk Management
- Protection of Sensitive Data
- Regulatory Compliance
- Safeguarding User Trust
- Cost and Reputation Protection

**Challenges in Security Testing:**

- Evolving Threat Landscape - Security testing must adapt to rapidly evolving security threats and attack techniques.
- Application Complexity - Complex

### Usability Testing:

- Usability testing is a crucial user centred testing method that evaluates how easy and efficient it is for users to interact with a product, website, or application. It
focuses on assessing user satisfaction, identifying usability issues, and improving the overall user experience.

**Objectives of Usability Testing:**

- Evaluate user experience
- Identify usability issues
- Validate design decisions
- Optimize user interaction
- Increase user satisfaction

**Benefits of Usability Testing:**

- Improved User Satisfaction
- Enhanced Engagement and Adoption
- Increased Efficiency and Productivity
- Cost and Time Savings
- Competitive Advantage

### Compatibility Testing:

Compatibility testing is a crucial software testing process that ensures the smooth and seamless functioning of a product or application across various platforms,
browsers, operating systems, and devices. It focuses on verifying compatibility to provide a consistent user experience and optimal performance in diverse
environments.

**Objectives of Usability Testing:**

- Verify cross platform
- Assess browser compatibility
- Test device compatibility
- Evaluate software integration
- Enhance user experience

**Compatibility Testing Approaches:**

- Functional Testing
- Configuration Testing
- Browser Testing
- Mobile Testing
- Data Exchange Testing
- Backward Compatibility Testing

**Benefits of Compatibility Testing:**

- Consistent user experience
- Expanded market reach
- Brand reputation
- Customer satisfaction
- Future Readiness
- Avoiding financial losses

**Challenges in Compatibility Testing:**

- Platform Fragmentation
- Rapid Technological Changes
- Resource Intensive
- Compatibility with Legacy Systems
- User Preference Variations
- Internationalization and Localization

## Test Strategy and Components of Testing Lifecycle:-

### Test Strategy:

A test strategy is a high-level document that outlines the approach, objectives, scope and resources for testing a software application. It is also a roadmap that
guides the testing process and helps ensure that testing efforts are aligned with project goals. The test strategy is typically created during the early stages of a
project and provides a framework for the entire testing process.

**Components of Test Strategy:**

- Objectives
- Scope of Testing
- Test Environment
- Testing Approach
- Testing Techniques
- Test Case Design
- Test Execution
- Test Schedule
- Test Deliverables
- Test Completion Criteria
- Defect Management
- Risk Management
- Test Progress Monitoring and Reporting

### Requirements:

- A software requirement is a formal description of what a software system should do. It represents a specific function, feature, constraint, or quality that the
software must possess to meet the needs of its users or stakeholders.

**Generally, requirements in context of QA are classified as:**

- Functional Requirement
- Non-Functional Requirement

**Qualities of a good requirement:**

- Clear and unambiguous
- Specific
- Complete
- Testable
- Measurable
- Consistent
- Feasible
- Traceable
- Prioritized
- Stakeholder-driven

**Functional Requirements:**

- Functional requirements outline the specific functions, features, and interactions that the software must possess to meet the needs and expectations of its
users or stakeholders.
- Example - As a user of a book store app, the user should be able to purchase any book listed in the store.

**Non-Functional Requirements:**

- Non-functional requirements (NFRs), also known as quality attributes or system qualities, describe the characteristics and attributes that define how a
software system should perform rather than what it should do functionally.
- Example - As a user of a book store app, the user should be presented with all the book options in 5 seconds after login.

### Test Plan:

- A test plan is a formal document that outlines the approach, scope, objectives, resources, schedule, and deliverables of the testing process for a software
application or system.
- Test Strategy - A test strategy is the overall game plan that outlines the approach, goals, and resources for testing a software project. It's like the big picture
strategy that guides how testing will be done.
- Test Plan - A test plan is a detailed document that spells out the step-by-step actions, schedules, roles, and tools needed to execute the testing strategy. It's the
specific roadmap for carrying out the testing process.

### Writing Test Cases:

- A test case is a series of steps (Instructions) which include inputs, conditions & the expected output in order to assess if the application under test performs as
desired.

**Components of a Test Case :**

- Test Case ID - Unique identifier
- Test Case Title - Clear and descriptive
- Description - Detailed steps to execute the test
- Preconditions - Initial conditions necessary for the test
- Test Steps - Actions to be performed
- Expected Results - Desired outcome after test execution
- Actual Results - Outcome observed during testing
- Status - Pass, fail, or blocked
- Notes - Additional comments or observations

**Testcase Design Techniques:**

- Equivalence Partitioning - Dividing input data into groups that are expected to behave the same way.
- Boundary Value Analysis - Testing input values at the edges of their valid ranges.
- Decision Tables - Mapping multiple inputs to expected outcomes.
- State Transition Diagrams - Visualizing different states of a system.
- Use Case Testing - Testing based on user scenarios.

### Priority and Severity of Tests:

- Priority refers to the importance or urgency of addressing a particular issue in the software.
- Severity refers to the impact that a particular issue has on the functionality of the software .
- Priority levels are typically assigned based on factors such as business impact, customer requirements, contractual obligations, and strategic goals.

**Common priority levels include:**

- High Priority (P1) - Issues that significantly impact the core functionality of the software, pose a high risk, or prevent the software from being used
effectively.
- Medium Priority (P2) - Issues that affect functionality but might have viable workarounds or affect a subset of users.
- Low Priority (P3) - Minor issues or cosmetic defects that have little to no impact on the core functionality or user experience.

**How to determine severity?:**

- Critical Severity - Issues that cause the software to crash, data loss, or severe corruption of functionality, making the software unusable.
- Major Severity - Issues that result in incorrect behavior or unexpected outcomes that significantly affect the user experience.
- Minor Severity: Issues that have a minimal impact on functionality or user experience and can often be ignored.
- Cosmetic Severity: Issues that are purely visual or aesthetic in nature and don't impact the software's functionality.

**Examples:**

High Severity + High Priority [Critical]

- Example: Payment functionality is completely broken.
- Impact: Major functionality is unavailable and requires an immediate fix.

High Severity + Low Priority [Less urgent]

- Example: Application crashes in a rarely used legacy report.
- Impact: Serious technical issue, but it affects very few users and can be scheduled for later.

Low Severity + High Priority [Urgent]

- Example: Incorrect company name or promotional offer displayed on the homepage.
- Impact: Functionality works, but the business or brand impact makes it urgent.

Low Severity + Low Priority [Minor]

- Example: Slight spacing issue between two labels on a secondary page.
- Impact: Minimal user and business impact.

**Interview tip: Remember this simple distinction:**

- Severity = Impact of the bug.
- Priority = Urgency of fixing the bug.

### Test Execution:

- Test execution is a crucial phase in the software testing process where the actual testing of the software application takes place.
- During this phase, the tests that were planned and prepared in earlier stages are executed on the software to identify defects, verify functionality, and validate that
the application meets the specified requirements.

## Text Execution:-

### Executing Test Cases:

**Preparing for Test Case Execution:**

- Understand Test Cases
- Set Up Test Environment

**Test Case Execution:**

- Follow Test Steps
- Input Test Data

**Validating Outcomes:**

- Compare Actual vs. Expected
- Log Defects

**Recording Results and Reporting:**

- Record Test Results
- Update Test Case Status

**Regression Testing:**

- Re-run Previous Test Cases
- Verify Fixed Defects

### Sanity and Smoke Tests:

Smoke testing, also known as "build verification testing," is aimed at quickly determining if a new software build is stable enough for more extensive testing. It
ensures that the basic functionalities are working after a build is created. Smoke testing is a high-level test that checks the most critical features of the software
without delving into the details. It covers broad areas of the application and verifies that the build is capable of undergoing further testing.

Sanity testing, also known as "narrow regression testing," aims to verify that specific changes or fixes made to the software are functioning as intended. It helps
ensure that recent changes haven't introduced new defects and haven't adversely affected existing functionalities. Sanity testing focuses on a particular area of the
software that underwent recent changes. It is a more targeted and specific form of testing compared to smoke testing.

Here is a complete, end-to-end banking application scenario showing exact test cases, inputs, and expected outcomes for both smoke and sanity testing.

Scenario: Online Banking Web Portal

- Smoke Testing (Initial Build Verification)

Situation: Developers release Build 1.0 of the banking portal to the QA environment. Before running 500 detailed test cases, QA runs a 10-minute
smoke suite to confirm the core system works.

|Test ID|Feature|Test Steps|Expected Result|
|---|---|---|---|
|SMK-01|Login|Enter valid username and<br>password; click Sign In.|User lands on the Account<br>Dashboard within 3 seconds.|
|SMK-02|Account Summary|View the primary Savings Account<br>card on the dashboard.|<br>Current balance and account<br>number load without errors.|
|SMK-03|Fund Transfer|Navigate to Transfers, enter an<br>internal beneficiary, amount ₹500,<br>and submit.|Transfer succeeds and displays a<br>confirmation ID.|
|SMK-04|Statement View|Click View Statement for the<br>current month.|Transaction history table renders<br>properly.|
|SMK-05|Logout|Click Log Out in the top<br>navigation bar.|Session ends and redirects to the<br>Login page.|

Outcome: If SMK-01 (Login) fails, QA stops testing immediately and rejects Build 1.0 back to development.

- Sanity Testing (Targeted Fix Verification)

Situation: During full testing, QA found a defect where transferring an amount with decimals (e.g., ₹500.75) rounded down to ₹500.00. Developers
release Build 1.1 with a patch solely for the transfer calculation logic. QA skips testing login, statements, and profile settings, and runs a focused sanity check on the fix.

|Test ID|Area Checked|Test Steps|Expected Result|
|---|---|---|---|
|SAN-01|Bug Fix (Decimals)|Initiate a transfer of ₹500.75 to a<br>saved beneficiary.|Exact amount ₹500.75 is debited and<br>credited.|
|SAN-02|Boundary Check|Initiate a transfer of ₹0.01 and<br>₹9999.99.|Both decimal amounts process<br>without rounding errors.|
|SAN-03|Related Impact (Balance)|Check the sender's available balance<br>right after transferring ₹500.75.|Balance decreases by exactly ₹500.75<br>(plus any applicable fee).|
|SAN-04|Related Impact (Receipt)|Open the transaction receipt for the<br>₹500.75 transfer.|Receipt displays ₹500.75 accurately.|

Outcome: Once these 4 targeted checks pass, QA confirms the patch is stable and proceeds with remaining regression tests.

### Test Execution Results and Reporting:

**Why is it important?:**

- Drive quality
- Identify defects
- Effective communication
- Decision making
- Continuous improvement

**Recording Test Results:**

- Documenting Outcomes - Documenting test results provides transparency into the testing process. It allows team members, stakeholders, and management
to understand what tests were performed, their outcomes, and the overall status of the software's quality.
- Test Cases Status - Test results act as a historical record of testing efforts. They can be referred to in the future for regression testing, audits, compliance
checks, or when analysing the software's behavior across different releases.

**Evidences:**

- Screenshots
- Video
- Output data

**Test Execution Reports:**

**Summary Reports:**

- They provide valuable insights into the testing process, the status of the software's quality, and facilitate effective communication among stakeholders.
- Value for stakeholders and decision-makers to ensure Software Release to Market.
- Quick View of the Project / Software Health.

**Detailed Reports:**

- Detailed reports offer in-depth information about each executed test case.
- These components provide a comprehensive view of how the software was tested, what happened during testing, and the issues that were identified.

**Test Progress Reporting:**

**Test Execution Metrics:**

- Quantitative measurements that provide insights into the progress, quality, and effectiveness of the testing process.
- Metrics help teams assess the health of the software being tested, track testing progress, and make informed decisions.

**Tracking Test Completion:**

- An essential aspect of software testing that involves monitoring the progress of test case execution, assessing the coverage of testing efforts, and
ensuring that all planned tests have been executed.
- Effectively tracking test completion helps teams stay organized, identify gaps, and make informed decisions.

**Reporting Defects:**

**Defect Identification:**

- Testers compare the actual outcomes of test cases with the expected outcomes defined in the test cases.
- They identify any discrepancies, anomalies, or unexpected behaviours.
- When a difference is found between the expected and actual outcomes, testers document the discrepancy as a defect.
- The defect is described in detail, including the steps to reproduce the issue, the observed behavior, and any relevant screenshots or logs.

**Defect Severity:**

- Testers classify the identified defects based on their severity and impact on the software.
- Defects are categorized as critical, major, minor, cosmetic, etc., based on their potential to disrupt functionality or user experience.

### Re-Test and Regression Testing:

- Retesting is performed after defects or issues have been identified and fixed in a software application. The purpose of retesting is to ensure that the reported
defects have been properly resolved and that the specific functionality associated with those defects is now working as intended.

**Situations to consider for Re-Test:**

- Defect Fix Verification
- Regression Testing
- Cycle Completion
- Confirmation of Verification
- Change Request Validation
- Environment Issues

**Why is Re-Testing Important?:**

- Retesting is crucial as it validates the effectiveness of defect fixes in software. It ensures reported issues are resolved correctly, preventing their recurrence.

This process enhances software quality, reduces the risk of regressions, and confirms that the software functions as intended after modifications.

- Regression testing is a complementary concept to retesting. While retesting focuses on verifying the specific defects that were reported and fixed, regression
testing aims to ensure that the introduction of new code or changes (such as defect fixes) does not adversely affect the existing functionality of the software.

**The Significance of Regression Testing:**

- Risk Mitigation
- Detecting Dependencies
- Agile Development
- Cost-Efficiency

**Strategies for Effective Regression Testing:**

- Test Selection - Prioritize critical areas affected by changes to maximize coverage.
- Automation - Implement automated test suites for efficient and consistent testing.
- Version Control - Track changes to isolate and identify potential regression causes.
- Continuous Integration - Integrate regression tests into development pipelines for rapid feedback.

## Bugs and Defects:-

### Defect Lifecycle:

**How do we find defects?:**

Defects, also known as bugs or issues, can be discovered through various testing methods and processes:

- Manual Testing
- Automated Testing
- Unit Testing
- Integration Testing
- Functional Testing
- Usability Testing
- Code Reviews
- Regression Testing
- User Acceptance Testing
- Exploratory Testing
- Load and Performance Testing
- Security Testing
- Beta Testing
- Feedback

**Defect Lifecycle:**

![Image from page 16](01-Software-Testing-Images/page-16-image-01.jpeg)

**Defect Classification:**

- Functional Defects - related to incorrect functionality
- Performance Defects - related to slow response time
- Security Defects - related to vulnerabilities
- Cosmetic Defects - affecting the visual appearance but not functionality
- Defect metrics provide quantitative measures of defect-related aspects. These metrics include defect density (defects per unit of code), defect removal efficiency
(percentage of defects found before release), and defect aging (how long a defect remains open).
- Defect Root Cause Analysis - When investigating defects, it's crucial to identify their root causes. Root cause analysis aims to understand why defects occurred,
rather than just fixing the symptoms. Techniques like the "5 Whys" and the Fishbone (Ishikawa) diagram help trace defects back to underlying causes.
- Defect Aging and Escalation - As defects remain open, their priority and severity might change over time. Defects that are not addressed promptly can become
more critical, leading to escalations and affecting release timelines. Defect aging reports help monitor and manage such situations.

### Priority and Severity of Defects:

- Defect severity is a critical concept in software development that directly influences the quality of the final product, user satisfaction, and overall project success.

It helps development teams prioritize their efforts and allocate resources effectively.

**Example:**

- A high-severity defect doesn't necessarily have a high priority. For instance, a cosmetic issue might have high severity but low priority.
- A high-priority defect doesn't necessarily have high severity. For example, a minor issue that significantly affects business operations might have high
priority but low severity.
- A spelling mistake on App's home page would be low severity (since it doesn't affect the end user) but high priority (since it reflects poorly on the brand).

#### Defect Severity Levels:

**Critical:**

- Critical severity defects have a severe impact on software functionality, causing complete system failure, data corruption, or posing serious safety risks.
- Example: A financial software application crashing during transactions, leading to loss of financial data.

**High:**

- High-severity defects have a major impact on software functionality, resulting in significant failures or limitations in critical features.
- Example: A customer relationship management (CRM) system failing to correctly process orders, affecting business operations.

**Medium:**

- Medium-severity defects have a noticeable impact on software functionality but are not critical or high-priority issues.
- Example: An e-commerce website experiencing intermittent issues with the shopping cart functionality.

**Low:**

- Low-severity defects have minimal impact on software functionality and user experience.
- Example: A typo in a user interface label or a minor layout issue on a webpage.

**Additional Considerations:**

- Reproducibility - The ability to consistently reproduce a defect might influence its severity. If a defect is intermittent or difficult to reproduce, it could be
assigned a higher severity level to ensure proper investigation.
- Frequency of Occurrence - If a defect occurs frequently or affects a large number of users, its severity might be elevated to address the widespread impact.
- User Impact - Consider how much the defect impacts end-users. A defect affecting a large number of users might be assigned higher severity compared to a
similar defect affecting only a few users.
- Ease of Avoidance - If there's an easy workaround for a defect, it might be assigned a lower severity level. However, if workarounds are complex or non-existent, severity might be higher.

### More on Defects:

**Defect Template:**

- Defect ID: [Auto-generated or unique identifier]
- Date Reported: [Date when the defect was discovered]
- Project/Release: [Project or software release version]
- Severity: [High, Medium, Low, etc. - based on impact]
- Priority: [High, Medium, Low, etc. - based on urgency]
- Reported By: [Name or username of the person reporting the defect]
- Assigned To: [Name or username of the person responsible for fixing the defect
- Description: [Concise description of the defect, including what went wrong and what was expected]
- Steps to Reproduce: [Detailed steps to reproduce the defect] [Step 1] [Step 2] [Step 3]
- Actual Results: [Describe what actually happened]
- Expected Results: [Describe what was expected to happen]
- Attachments/Logs: [Attach relevant screenshots, logs, or files]
- Environment: Operating System Browser (if applicable)
- Device Additional Information: [Any additional information about the defect]
- Status: New / In Progress / Fixed / Verified / Closed / Reopened
- Comments/Notes: [Optional space for comments or notes]

## More Testing:-

### Test Cycle:

- A test cycle is a well-defined sequence of testing activities that ensure software quality by systematically validating and verifying its functionality. It helps
identify defects early, improve the user experience and increase confidence experience in the software's reliability before it is released to user.

**Test Cycle Workflow:**

- Test Planning
- Test Design
- Test Execution
- Defect Reporting
- Test Closure
- Regression Testing
- Final Test Closure
- Release Decision

![Image from page 18](01-Software-Testing-Images/page-18-image-01.jpeg)

**Test Planning:**

- Identify objectives, scope, and resources for testing.
- Define test strategies, methodologies, and entry/exit criteria.
- Create a test plan outlining the testing approach.

**Test Design:**

- Analyse requirements and design test cases based on them.
- Develop test scripts, test data, and test environment setup.
- Review and validate test cases for completeness and accuracy.

**Test Execution:**

- Execute test cases according to the test plan.
- Compare actual results with expected results.
- Log defects for any discrepancies between actual and expected outcomes.

**Defect Reporting and Management:**

- Document defects with detailed information (description, steps to reproduce, etc.).
- Assign severity and priority levels to defects.
- Track the status of defects as they move through the Defect Lifecycle.

**Test closure:**

- Summarize test results in test summary reports.
- Analyse test coverage and effectiveness.
- Conduct post-test reviews and retrospectives to gather feedback for process improvement.

**Regression Testing:**

- After defect fixes, perform regression testing to ensure fixes do not introduce new defects.
- Re-execute selected test cases from previous cycles to verify overall system stability.

**Final Test closure:**

- Review the overall success of the test cycle against initial objectives.
- Archive test artifacts and documentation for future reference.
- Prepare lessons learned and insights for future test cycles.

**Release Decision:**

- Evaluate the test results, defect status, and overall system stability.
- Make a decision about whether the software is ready for release.
- Collaborate with stakeholders to determine the appropriate time for deployment.

### Unit Testing:

Usually performed by developers, Unit testing is a fundamental practice in software development that involves testing individual units or components of a
software application in isolation. The goal of unit testing is to ensure that each isolated unit of code, often a function or method, works correctly and produces the
expected output when provided with specific inputs. It forms the foundation of a robust testing strategy and helps identify defects early in the development
process.

- In unit testing, each unit of code is tested in isolation from the rest of the application. Dependencies, such as external services or databases, are usually replaced
with mock objects or stubs to ensure that the focus remains solely on the unit being tested.

**Benefits of Unit Testing:**

- Early Detection of Defects
- Improved Code Quality
- Enhanced Refactoring
- Documentation
- Regression Prevention

**Characteristics of Effective Unit Tests:**

- Isolation - Unit tests should focus on a specific unit of code without relying on other components.
- Independence - Tests should be independent of each other to ensure that failures in one test don't affect others.
- Fast Execution - Unit tests should run quickly to provide rapid feedback during development.
- Repeatable and Deterministic - Tests should produce consistent results regardless of when or where they are run.

**Unit Testing Process:**

- Write Testcases
- Implement Code
- Run Tests
- Debug & Fix
- Refactor & Re-run

## Test Management:-

### Test Management Overview:

- Test management is a critical component of the software development process that involves planning, organizing, controlling, and monitoring all activities
related to testing.
- Test management is pivotal discipline within software a development, playing a crucial role in ensuring that software products are of high quality, meet user
expectations, and are delivered on time and within budget.

**Breakdown of Test Management's Role:**

- Quality Assurance
- Early Defect Detection
- Risk Mitigation
- Efficient Resource Utilization
- Facilitating Collaboration
- Continuous Improvement

**Impact on product quality and customer satisfaction:**

**Product Quality:**

- Defect Identification
- Compliance with Requirements
- Performance Optimization
- Security & Reliability

**Customer Satisfaction:**

- Bug-Free Software
- Meeting User Expectations
- Timely Delivery
- Enhanced Reliability

**Objectives of Test Management:**

- Ensuring software quality
- Identifying defects early
- Mitigating project risks
- Efficient resource utilization
- Facilitating team collaboration

**Key Components of Test Management:**

- Requirements
- Testcases
- Test cycle & Execution
- Defect
- Reports

**Benefits of Effective Test Management:**

- Higher product quality
- Reduced development costs
- Timely delivery
- Improved customer satisfaction
- Compliance with industry standards

**Test Management Tools:**

- Zephyr
- TestRail
- JIRA
- TestLink
- qTest
- ALM

### Test Cases:

- A test case is specific set of conditions, inputs and expected outcomes or results that are designed to test a particular aspect or functionality of a software
application, system or product.

Test cases are an essential component of software testing and quality assurance processes. They serve several purposes, including:

- Verification
- Validation
- Error Detection
- Documentation

**A typical testcase includes the following elements:**

- Test Case Identifier - A unique identifier or name for the testcase.
- Test Objective - A clear statement of what the testcase is intended to test or verify.
- Preconditions - Any specific conditions or prerequisites that must be met before the testcase can be executed.
- Test Input - The input data, actions, or steps that need to be taken to execute the testcase.
- Expected Result - The expected outcome or behavior of the software or system when the testcase is executed.
- Actual Result - The actual outcome observed when the testcase is executed.
- Status - The current status of the testcase, indicating whether it passed, failed, or needs further investigation.

**Types of Test Cases:**

- Functional Test Cases
- Non-Functional Test Cases
- Regression Test Cases
- Installation Test Cases
- UI (User Interface) Test Cases
- Compatibility Test Cases
- Database Test Cases
- Localization & Internationalization Test Cases
- Accessibility Test Cases
- Interoperability Test Cases
- Compliance Test Cases
- Error Handling Test Cases
- One requirement could have many test cases.
- A Requirement Traceability Matrix (RTM) is a document that establishes a clear connection between individual requirements and the corresponding test cases. It
helps ensure that all requirements are adequately covered by testing and provides a systematic way to track the progress of testing efforts.

### Test Cycles, Phases & Execution:

**Test Cycle:**

- A test cycle typically refers to a specific iteration of the testing process, which involves planning, designing, executing, and evaluating test activities for a
particular release or version of the software.
- Test cycles are used to organize testing efforts and ensure that testing aligns with the development process.
- Each test cycle can be thought of as a complete round of testing activities for a defined portion of the software, and multiple test cycles may be conducted
throughout the software development lifecycle.

**Examples of test cycles include:**

- Alpha testing
- Beta testing
- Regression testing cycles.

**Test Phases:**

- Test phases represent different stages or categories of testing activities within a test cycle.
- These phases are often defined to address specific objectives or aspects of the software's quality.

While the exact phases can vary depending on the project and methodology, here are some common test phases:

- Unit Testing
- Integration Testing
- System Testing
- Acceptance Testing
- Regression Testing
- Performance Testing

### Test Management Tools & Products:

**Test Case Management Challenge:**

- Creating and maintaining a comprehensive test case library can be time- consuming and error-prone.
- Ensuring test cases are up-to-date with evolving software features and requirements.

**Test Execution & Tracking Challenge:**

- Monitoring the progress of test executions in real-time can be difficult, especially in large, distributed teams.
- Identifying and addressing bottlenecks in the testing process.

**Defect Identification and Reporting Challenge:**

- Defects can go unnoticed or unreported, leading to issues in the production environment.
- Tracking the origin and impact of defects can be challenging.

**Defect Prioritization Challenge:**

- Determining the severity and priority of defects is subjective and can lead to conflicts among team members.
- Balancing critical defects with new feature development can be a delicate task

**Documentation and Reporting Challenge:**

- Maintaining accurate and up-to-date documentation for test cases, test plans, and defect reports can be time-consuming.
- Generating meaningful and actionable reports for stakeholders can be a struggle.

**Is there a solution out there?:**

- Addressing these challenges often involves a combination of adopting the right test and defect management tools, establishing best practices, enhancing
communication and collaboration, and providing continuous training and support for team members.
- It's important to recognize that effective test and defect management is crucial for delivering high-quality software products and minimizing issues in
production.

**Test Management Products and Tools:**

- Popular Test Management tools - Zephyr, TestRail, TestLink, TestLodge, etc

**Key features:**

- Test case management
- Test execution tracking
- Test reporting and analytics
- Integration with other tools (JIRA, Trello, etc.)

**Defect Management Products and Tools:**

- Popular Defect Management tools - Zephyr, JIRA, Bugzilla, Mantis, You Track, etc.

**Key features:**

- Defect tracking and reporting
- Workflow management
- Integration with Test Management tools
- Collaboration and communication capabilities

**Benefits of Using Test and Defect Management Tools:**

- Efficiency in managing test cases and defects.
- Improved collaboration and communication among team members.
- Real-time tracking and reporting.
- Enhanced traceability and auditability.
- Reduction in human errors.
- Great RTM.

**Selecting the Right Tool:**

Factors to consider when choosing a Test or Defect Management tool:

- Budget
- Scalability
- Integration capabilities
- Customization options
- User-friendliness
- Conducting a tool evaluation and comparison.

## Testing your apps UI:-

### Manual Testing:

**Test Environment:**

- A test environment, in the context of software testing, refers to a controlled and replicable system or setting where testing activities are conducted.
- It closely simulates the actual production environment to assess how software or systems will perform in real-world conditions.
- Test environments are essential for ensuring the reliability, functionality, and performance of applications before they are deployed to users.
- Creating a well-configured and representative test environment is crucial for identifying and addressing issues, bugs, and compatibility problems early in the
development process, ultimately contributing to the delivery of high-quality software products.

**Environment types:**

- Development Environment (Dev ) - This is where developers write and test their code. It is not a formal testing environment but is crucial for unit
testing and initial code validation.
- Testing Environment - Here, the entire software system is tested, ensuring that all components work together as intended. It helps identify system-level
issues and assess compliance with specified requirements.
- Staging Environment - A staging environment closely mimics the production environment. It is used for final testing before deployment to the live
environment.
- User Acceptance Testing (UAT) Environment - UAT environments are designed for end-users to validate whether the software meets their
requirements and expectations. It's the final step before the software is released.
- Performance Testing Environment - This environment is specifically configured for performance testing, such as load testing, stress testing, and
scalability testing. It helps assess how the software behaves under different levels of load and stress.
- Security Testing Environment - In this environment, security tests, such as penetration testing, vulnerability scanning, and authentication testing, are
carried out to identify and rectify security vulnerabilities.
- Production Environment - This is where the latest & greatest version of the software is deployed.

### Automation Testing Basics:

**Evolution of Automation Testing:**

![Image from page 22](01-Software-Testing-Images/page-22-image-01.jpeg)

**Modern Automation Testing:**

**Shift Left and Shift Right Testing:**

- Automation testing, a key component of 'shift left,' encompasses testing at multiple development phases, from unit to integration, with an emerging
focus on 'shift right' testing for real-time production issue detection.

**Continuous Integration/Continuous Deployment (CI/CD):**

- CI/CD practices are widely adopted, making automated testing an integral part of the software delivery pipeline. Tools like Jenkins, Travis Cl,
CircleCI, and GitLab CI are used for automating the testing and deployment process.

**Containerization and Cloud Testing:**

- Docker and Kubernetes are frequently used for creating test environments. Additionally, cloud-based testing services like AWS Device Farm, Bitbar,
BrowserStack, and Sauce Labs provide scalable and diverse testing environments for automation.

**AI and Machine Learning in Testing:**

- Artificial intelligence and machine learning are increasingly applied to automation testing to optimize test coverage, test maintenance, and test data
generation. Al-powered test automation tools are capable of self- healing, automatically identifying and updating tests affected by application changes.

**Automation Good Fits:**

- Automate Critical Test Scenarios - Those core scenarios should be automated to ensure they continue to work as expected after each code change.
- Regression Test Suites - These test suites should include a selection of automated test cases that cover the essential features and workflows of your
application.
- Parameterized Tests - Design your automation scripts to accept parameters so that you can quickly rerun the same tests with different inputs to cover various
scenarios.
- Environment Configuration - Automate the setup and configuration of the testing environment to ensure consistency between test runs.
- Parallel Test Execution - To save time, run automated sanity tests in parallel on different environments or configurations if applicable.

**Automation Benefits:**

- Faster feedback - Automation allows you to execute sanity tests more quickly, helping your team identify critical issues early in the development cycle.
- Consistency - Automated tests run the same scenarios consistently, reducing the risk of human error.
- Frees up manual testers - Manual testers can focus on exploratory testing and more complex scenarios while automation handles the repetitive, essential
tests.
- Immediate integration with CI/CD - Automation seamlessly integrates into your CI/CD pipeline, providing continuous feedback on code changes.

### More Automation Testing Basics:

**Test Automation Tools Categorization:**

- Based on Target Application
- Based on Testing Levels
- Based on Licensing Model
- Based on Scripting Language Support
- Based on Test Frameworks

"Open source" refers to a type of software or technology that is distributed with a license that allows anyone to view, use, modify, and distribute its source code
freely. Open source software is typically developed and maintained by a community of volunteers, developers, or organizations who collaborate and share their
work openly.

- Commercial software tools are software products that are developed and sold by a company or organization for a fee. These tools often come with specific
licensing models that define how the software can be used, distributed, and supported.
- Automation Tools in market examples - Selenium, SoapUI, TestComplete, Playwright
- Al (Artificial Intelligence) is adding value in automation testing, revolutionizing the way testing is performed and providing several benefits to software

development and quality assurance. - Test Case Generation, Test Data Management, Intelligent Test scripting, Predictive Analysis, Self-Healing Tests, Defect
Prediction.

### UI Testing:

- Ul testing or User Interface testing, is a software testing technique that focuses on evaluating the graphical user interface (GUI) of a software application. The
primary goal of Ul testing is to ensure that the user interface of a software program functions correctly.
- UI testing involves the following key aspects - Functional Testing, Usability Testing, Responsive Design, Visual Testing, Cross Browser and Cross Device
Testing, Automation.

**Types of UI Testing:**

- Manual Testing
- Automated Testing
- Functional v/s Non-Functional Testing
- Cross Browser v/s Cross Platform Testing

**Best Practices in UI Testing:**

- Consistency in Testing Environments
- Test Data Management
- Test Case Design
- Usability and Accessibility Testing

**Challenges in UI Testing:**

- Frequent Ul Changes
- Cross-Browser Compatibility
- Mobile Responsiveness
- Dynamic Web Elements

**UI Testing Checklist:**

- Elements to Verify (e.g., forms, links, images)
- Functional Checks
- Browser and Device Compatibility
- Performance and Load Testing

### Automation of UI Tests:

**Why Automate UI Tests?:**

- Improved Testing Efficiency
- Consistency and Reproducibility
- Early Bug Detection
- Regression Testing Benefits

**Types of UI Test Automation:**

- Scripted Automation
- Record and Playback
- Keyword-Driven Testing
- Data-Driven Testing

**Key Benefits of UI Test Automation:**

- Faster Test Execution
- Cross-Browser and Cross-Platform Testing
- Improved Test Coverage
- Enhanced Regression Testing

**Challenges in UI Test Automation:**

- Maintenance of Test Scripts
- Handling Dynamic Elements
- Mobile Test Automation Challenges
- Test Data Management

**Scripting and Test Design:**

- Writing Efficient Test Scripts
- Identifying Test Cases for Automation
- Test Data Generation and Management

## Testing your apps - APIs:-

### API Refresher:

An API, which stands for application programming interface, comprises a set of specified rules facilitating communication between diverse applications. Serving
as a mediator, it manages data transfers between systems, allowing companies to expose their application data and functionalities to external third-party
developers, business partners, and internal departments.

- In the context of an ecommerce transaction, when a user buys a product, they might encounter an option like "Pay with Credit Card" or a different third-party
system. The seamless functioning of this process hinges on the utilization of APIs to establish the necessary connections.

**Working of an API:**

- Request - The process begins with a request. One software, known as the client, initiates communication by sending a request to another software, known as
the server. The request typically contains specific instructions or data requirements.
- Processing - The server receives the request and processes it according to the predefined rules set by the API. This may involve retrieving or manipulating
data, performing a specific function, or any other action that the API is designed to handle.
- Response - After processing the request, the server sends back a response to the client. This response contains the requested information or indicates the
success or failure of the requested operation.
- Data Format - Many APIs require authentication to ensure that only authorized users or applications can access the requested data or services. This is often
done using API keys, tokens, or other authentication mechanisms.

**Benefits of using API:**

- Interoperability
- Modularity
- Scalability
- Ecosystem Integration
- Security

**Protocols in API:**

- REST (Representational State Transfer) - REST is a set of web API architecture principles. REST APIs—also known as a RESTful API)—are APIs that
adhere to certain REST architectural constraints. It's possible to build RESTful APIs with SOAP protocols, but the two standards are usually viewed as
competing specifications.

- SOAP (Simple Object Access Protocol) - Built with XML, SOAP enables endpoints to send and receive data through SMTP and HTTP. SOAP APIs make
it easier to share information between apps or software components that are running in different environments or written in different languages.

### API Testing Basics:

- API Testing primarily deals with the communication between software components at the code level, focusing on data exchange and functionality.
- API Testing verifies the functionality and performance of the back-end processes, ensuring that data is correctly processed and exchanged.
- API Testing involves validating data exchange formats such as JSON or CML and ensuring proper communication between different software components.

**HTTP Methods:**

- POST - Insert/Create Data
- GET - Read Data
- PUT or PATCH - Update Data
- DELETE - Delete Data

**HTTP Response Codes:**

- 1xx - Informational
- 2xx - Success
- 3xx - Redirection
- 4xx - Client Error
- 5xx - Server Error

### API Documentation and Specifications:

- API documentation serves as a guidebook detailing the usage of an API and its services. Within this guide, you can find tutorials, code examples, screenshots,
and other resources aimed at enhancing users' comprehension of effectively interacting with the API.

**Importance of API Documentation:**

- Clarity and Understanding
- Development Efficiency
- Collaboration

**Building blocks of API Documentation:**

**Endpoint Information:**

- URL structures
- Request and response formats

**Authentication Details:**

- API keys
- OAuth tokens

**Code Samples:**

- Examples in various programming languages

**Error Handling:**

- Explanation of possible errors and how to handle them

**API Testing Tools:**

| |Curl|SoapUI|
|---|---|---|
|**Use Case**|Primarily a command-line tool and library for<br>making HTTP requests.|Specifically designed for testing web services,<br>including SOAP and REST APIs. It provides a<br>graphical user interface for creating, executing, and<br>managing API tests.|
|**Interface**|Command-line interface (CLI) with options for<br>sending HTTP requests and viewing responses.|Graphical user interface (GUI) that allows users to<br>create and manage complex API test scenarios with<br>ease.|
|**Testing Capabilities**|Limited testing capabilities. While it can be used<br>for basic API interactions, it lacks features for<br>comprehensive testing, such as test case<br>management, automated test execution, and result<br>assertions.|Specifically built for API testing. It supports the<br>creation of test cases, data-driven testing, assertion<br>validations, and execution of test suites.|
|**Ease of Use**|Requires users to construct requests manually<br>using the command line, which may be less<br>intuitive for users who prefer a graphical interface.|Offers a user-friendly GUI that allows users to<br>visually create, edit, and execute API tests, making<br>it more accessible for testers and developers.|

## Testing your apps - Mobile:-

### Mobile Testing:

#### Importance of Mobile Testing:

- Diverse Device Landscape - The mobile ecosystem is highly diverse, with numerous devices, screen sizes, operating systems, and versions. Mobile testing
helps identify and address compatibility issues, ensuring that an application works seamlessly across a wide range of devices, minimizing the risk of user
dissatisfaction.

- User Experience (UX) Optimization - Mobile testing is essential for enhancing the overall user experience. Testing helps identify and fix issues related to
navigation, responsiveness, and user interface design. A positive user experience is crucial for the success of a mobile application, as users are more likely
to abandon apps with poor performance or usability.

- Performance & Speed - Mobile testing helps assess the performance and speed of an application under different conditions, such as varying network speeds
and device capabilities. Ensuring that an app performs well under various scenarios is crucial to providing a smooth and responsive user experience,
ultimately preventing user frustration and negative reviews.

- Security & Privacy - Mobile applications often handle sensitive user data, making security a top priority. Mobile testing helps identify vulnerabilities and
ensures that the application complies with security standards. It is crucial to safeguard user information and maintain the trust of users in the security and
privacy of the application.

- Operating System Updates - Mobile applications often handle sensitive user data, making security a top priority. Mobile testing helps identify vulnerabilities
and ensures that the application complies with security standards. It is crucial to safeguard user information and maintain the trust of users in the security
and privacy of the application.

- Market Competition & Reputation - With a vast number of mobile apps available, competition is fierce. Users have high expectations for quality and
functionality. Effective mobile testing helps developers deliver a polished and reliable product, preventing negative reviews and ensuring a positive
reputation in the market. A well-tested mobile application is more likely to gain user trust and retain a loyal user base.

#### Challenges in Mobile Testing:

**Fragmentation:**

- The Android ecosystem's fragmentation poses challenges for consistent app performance.
- Different device manufacturers and OS versions require thorough testing.

**Rapid Technological Changes:**

- Frequent updates in mobile devices and operating systems necessitate continuous testing.
- Ensuring apps remain compatible and optimized for the latest technologies.

**Network conditions, connectivity issues, additional Auths:**

- 5G/4G/3G/2G/G
- FacelD, Biometric

#### Types of Mobile Testing:

**Functional Testing:**

- Verifying that the app functions as intended in various scenarios.
- Includes unit testing, integration testing, and system testing.

**Performance Testing:**

- Assessing the app's responsiveness, speed, and stability under different conditions.
- Stress testing, load testing, and scalability testing are vital components.

**Compatibility Testing:**

- Ensuring the app works seamlessly across different devices, browsers, and OS versions.
- Addressing compatibility issues to enhance user experience.

**Security Testing:**

- Identifying vulnerabilities and ensuring data protection.
- Essential for maintaining user trust and meeting regulatory requirements.

### Automation of Mobile Testing:

**Challenges in Manual Testing:**

- Time consuming
- Repetitive tasks

**Advantages of Automation in Mobile Testing:**

- Speed and efficiency
- Reusability
- Comprehensive test coverage
- Consistency in execution

**Types of Mobile Tests Suited for Automation:**

**Regression Testing:**

- Automated testing is ideal for frequent regression tests after code changes.
- Ensures that new updates don't break existing functionality.

**Performance Testing:**

- Automating performance tests allows for simulation of diverse scenarios.
- Identifies bottlenecks and performance issues efficiently.

**Automated Mobile Test Frameworks:**

**Appium:**

- An open-source framework for automating native, mobile web, and hybrid applications.
- Supports iOS, Android, and Windows platforms.

**Espresso (Android) and XCTest (iOS):**

- Frameworks specifically designed for automated testing on Android and iOS, respectively.
- Integrated with official development tools.

**Key Considerations in Mobile Test Automation:**

- Device and Platform Coverage
- Continuous Integration/Continuous Deployment (CI/CD)

**Challenges in Mobile Test Automation:**

- Device Fragmentation
- Initial Setup and Maintenance

**Best Practices in Mobile Test Automation:**

- Selective Automation
- Parallel Test Execution

## JavaScript Basics:-

### Async and Await:

- JavaScript is inherently synchronous. That means, by default, code execution happened line by line in the order it appears in the code.
- JavaScript also supports async or asynchronous programming through features like callbacks, promises and async await.
- Promises are objects representing the eventual completion or failure of an asynchronous operation. They have states: pending, fulfilled or rejected.

**Async:**

- Async functions are declared using the async keyword before the function declaration.
- They allow us to write asynchronous code in a more synchronous style.
- Async function always returns a Promise.

**Await:**

- The await keyword can only be used inside async functions.
- It pauses execution until the Promise is settles (resolved or rejected).

**Error Handling with Async & Await:**

- Error handling in async functions is done using try-catch blocks.
- You can use try to wrap the code that might throw an error, and catch to handle the error.
- Async functions automatically reject the Promise if an error occurs.

## Test Automation with Selenium:-

### Overview of Selenium and its uses in automated testing:

- Selenium is a powerful open source framework for automating web applications. It enables testers and developers to automate browser actions, validate web
functionalities and perform regression testing.

**Key Components of Selenium:**

- Selenium WebDriver - Core component for browser automation, providing a programming interface to create and execute test cases.
- Selenium IDE - A browser extension for record-and-playback testing, suitable for quick test prototyping.
- Selenium Grid - Allows parallel execution of test across multiple machines and browsers for efficient testing.

**Best Practices for Selenium Automation:**

- Maintainable tests - Writing modular, reusable, and maintainable test scripts for easy updates and scalability.
- Synchronization Strategies - Understanding and implementing effective waiting strategies to handle dynamic web elements.
- Cross-browser Testing - Emphasizing the importance of testing on multiple browsers to ensure consistent performance.
- Continuous Integration - Integrating Selenium tests into CI/CD pipelines for automated and frequent execution.

### Webpage interactions:

**Common Operations:**

- Click - .click()
- Enter Text - .sendKeys()
- Read Text - .getText()

**How to identify webpage objects?**

- HTML element attribute - id="elementId"
- HTML element attribute - name="elementName"
- HTML element attribute - class="elementClass"
- HTML element tag name: e.g., div, input, button
- Xpath
- CSS Selector
- Link Text and Partial Link Text
- Custom Attributes

**Important Considerations:**

- Choose the appropriate locator based on the structure and attributes of the HTML elements on the webpage.
- Prioritize unique and stable locators to avoid issues with dynamic content.
- Use XPath and CSS selectors judiciously, as they can be powerful but may become brittle if the page structure changes.

**Common XPath Strategies:**

- Absolute XPath - Specifies the exact path from the root element to the desired element. Eg: /html/body/div/div[2]/form/div[1]/div[2]/input
- Relative XPath - More flexible and recommended for dynamic web pages. Starts from the current node and navigates through the elements. Eg:
//input[@name='login_email']

**Additional Strategies:**

- ID Selector - Targets elements with a specific ID attribute. Eg: #username
- Class Selector - Selects elements based on their class attribute. Eg: .form-input
- By. Strategy (Selector). Action - By.xpath("//input[@name='login_email']").sendKeys("student@qacurry.com")

![Image from page 28](01-Software-Testing-Images/page-28-image-01.jpeg)

### Node.js Assertion in Selenium:

![Image from page 28](01-Software-Testing-Images/page-28-image-02.jpeg)

### Advanced Assertions - Introduction to Chai:

- Chai is an assertion library, similar to Node's built in assert. It makes testing much easier by giving you lots of assertions you can run against your code.

![Image from page 29](01-Software-Testing-Images/page-29-image-01.jpeg)

### Setting things in order - Modularization of the code:

![Image from page 29](01-Software-Testing-Images/page-29-image-02.jpeg)

![Image from page 30](01-Software-Testing-Images/page-30-image-01.jpeg)

### Data-Driven Test Automation with Selenium WebDriver:

**Key Components of Data Driven Test:**

- Data Source - External datasets, databases or files.
- Selenium WebDriver - Central automation engine connecting with the data source.
- Test Scripts - Modular scripts designed to accommodate dynamic data inputs.

**Key Benefits:**

- Efficiency gains - Streamlining repetitive tasks through automated data iterations.
- Scalability - Adapting easily to varying test scenarios and datasets.
- Accuracy - Ensuring precision by eliminating manual errors in test inputs.
- Maintenance Ease - Centralized script maintenance for enhanced manageability.
- Comprehensive Test Coverage - Increased coverage with diverse data inputs.

![Image from page 30](01-Software-Testing-Images/page-30-image-02.jpeg)

![Image from page 31](01-Software-Testing-Images/page-31-image-01.jpeg)

![Image from page 31](01-Software-Testing-Images/page-31-image-02.jpeg)

### Working with JavaScript testing framework - Mocha:

- Mocha is a popular JavaScript testing framework that runs on Node.js and in the browser. It provides a flexible and feature-rich environment for writing and
executing test cases, making it widely used for testing applications, including web applications. Mocha supports various testing styles, such as BDD (Behavior-Driven Development), TDD (Test-Driven Development), and traditional testing.

![Image from page 32](01-Software-Testing-Images/page-32-image-01.jpeg)

![Image from page 32](01-Software-Testing-Images/page-32-image-02.jpeg)

![Image from page 32](01-Software-Testing-Images/page-32-image-03.jpeg)

![Image from page 33](01-Software-Testing-Images/page-33-image-01.jpeg)

### Building Test Run Reports with Mocha:

![Image from page 33](01-Software-Testing-Images/page-33-image-02.jpeg)

### Adding screenshots to our Automation reports with Mochawesome:

![Image from page 34](01-Software-Testing-Images/page-34-image-01.jpeg)

![Image from page 35](01-Software-Testing-Images/page-35-image-01.jpeg)

## Cross browser Testing:-

### Browser Tests and Cross Browser Testing:

**Browser Testing:**

- Browser Testing guarantees the proper functioning of your web application across a variety of web browsers.
- This leads to enhanced user experiences, wider audience accessibility and heightened compatibility.
- Highlights the diversity of web browsers - Chrome, Firefox, Edge, Safari etc.
- Mentions browser specific behaviours and rendering differences.
- Emphasises the need to deliver a consistent user experience.
- Types - Manual and Automated

**Cross Browser Testing:**

- Cross browser testing validates a website's performance and appearance across multiple web browsers to ensure consistency and compatibility.

**Why Cross Browser Testing:**

- User experience consistency
- Broad audience reach
- Bug identification
- Compliance and accessibility
- Reputation and customer satisfaction

**Challenges in Cross Browser Testing:**

- Browser diversity
- Inconsistent rendering
- Dynamic web elements
- Mobile devices
- Maintenance overhead

**Cross Browser Testing Tools:**

- BitBar
- BrowserStack
- SauceLabs

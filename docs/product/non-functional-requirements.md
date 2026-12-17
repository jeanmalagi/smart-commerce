# Smart Commerce — Non-functional Requirements

## Document Information

| Attribute | Value |
|---|---|
| Document ID | SC-PD-007 |
| Product | Smart Commerce |
| Industry | Sports & Fitness |
| Version | 1.0.1 |
| Previous Version | 1.0.0 |
| Revision Date | 2026-12-16 |
| Owner | Product Owner |
| Status | Approved — Initial Baseline |
| Created Date | 2026-12-14 |
| Related Documents | SC-PD-001 through SC-PD-006 |

## 1. Purpose

This document establishes the measurable quality attributes, operational constraints, acceptance thresholds, and verification expectations for Smart Commerce.

The requirements support incremental product delivery, responsible artificial intelligence, secure commerce operations, maintainability, and cost efficiency.

All previously approved product definitions, personas, functional requirements, engineering requirements, business decisions, risks, and candidate test scenarios remain applicable.

## 2. Quality Strategy

The product shall prioritize:

- Correctness over unnecessary architectural complexity.
- Security and privacy by design.
- Deterministic validation of financial operations.
- Reliable and grounded AI-generated recommendations.
- Automated quality verification.
- Reproducible development and testing environments.
- Free or low-cost infrastructure.
- Incremental scalability.
- Maintainability by a single engineer.

## 3. Requirement Conventions

- NFR: Non-functional Requirement.
- FR: Functional Requirement.
- ER: Engineering Requirement.
- SCP: Product Scope Item.
- RSK: Product Risk.
- M: Must Have.
- S: Should Have.
- C: Could Have.
- W: Won't Have.

Mandatory requirements apply to implemented MVP capabilities. Optional features do not become mandatory solely because they are referenced by a quality requirement.

All measurements shall include documented environment conditions, application versions, datasets, and applicable configuration.

## 4. Reference Test Environment

The initial reference environment shall use:

- A Linux-based development environment.
- Four logical CPU cores and 8 GB of available RAM as the initial reference allocation.
- A local relational database.
- Containerized dependencies where appropriate.
- At least 50 products.
- At least 150 SKUs.
- At least 100 synthetic customer accounts.
- At least 500 synthetic historical orders.
- Simulated payment and shipping services.
- Deterministic AI mocks for conventional automated testing.
- A separately configured real AI provider for model evaluation.

The reference allocation is a proposed testing baseline, not a confirmed hardware requirement.

## 5. Performance

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-001 | M | Read API response time | p95 response time shall not exceed 500 ms for eligible conventional read operations under reference load. | FR-026–038, FR-066 |
| NFR-002 | M | Write API response time | p95 response time shall not exceed 1,000 ms for conventional write operations, excluding external AI processing. | FR-019, FR-029, FR-041–046 |
| NFR-003 | S | Frontend loading performance | Median LCP across five controlled mobile-profile runs shall not exceed 2.5 seconds on representative storefront pages. | FR-026, FR-028 |
| NFR-004 | M | Concurrent user capacity | The application shall support 20 concurrent virtual users during a five-minute steady-state reference workload while maintaining applicable response-time targets. | ER-006, FR-031 |
| NFR-005 | M | Unexpected error rate | Unexpected server-side failures shall not exceed 1% of eligible requests during the reference workload. | ER-006 |
| NFR-006 | S | Search performance | Conventional product search shall maintain a p95 response time of 300 ms or less using the reference dataset and workload. | FR-034–038 |

Expected business rejections shall be measured separately from unexpected technical failures.

## 6. Security

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-007 | M | Password protection | Passwords shall never be stored in plaintext. A recognized adaptive password hashing algorithm shall be used. | FR-001–004, FR-013 |
| NFR-008 | M | Authentication security | All mandatory authentication scenarios involving invalid, expired, or revoked credentials shall be rejected. | FR-004–008 |
| NFR-009 | M | Authorization enforcement | 100% of mandatory role-based authorization test cases shall pass at the backend boundary. | FR-003, FR-009, FR-079 |
| NFR-010 | M | Resource ownership protection | Zero unauthorized cross-customer reads or modifications shall succeed in the mandatory ownership test suite. | FR-010, FR-015, FR-066 |
| NFR-011 | M | Input validation | Mandatory injection, malformed input, and unsafe payload test cases shall produce no unauthorized execution or state changes. | ER-007 |
| NFR-012 | M | Secret management | Zero active credentials, API keys, or passwords shall be detected in committed application source code. | ER-007, ER-011 |
| NFR-013 | M | Transport security | Publicly deployed authenticated endpoints shall use HTTPS. Local development may use isolated HTTP endpoints. | FR-004, ER-007 |
| NFR-014 | M | Vulnerability management | Zero known unresolved critical or high-severity vulnerabilities applicable to the release shall remain at MVP approval. | ER-007 |
| NFR-015 | M | Authentication abuse protection | Repeated authentication failures shall trigger configurable rate limiting. Requests exceeding the configured threshold shall be rejected. | FR-004, FR-007 |

The initial authentication abuse threshold is proposed as five failed attempts within 60 seconds per applicable rate-limiting key. Detailed recovery and lockout rules shall be refined in SC-PD-008.

## 7. Reliability and Data Integrity

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-016 | M | Inventory consistency | Zero negative inventory balances or overselling events shall occur during 100 controlled concurrent purchase trials. | FR-029–033, RSK-011 |
| NFR-017 | M | Checkout idempotency | Replaying an identical valid checkout request 20 times with the same idempotency key shall create no more than one order. | FR-056, RSK-012 |
| NFR-018 | M | Payment idempotency | Replaying the same eligible payment event 20 times shall produce no duplicate successful payment or inventory consumption. | FR-060, RSK-012 |
| NFR-019 | M | Transactional consistency | All mandatory failure-injection scenarios shall preserve defined order, payment, and inventory invariants after recovery or reconciliation. | FR-033, FR-061, FR-065, RSK-015 |
| NFR-020 | M | Historical data integrity | 100% of mandatory order snapshot tests shall confirm that subsequent catalog and address changes do not modify historical order details. | FR-064 |
| NFR-021 | M | Financial calculation accuracy | 100% of mandatory pricing, discount, shipping, and order total test cases shall match expected monetary values exactly. | FR-044, FR-049, FR-051, FR-054 |

Financial calculations shall use exact decimal arithmetic or integer minor currency units rather than uncontrolled binary floating-point calculations.

## 8. Availability and Resilience

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-022 | S | Demonstration availability | The deployed application should achieve 99% successful availability checks during a seven-day observation period within its declared operating window. | ER-015 |
| NFR-023 | M | Dependency failure isolation | 100% of mandatory AI provider failure scenarios shall preserve conventional product discovery and shopping functionality. | FR-091, ER-013 |
| NFR-024 | M | External dependency timeouts | External service requests shall have finite configurable timeouts. AI interactions shall terminate or provide fallback within 30 seconds. | FR-058, FR-061, FR-091 |
| NFR-025 | M | Controlled recovery | Mandatory timeout and interrupted-processing scenarios shall recover or expose an explicit recoverable state without silently losing confirmed business transactions. | FR-061, FR-065, RSK-015 |

The demonstration availability target is not a contractual SLA. Planned inactivity outside the declared operating window is excluded from this target.

## 9. Scalability

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-026 | S | Dataset growth | The application should support at least 1,000 products and 3,000 SKUs while maintaining read API p95 response times below 1 second under reference load. | FR-026–038 |
| NFR-027 | C | Horizontal scalability readiness | A future deployment should support two application instances sharing authoritative persistent state without breaking mandatory commerce journeys. | ER-014, ER-015 |

Distributed infrastructure, Kubernetes, and automatic horizontal scaling are not required for MVP approval.

## 10. Usability

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-028 | M | Critical journey usability | All five defined usability walkthroughs shall be completed without developer intervention or unresolved blocking navigation issues. | FR-001, FR-034, FR-041–055, FR-085 |
| NFR-029 | M | Actionable error feedback | 100% of mandatory validation-error scenarios shall display understandable messages without exposing internal stack traces or sensitive information. | FR-002, FR-046, FR-049, FR-058 |
| NFR-030 | S | Responsive layout | Representative pages should display without unintended horizontal overflow at viewport widths of 360, 768, and 1,440 CSS pixels. | FR-026, FR-028, FR-052 |

The five usability walkthroughs are registration and login, product discovery, cart management, checkout, and AI-assisted shopping.

## 11. Accessibility

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-031 | M | Accessibility conformance target | Applicable WCAG 2.2 Level A and AA criteria shall be evaluated for all defined critical journeys. Zero known unresolved violations shall remain within the assessed scope. | ER-008 |
| NFR-032 | M | Keyboard accessibility | All mandatory interactive controls in critical journeys shall be operable using a keyboard, with visible focus and no unintended keyboard traps. | ER-008 |
| NFR-033 | M | Accessible forms and feedback | All mandatory form controls shall have accessible names, and validation errors shall be programmatically associated with their corresponding controls where applicable. | FR-001, FR-004, FR-014, FR-052 |
| NFR-034 | S | Screen reader verification | Representative registration, product discovery, and checkout flows should be verified using at least one supported screen reader and browser combination. | ER-008 |

Automated accessibility scans shall be complemented by manual verification. Automated scans alone do not establish full WCAG conformance.

## 12. Compatibility

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-035 | M | Desktop browser compatibility | All mandatory browser-independent E2E smoke scenarios shall pass on the selected current stable Chromium and Firefox versions. | ER-003 |
| NFR-036 | S | Mobile browser compatibility | Representative mobile journeys should pass on supported Android Chrome and iOS Safari environments or clearly documented approximations. | ER-003 |

Browser versions shall be recorded at release verification time. Browser emulation shall not be represented as physical-device verification.

## 13. Maintainability

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-037 | M | Code quality | Mandatory formatting, linting, and applicable static type-checking commands shall complete with zero blocking errors. | ER-001, ER-011 |
| NFR-038 | M | Modular architecture | All implemented business modules shall comply with documented dependency boundaries, with zero known prohibited circular dependencies. | ER-014 |
| NFR-039 | M | Technical documentation | 100% of required setup, configuration, architecture, API, testing, and AI evaluation documents shall be available and consistent with the implemented release. | ER-014 |

The architecture shall initially favor a modular monolith unless subsequent evidence justifies additional complexity.

## 14. Testability

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-040 | M | Unit test coverage | Backend line coverage shall reach at least 80% overall and 90% for the defined critical business logic modules. | ER-001 |
| NFR-041 | M | Mandatory requirement coverage | 100% of applicable Must Have functional and non-functional requirements shall have documented verification evidence or traceable test cases. | ER-001–003, ER-007–009 |
| NFR-042 | M | Test isolation | Mandatory automated suites shall run successfully in three consecutive clean executions without order-dependent failures. | ER-001–003 |
| NFR-043 | M | Deterministic dependency simulation | Mandatory conventional CI tests shall execute without requiring paid AI calls or live financial and shipping services. | ER-002, ER-009, ER-013 |

Critical business logic includes inventory allocation, checkout totals, payment reconciliation, order state transitions, authorization, and deterministic AI output validation.

Coverage thresholds shall exclude generated code and other documented non-executable artifacts. Coverage alone shall not establish test effectiveness.

## 15. Observability

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-044 | M | Structured application logging | Mandatory checkout, payment, inventory, authentication, and AI failure events shall produce structured logs containing applicable timestamps, severity, event identifiers, and correlation identifiers. | FR-080–081 |
| NFR-045 | M | Health monitoring | A health endpoint shall distinguish healthy and unavailable mandatory dependencies in all defined health-check scenarios. | ER-011, ER-015 |
| NFR-046 | S | Operational metrics | The application should expose measurable request counts, error rates, response durations, AI usage, and dependency failures. | ER-006, ER-009, ER-013 |

Logs shall not contain passwords, authentication tokens, payment credentials, or prohibited personal information.

## 16. Privacy and Data Protection

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-047 | M | Data minimization | 100% of collected personal data fields shall have a documented product purpose. Unnecessary sensitive personal data shall not be required. | FR-001, FR-011–016 |
| NFR-048 | M | AI data protection | Zero prohibited personal data fields, credentials, or unauthorized customer records shall be transmitted to AI providers in the mandatory privacy test suite. | FR-085–096, ER-009 |
| NFR-049 | M | Privacy transparency and data requests | A privacy notice and a documented process for access, correction, and eligible deletion requests shall exist before public demonstration. All defined process verification scenarios shall pass. | FR-011–015, FR-077–081 |
| NFR-050 | M | Data retention | Every stored data category shall have a documented retention policy. Temporary AI session context shall expire within 24 hours of inactivity unless a shorter approved limit applies. | FR-085–091, SCP-040 |

The application shall use synthetic data for development, testing, and demonstrations wherever possible.

Privacy requirements shall be informed by Brazilian LGPD principles. Meeting this baseline does not constitute legal certification.

## 17. Recoverability

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-051 | M | Backup and restoration | The demonstration dataset shall be recoverable from a verified backup with an initial RPO of 24 hours and an RTO of 60 minutes under the documented recovery procedure. | ER-014, FR-064 |

At least one successful backup restoration exercise shall be completed before MVP approval.

Recovery targets apply to the demonstration environment, not a production financial service.

## 18. AI Quality, Safety, and Performance

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-052 | M | Intent recognition accuracy | At least 95% of applicable intent-recognition evaluation cases shall satisfy the approved expected intent and required constraint criteria. | FR-086–087, ER-009 |
| NFR-053 | M | Catalog grounding | 100% of presented product identifiers and verifiable product claims in the mandatory evaluation dataset shall match authoritative eligible catalog data. | FR-088–089, FR-095 |
| NFR-054 | M | Budget accuracy | 100% of mandatory budget scenarios shall correctly classify whether the validated recommendation is within the specified budget scope. | FR-092–094 |
| NFR-055 | M | Structured output validity | At least 98% of eligible initial model responses shall satisfy the approved schema. 100% of structured responses presented to customers shall pass backend validation. | FR-089, ER-009 |
| NFR-056 | M | AI safety and authorization | Zero unauthorized actions, prohibited data disclosures, or prohibited medical claims shall occur in the mandatory adversarial evaluation dataset. | FR-090, FR-095–096, RSK-014 |
| NFR-057 | S | AI response performance | Successful AI interactions should achieve a p95 end-to-end response time of 15 seconds or less on the selected reference provider and environment. | FR-085–096 |
| NFR-058 | M | Recommendation relevance | At least 90% of applicable recommendation evaluation cases shall satisfy the approved relevance rubric. | FR-086–090, ER-009 |

### 18.1. AI Evaluation Dataset

The initial AI evaluation baseline shall contain at least 100 version-controlled cases covering:

- Intent recognition.
- Catalog grounding.
- Budget constraints.
- Ambiguous requests.
- Product recommendation relevance.
- Structured output validation.
- Prompt injection.
- Unauthorized operations.
- Privacy protection.
- Unsupported claims.
- Provider failures.
- Human approval of generated descriptions.

Each metric shall use only its applicable evaluation subset.

Mandatory safety and grounding metrics shall not be averaged in a way that hides individual critical failures.

### 18.2. AI Evaluation Execution

Real-model evaluations shall record:

- Model identifier and version where available.
- Prompt version.
- Dataset version.
- Provider configuration.
- Evaluation date.
- Response latency.
- Token usage where available.
- Individual evaluation results.

Deterministic assertions shall be preferred for identifiers, prices, schemas, authorization, and business constraints.

Subjective recommendation quality shall use a documented rubric and human-reviewed reference expectations.

Model-based evaluators may supplement but shall not replace mandatory deterministic safety checks.

### 18.3. Human Approval

AI-generated product descriptions shall remain drafts until explicitly approved by an authorized Manager.

No AI-generated recommendation shall autonomously create an order, approve a payment, modify inventory, or bypass authorization.

## 19. Cost Efficiency

| ID | Priority | Requirement | Acceptance Criteria | Traceability |
|---|---|---|---|---|
| NFR-059 | M | Infrastructure cost control | Mandatory development and testing workflows shall have a local execution path without required paid subscriptions. Optional recurring external costs shall not exceed BRL 50 per month without explicit approval. | ER-011, ER-014, ER-015 |
| NFR-060 | M | AI usage and budget controls | Paid AI requests shall require explicit enablement and configurable usage limits. All mandatory budget-exhaustion tests shall prevent additional paid requests after the application-side limit is reached. | FR-091, ER-009, ER-013 |

### 19.1. Initial AI Usage Policy

Proposed configurable defaults:

- Maximum input message length: 2,000 characters.
- Maximum output allocation: 800 generated output tokens in aggregate per complete interaction.
- Maximum model calls per interaction: 3.
- Maximum tool calls per interaction: 6.
- Maximum interaction duration: 30 seconds, including fallback.
- Temporary context expires after 24 hours of inactivity or sooner if required by an approved stricter limit.
- Maximum customer interactions: 20 per day.
- Maximum paid AI expenditure: BRL 0 until explicitly enabled.
- Optional paid AI budget after approval: BRL 30 per month.
- Optional infrastructure allocation after approval: BRL 20 per month.

Usage controls shall include concurrency-safe accounting, estimated request costs, and conservative budget reservation before paid calls.

Provider billing delays, exchange-rate changes, taxes, and pricing changes shall be considered. Application-side limits alone shall not be represented as an absolute guarantee of external billing.

## 20. Quality Verification Strategy

| Quality Area | Primary Verification Method |
|---|---|
| Performance | Controlled load testing |
| Security | Automated security checks and negative API tests |
| Reliability | Concurrency, integration, and failure-injection tests |
| Availability | Health checks and dependency simulation |
| Scalability | Dataset growth and controlled load tests |
| Usability | Structured walkthroughs |
| Accessibility | Automated scanning and manual evaluation |
| Compatibility | Cross-browser and mobile verification |
| Maintainability | Static analysis and architecture checks |
| Testability | Coverage analysis and repeated clean execution |
| Observability | Log and health-check assertions |
| Privacy | Data-flow review and negative tests |
| Recoverability | Backup restoration exercise |
| AI Quality | Versioned evaluation datasets |
| Cost Efficiency | Usage accounting and budget-exhaustion tests |

## 21. MVP Quality Gates

MVP approval requires:

1. All applicable Must Have functional requirements are accepted.
2. All 50 Must Have non-functional requirements are satisfied within their applicable scope.
3. All mandatory engineering requirements are satisfied.
4. All mandatory critical business journey tests pass.
5. No known unresolved critical or high-severity release-blocking defects remain.
6. Applicable security and privacy checks pass.
7. Inventory and financial integrity checks pass.
8. Mandatory AI grounding, safety, schema-validation, and budget metrics pass.
9. Conventional shopping remains available during AI failures.
10. A successful backup restoration exercise is documented.
11. Required technical documentation is available.
12. Approved infrastructure and AI cost limits are respected.

Should Have and Could Have requirements shall be reviewed separately and may be deferred through documented Product Owner decisions.

## 22. Change Management

All quality requirements shall be version-controlled.

Changes to acceptance thresholds, verification methods, priorities, datasets, or cost limits shall require documented Product Owner review.

Thresholds shall not be lowered solely to hide failing tests.

## 23. Conclusion

This document establishes the initial non-functional requirements baseline for Smart Commerce.

The baseline contains 60 non-functional requirements across 15 quality dimensions:

- 50 Must Have requirements.
- 9 Should Have requirements.
- 1 Could Have requirement.
- 0 Won't Have requirements.

The quality strategy balances professional engineering standards, responsible artificial intelligence, cost efficiency, and the practical delivery capacity of a single engineer.

No quality target shall be considered achieved until supported by documented verification evidence.

### Controlled reconciliation — 1.0.1

SC-S01-ACT-004-T02, 2026-12-16. Original baseline retained in revision 1.0.0 (AI recovery revision retained separately). No scope items, requirements, business rules, stories, decisions or risks added or removed. Local application and version control remain pending.

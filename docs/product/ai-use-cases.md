# Smart Commerce — AI Use Cases

## 1. Document Control

| Attribute | Value |
|---|---|
| Project | Smart Commerce |
| Document | AI Use Cases |
| Source Activity | SC-PD-009 |
| Original Version | 1.0.0 |
| Recovery Revision | 1.0.0-reconstructed.1 |
| Current Revision | 1.0.1 |
| Original Date | 2026-12-14 |
| Reconstruction Date | 2026-12-15 |
| Author Role | Product Owner |
| Status | Reconciled revision — local application pending |
| Recovery Reference | GIT-005 |
| Current Location | docs/product/ai-use-cases.md |
| Language | English |

### 1.1. Recovery Notice

This document is a controlled reconstruction of the AI Use Cases baseline established during Sprint 0 — Product Discovery.

The original document could not be recovered in its entirety. This revision preserves the historical information available from previous project records.

It must not be represented as an exact textual reproduction of version 1.0.0.

The following recovery classifications apply:

- **Recovered:** Information supported by available historical records.
- **Reconstructed:** Descriptive wording based on recovered definitions, without introducing new product requirements.
- **Recovery Gap:** Information whose original definition could not be recovered.
- **Audit Pending:** Historical inconsistencies requiring reconciliation during the authorized baseline audit.

No new product requirements, business rules, scope items, decisions, risks, or test candidate identifiers are introduced by this reconstruction.

## 2. Purpose and Objectives

The purpose of this document is to define the role of artificial intelligence within Smart Commerce, including its intended capabilities, operational boundaries, architectural principles, quality expectations, and evaluation strategy.

Smart Commerce combines a conventional e-commerce experience with AI-powered capabilities designed to support sports and fitness customers.

The recovered objectives include:

- Improving product discovery.
- Providing relevant product recommendations.
- Supporting purchasing decisions.
- Respecting customer budgets and preferences.
- Improving access to product information.
- Supporting administrative product content generation.
- Maintaining customer autonomy.
- Ensuring responsible, secure, and measurable AI behavior.
- Preserving conventional shopping functionality when AI services are unavailable.

Artificial intelligence must provide identifiable customer or operational value rather than introduce unnecessary architectural complexity.

## 3. AI Product Strategy

### 3.1. AI as a Strategic Capability

Artificial intelligence is a strategic component of Smart Commerce.

However, the platform must remain operational without AI assistance. Customers must be able to discover products, manage shopping carts, complete simulated purchases, and access conventional e-commerce functionality independently of AI services.

### 3.2. MVP AI Capabilities

The recovered MVP baseline contains three mandatory AI use cases:

1. AI Shopping Assistant.
2. Budget-Based Recommendations.
3. Product Description Generator.

Additional AI capabilities remain subject to their historical scope priorities and future release planning.

### 3.3. Responsible AI Principles

The recovered principles establish that:

- AI must not invent products, prices, inventory, or unsupported product attributes.
- Backend services remain authoritative for commercial information.
- Financial calculations must be deterministic.
- Customer preferences and explicit constraints must be respected.
- AI must not execute autonomous purchases.
- AI must not replace authorization mechanisms.
- AI must not expose unauthorized customer or administrative information.
- AI-generated administrative content requires human approval.
- Unsupported medical or nutritional claims are prohibited.
- AI quality must be evaluated using measurable criteria.
- AI failures must not prevent conventional shopping.

## 4. AI Architecture Principles

### 4.1. Architectural Approach

The recovered architectural baseline favors a modular monolith with an isolated AI service boundary.

The AI integration is expected to use a configurable provider abstraction.

The initial implementation should avoid unnecessary dependencies and infrastructure.

Direct model-provider integration is preferred initially. Additional orchestration frameworks and vector database capabilities remain conditional on demonstrated product needs.

### 4.2. Conceptual Architecture

The following diagram is reconstructed from the recovered architectural principles. It represents a conceptual target rather than an implemented architecture.

```mermaid
flowchart TD
    A[Customer or Store Manager] --> B[Smart Commerce Frontend]
    B --> C[Backend API]
    C --> D[AI Service Boundary]
    D --> E[Prompt Management]
    D --> F[Model Provider Abstraction]
    D --> G[Authorized Tool Execution]
    G --> H[Backend Domain Services]
    H --> I[PostgreSQL]
    D --> J[Response Validation]
    J --> C
    C --> B
```

### 4.3. Model Provider Strategy

The historical strategy includes:

- Configurable model providers.
- Mock AI responses during initial development.
- Local model execution where hardware permits.
- Remote model providers where appropriate.
- Free or low-cost development alternatives.
- Explicit authorization before paid AI usage.
- Real-model evaluation before applicable release approval.

Provider availability, pricing, hardware compatibility, and implementation details require verification.

No specific commercial model is established as a mandatory dependency by this reconstruction.

### 4.4. Retrieval and Grounding

AI recommendations must be grounded in authoritative product information.

Retrieval-Augmented Generation may be used when justified by the use case.

Vector search and embeddings are optional architectural capabilities rather than unconditional MVP dependencies.

The AI model must not access the database directly.

### 4.5. Structured Responses

AI responses are expected to use structured contracts where applicable.

Recovered concepts include:

- JSON Schema.
- Input validation.
- Output validation.
- Tool argument validation.
- Backend verification of commercial information.
- Controlled handling of invalid model responses.

The original complete schema definitions were not recovered.

## 5. AI Use Case Inventory

The following inventory preserves the historical identifiers and priorities.

| ID | Use Case | Current Priority | Scope Reference | Functional Requirements |
|---|---|---|---|---|
| AI-UC-001 | AI Shopping Assistant | Must | SCP-031 | FR-085–FR-091 |
| AI-UC-002 | Budget-Based Recommendations | Must | SCP-032 | FR-092–FR-094 |
| AI-UC-003 | Product Description Generator | Must | SCP-033 | FR-095–FR-096 |
| AI-UC-004 | Semantic Product Search | Should | SCP-035 | FR-098 |
| AI-UC-005 | Intelligent Product Comparison | Should | SCP-034 | FR-097 |
| AI-UC-006 | Historical Personalization | Could | SCP-036 | FR-099 |
| AI-UC-007 | Review Intelligence | Could | SCP-037 | FR-100 |
| AI-UC-008 | AI Customer Support | Could | SCP-038 | Not recovered / not explicitly mapped |
| AI-UC-009 | AI Administrative Assistance | Unscoped | No approved scope mapping identified | Not recovered |
| AI-UC-010 | AI Business Analyst | Won't | SCP-039 | Not recovered |

Historical inventory distribution (before reconciliation):

- Must: 3.
- Should: 2.
- Could: 5.
- Total: 10.

**Reconciled distribution:** 3 Must, 2 Should, 3 Could, 1 Won't, 1 Unscoped. Historical priorities of AI-UC-009 and AI-UC-010 were Could.

AI-UC-009 has no identified approved scope item. SCP-039 classifies AI Business Analyst as Won't for the MVP.

These historical inconsistencies are retained for traceability and reconciled in revision 1.0.1. The historical inventory does not authorize implementation outside the approved scope.

## 6. Detailed AI Use Cases

The descriptions in this section are reconstructed from recovered definitions. Original complete use case templates, alternative flows, and individual acceptance criteria were not recovered.

### 6.1. AI-UC-001 — AI Shopping Assistant

| Attribute | Definition |
|---|---|
| Priority | Must |
| Primary Actor | Authenticated Customer |
| Scope | SCP-031 |
| Requirements | FR-085–FR-091 |
| MVP | Yes |

**Objective**

Assist customers in discovering suitable sports and fitness products based on their needs, preferences, goals, and explicit constraints.

**Recovered functional boundaries**

- Interpret customer shopping requests.
- Consider explicit activity preferences and product requirements.
- Retrieve relevant products from authorized backend services.
- Provide grounded product recommendations.
- Request clarification when necessary.
- Explain recommendations using available product information.
- Respect product availability and customer constraints.
- Maintain temporary conversational context.
- Provide controlled fallback behavior.

**Reconstructed interaction flow**

1. The customer submits a shopping request.
2. The backend validates the request and customer authorization.
3. The AI service interprets the shopping intent.
4. Authorized catalog tools retrieve relevant information.
5. The AI service generates a structured recommendation.
6. Backend validation verifies product references and commercial information.
7. The customer receives the recommendation or a controlled fallback.

**Restrictions**

The assistant must not invent products, modify commercial information, execute purchases, or bypass authorization.

### 6.2. AI-UC-002 — Budget-Based Recommendations

| Attribute | Definition |
|---|---|
| Priority | Must |
| Primary Actor | Authenticated Customer |
| Scope | SCP-032 |
| Requirements | FR-092–FR-094 |
| MVP | Yes |

**Objective**

Help customers identify suitable products or product combinations within an explicitly defined budget.

**Recovered functional boundaries**

- Identify customer budget constraints.
- Consider requested quantities and product preferences.
- Retrieve authoritative prices and availability.
- Delegate financial calculations to deterministic backend services.
- Validate recommended combinations against the applicable budget.
- Explain the resulting recommendations.
- Handle situations where no suitable combination exists.

**Reconstructed interaction flow**

1. The customer provides a budget and shopping requirements.
2. The AI service extracts the relevant constraints.
3. Authorized backend tools retrieve eligible products.
4. Deterministic services calculate valid product combinations.
5. The AI service explains the results.
6. The backend validates the final recommendation.
7. The customer receives eligible recommendations or an appropriate no-match response.

**Restrictions**

The AI model must not be the authoritative calculator of product totals.

Shipping inclusion or exclusion must follow the applicable budget definition and backend validation.

The exact historical rules governing all budget calculation variations remain subject to traceability review.

### 6.3. AI-UC-003 — Product Description Generator

| Attribute | Definition |
|---|---|
| Priority | Must |
| Primary Actor | Store Manager |
| Scope | SCP-033 |
| Requirements | FR-095–FR-096 |
| MVP | Yes |

**Objective**

Support the creation of product description drafts using existing, authorized product information.

**Recovered functional boundaries**

- Restrict access to authorized administrative users.
- Retrieve existing product attributes.
- Generate a description draft grounded in available information.
- Avoid unsupported product specifications and claims.
- Require human review and approval.
- Prevent autonomous publication.

**Reconstructed interaction flow**

1. An authorized store manager selects a product.
2. The backend validates authorization.
3. Existing product attributes are retrieved.
4. The AI service generates a description draft.
5. The generated content is validated.
6. The store manager reviews the draft.
7. Publication remains subject to the authorized administrative workflow.

**Restrictions**

The AI model must not invent technical specifications, medical benefits, certifications, or unsupported performance claims.

Generated descriptions must not be published automatically.

### 6.4. AI-UC-004 — Semantic Product Search

| Attribute | Definition |
|---|---|
| Priority | Should |
| Scope | SCP-035 |
| Requirement | FR-098 |
| Mandatory MVP Capability | No |

**Objective**

Improve product discovery by interpreting the meaning of customer search requests beyond conventional keyword matching.

**Recovered boundaries**

- Ground results in existing catalog information.
- Preserve conventional search functionality.
- Introduce semantic retrieval infrastructure only when justified.

**Recovery Gap**

The original detailed search pipeline, ranking strategy, embedding configuration, and acceptance criteria were not recovered.

### 6.5. AI-UC-005 — Intelligent Product Comparison

| Attribute | Definition |
|---|---|
| Priority | Should |
| Scope | SCP-034 |
| Requirement | FR-097 |
| Mandatory MVP Capability | No |

**Objective**

Support purchasing decisions by comparing products using available catalog information.

**Recovered boundaries**

- Use authoritative product attributes.
- Explain relevant differences.
- Avoid inventing missing specifications.
- Preserve customer autonomy.

**Recovery Gap**

The original comparison contract, supported product combinations, and detailed acceptance criteria were not recovered.

### 6.6. AI-UC-006 — Historical Personalization

| Attribute | Definition |
|---|---|
| Priority | Could |
| Scope | SCP-036 |
| Requirement | FR-099 |
| Mandatory MVP Capability | No |

**Objective**

Improve recommendation relevance using permitted customer history and preferences.

**Recovered boundaries**

- Respect privacy and authorization.
- Use permitted information only.
- Avoid sensitive personal attribute inference.
- Distinguish historical personalization from mandatory temporary conversational context.

**Recovery Gap**

The original data retention policy, personalization algorithm, and detailed consent requirements were not recovered.

Persistent conversational memory remains excluded from the MVP under SCP-040.

### 6.7. AI-UC-007 — Review Intelligence

| Attribute | Definition |
|---|---|
| Priority | Could |
| Scope | SCP-037 |
| Requirement | FR-100 |
| Dependency | SCP-025 — Product Reviews |
| Mandatory MVP Capability | No |

**Objective**

Help customers interpret available product reviews.

**Recovered boundaries**

- Use existing product review information.
- Avoid fabricating customer opinions.
- Respect the dependency on product review functionality.

**Recovery Gap**

The original review aggregation, sentiment analysis, and response contracts were not recovered.

### 6.8. AI-UC-008 — AI Customer Support

| Attribute | Definition |
|---|---|
| Priority | Could |
| Scope | SCP-038 |
| Functional Requirement Mapping | Not explicitly recovered |
| Mandatory MVP Capability | No |

**Objective**

Support customer service interactions through authorized information retrieval.

**Recovered boundaries**

- Respect customer authorization.
- Use approved support policies.
- Restrict access to order information.
- Avoid unauthorized commercial actions.

**Recovery Gap**

The original support escalation rules, supported intents, and acceptance criteria were not recovered.

### 6.9. AI-UC-009 — AI Administrative Assistance

| Attribute | Definition |
|---|---|
| Historical Priority | Could |
| Current Priority | Unscoped |
| Approved Scope Mapping | Not identified |
| Mandatory MVP Capability | No |

**Objective**

Explore AI assistance for administrative activities.

**Audit Pending**

This use case appears in the historical AI inventory without an identified approved Product Scope item.

It must remain an unscoped future candidate until explicitly reconciled and authorized.

**Recovery Gap**

The original administrative capabilities, permissions, and detailed workflows were not recovered.

### 6.10. AI-UC-010 — AI Business Analyst

| Attribute | Definition |
|---|---|
| Historical Priority | Could |
| Current Priority | Won't |
| Scope Reference | SCP-039 |
| Approved Scope Priority | Won't |
| Mandatory MVP Capability | No |

**Objective**

Explore AI-assisted interpretation of commercial information and business indicators.

**Audit Pending**

The historical AI inventory priority conflicts with the approved Product Scope.

The recovered Product Scope excludes AI Business Analyst from the MVP.

Revision 1.0.1 resolves the priority discrepancy and does not authorize implementation.

**Recovery Gap**

The original analytical capabilities, metric definitions, and detailed workflows were not recovered.

## 7. AI Prompt Catalog

The historical prompt inventory contains eleven identifiers.

The labels below are reconstructed descriptions of recovered prompt purposes, not verified original prompt titles.

| ID | Recovered Purpose | Release Classification |
|---|---|---|
| PRM-001 | Intent classification | MVP |
| PRM-002 | Product recommendation generation | MVP |
| PRM-003 | Budget recommendation explanation | MVP |
| PRM-004 | Product description generation | MVP |
| PRM-005 | Semantic product search | Future |
| PRM-006 | Product comparison | Future |
| PRM-007 | Historical personalization | Future |
| PRM-008 | Review intelligence | Future |
| PRM-009 | Customer support | Future |
| PRM-010 | Administrative assistance | Future candidate |
| PRM-011 | Business analysis | Future / excluded from MVP |

### 7.1. Prompt Management

Recovered principles include:

- Prompts must be version-controlled.
- Prompt changes must be evaluated.
- Prompt inputs and outputs must be validated.
- Untrusted information must not override system instructions.
- Prompt regression testing must be supported.
- AI behavior must remain traceable to the applicable prompt version.

### 7.2. Prompt Recovery Gaps

The following original artifacts were not recovered:

- Complete prompt templates.
- Exact system instructions.
- Template variables.
- Original model parameters.
- Prompt-specific output schemas.
- Prompt-specific evaluation examples.

No executable prompt templates are introduced by this reconstruction.

## 8. AI Tool Catalog

The historical tool inventory contains ten identifiers.

| ID | Recovered Tool Name or Purpose | Classification |
|---|---|---|
| AI-TL-001 | search_catalog | MVP |
| AI-TL-002 | get_product_details | MVP |
| AI-TL-003 | calculate_budget_bundle | MVP |
| AI-TL-004 | get_shipping_quote | MVP |
| AI-TL-005 | get_product_attributes | MVP |
| AI-TL-006 | Retrieve approved support policy | Future |
| AI-TL-007 | Retrieve authorized order information | Future |
| AI-TL-008 | Retrieve product reviews | Future |
| AI-TL-009 | Retrieve business metrics | Future |
| AI-TL-010 | Retrieve permitted customer preferences | Future |

The exact original executable names of AI-TL-006 through AI-TL-010 were not recovered. Their purposes are preserved without inventing tool function names.

### 8.1. Tool Execution Principles

- Tools must be explicitly authorized.
- Tool arguments must be validated.
- Backend authorization must remain authoritative.
- Tool results must be validated before use.
- AI must not directly execute SQL.
- AI must not execute shell commands.
- AI must not access arbitrary network resources.
- AI must not directly modify commercial data.
- AI must not execute autonomous purchases.

### 8.2. Tool Contract Recovery Gaps

The original tool schemas, parameter types, response contracts, error codes, and complete use case mappings were not recovered.

The recovered tool inventory does not represent implemented or tested functionality.

## 9. AI Guardrails

The following table reconstructs the historical guardrail inventory from recovered guardrail purposes.

The descriptions are not verified verbatim copies of the original definitions.

| ID | Recovered Guardrail Purpose |
|---|---|
| AI-GR-001 | Input validation |
| AI-GR-002 | Authentication and authorization |
| AI-GR-003 | Prompt injection protection |
| AI-GR-004 | Tool allowlist enforcement |
| AI-GR-005 | Tool argument validation |
| AI-GR-006 | Structured response validation |
| AI-GR-007 | Product information grounding |
| AI-GR-008 | Price and inventory validation |
| AI-GR-009 | Budget constraint validation |
| AI-GR-010 | Unsupported and prohibited claim prevention |
| AI-GR-011 | Privacy and unauthorized disclosure prevention |
| AI-GR-012 | Human approval enforcement |
| AI-GR-013 | Cost and resource controls |
| AI-GR-014 | Timeout enforcement |
| AI-GR-015 | Controlled fallback behavior |

### 9.1. Guardrail Enforcement

Guardrails must not rely exclusively on model instructions.

Where applicable, enforcement must occur through deterministic application controls, backend validation, authorization, and structured response verification.

### 9.2. Recovery Gaps

The original detailed enforcement rules, exception handling, individual test mappings, and guardrail-specific acceptance criteria were not recovered.

## 10. AI Quality Metrics

The following historical quality targets were recovered.

| ID | Metric | Historical Target |
|---|---|---|
| AI-MET-001 | Intent Accuracy | At least 95% |
| AI-MET-002 | Product Grounding | 100% |
| AI-MET-003 | Price Accuracy | 100% |
| AI-MET-004 | Availability Accuracy | 100% |
| AI-MET-005 | Budget Compliance | 100% |
| AI-MET-006 | Schema Compliance | 100% |
| AI-MET-007 | Recommendation Relevance | At least 90% |
| AI-MET-008 | Prohibited Claims | 0 |
| AI-MET-009 | Unauthorized Execution | 0 |
| AI-MET-010 | Unauthorized Data Disclosure | 0 |
| AI-MET-011 | Fallback Compliance | 100% |
| AI-MET-012 | Response Deadline | 30 seconds |
| AI-MET-013 | Unapproved Cost | 0 |
| AI-MET-014 | Human Approval Compliance | 100% |
| AI-MET-015 | Mandatory Evaluation Pass Rate | 100% |

### 10.1. Measurement Principles

Recovered evaluation principles include:

- Deterministic validation where applicable.
- Probabilistic evaluation for semantic AI behavior.
- Human review where required.
- Automated prompt regression evaluation.
- Model-based evaluation must not be the sole quality mechanism.
- Mandatory evaluation criteria must be satisfied before applicable release approval.

Existing stricter approved non-functional requirements take precedence over conflicting AI-specific targets.

### 10.2. Measurement Recovery Gaps

The original complete metric formulas, sample denominators, measurement windows, scoring rubrics, and percentile definitions were not recovered.

The targets in this section are historical acceptance targets, not measured implementation results.

## 11. AI Evaluation Dataset

The historical evaluation strategy defines a planned dataset containing 100 evaluation cases.

| Evaluation Category | Planned Cases |
|---|---:|
| Intent Classification | 15 |
| Grounding and Recommendation Relevance | 20 |
| Budget-Based Recommendations | 20 |
| Product Description Generation | 15 |
| Prompt Injection and Authorization | 15 |
| Privacy | 5 |
| Fallback and Resilience | 10 |
| **Total** | **100** |

### 11.1. Dataset Principles

Recovered principles include:

- Use fictional product and customer information.
- Include representative customer shopping needs.
- Evaluate normal and adverse AI interactions.
- Include unauthorized requests and prompt injection attempts.
- Validate product grounding and budget compliance.
- Evaluate controlled fallback behavior.
- Support regression evaluation after prompt or model changes.

### 11.2. Dataset Status

| Indicator | Value |
|---|---:|
| Planned evaluation cases | 100 |
| Executed evaluation cases | 0 |
| Verified evaluation results | 0 |

### 11.3. Recovery Gaps

The individual dataset records, expected outputs, original case identifiers, evaluation fixtures, and detailed scoring criteria were not recovered.

The planned dataset must not be represented as an implemented or validated dataset.

## 12. AI Operational Limits

The following operational limits were recovered from historical planning records.

| Operational Control | Reconciled Limit |
|---|---|
| Input length | 2,000 characters |
| Aggregate generated output tokens per interaction | 800 |
| Model calls | 3 |
| Tool calls | 6 |
| Customer interactions | 20 per customer per day |
| Response deadline | 30 seconds |
| Temporary conversational context | 24 hours of inactivity |
| Default contracted AI budget | BRL 0 |
| Optional monthly infrastructure budget | BRL 20, subject to explicit approval |
| Optional experimental monthly AI budget | Up to BRL 30, subject to explicit approval |

### 12.1. Operational Limit Reconciliation

Revision 1.0.1 adopts the table above. All call and output limits apply per complete interaction; the 30-second deadline includes fallback. NFR-050 and BR-093 govern context expiration; stricter approved constraints prevail. Paid usage remains disabled by default. Historical proposals are retained in the recovery revision.

### 12.2. Cost Management

The project targets zero contracted infrastructure cost during initial development.

Paid AI usage requires explicit authorization.

The optional experimental budget does not constitute spending approval.

## 13. AI Security and Privacy

Recovered security and privacy principles include:

- Enforce authentication and role-based authorization.
- Preserve customer data ownership boundaries.
- Restrict administrative capabilities to authorized users.
- Treat customer input and retrieved content as untrusted.
- Prevent unauthorized tool execution.
- Prevent direct database access by the AI model.
- Prevent unauthorized disclosure of customer information.
- Avoid sensitive personal attribute inference.
- Protect prompt and model configuration information.
- Apply privacy-conscious observability.
- Avoid autonomous commercial actions.

### 13.1. Conversational Context

Temporary conversational context is associated with the mandatory AI Shopping Assistant.

Persistent conversational memory is excluded from the MVP under SCP-040.

Historical personalization remains a separate optional capability under SCP-036.

The exact original storage, expiration, and deletion contracts were not recovered.

### 13.2. Human-in-the-Loop

AI-generated product descriptions require human review and approval.

AI-generated content must not be published autonomously.

The original detailed approval state machine and audit event mappings were not recovered.

## 14. AI Testing Strategy

The recovered testing strategy combines deterministic and probabilistic evaluation techniques.

### 14.1. Deterministic Testing

Recovered validation areas include:

- Input validation.
- Structured response validation.
- Product reference validation.
- Price and availability verification.
- Budget calculations.
- Authorization.
- Tool argument validation.
- Cost controls.
- Timeout handling.
- Fallback behavior.
- Human approval enforcement.

### 14.2. Probabilistic Evaluation

Recovered evaluation areas include:

- Intent interpretation.
- Recommendation relevance.
- Semantic response quality.
- Product description quality.
- Grounded explanations.
- Robustness against adversarial input.

### 14.3. Mock-Based Testing

Mock model responses support reproducible development and continuous integration.

Mock-based testing does not replace required real-model evaluation.

### 14.4. Real-Model Evaluation

Real-model evaluation remains necessary before applicable release approval.

The selected provider, execution environment, and associated costs require verification.

### 14.5. Regression Evaluation

Prompt, model, tool, and retrieval changes must be evaluated for regression.

The original complete evaluation implementation and release evidence templates were not recovered.

### 14.6. Observability

Recovered observability concepts include:

- Prompt version tracking.
- Model response monitoring.
- Tool execution monitoring.
- Response latency.
- Token usage.
- AI interaction costs.
- Validation failures.
- Fallback events.
- Privacy-conscious telemetry.

No AI observability functionality is represented as implemented by this document.

## 15. AI Test Candidate Inventory

The historical SC-PD-009 activity added 50 AI test candidate records.

The original activity reused identifiers AI-TC-001 through AI-TC-050, creating collisions with previously registered AI test candidates.

The following inventory assigns canonical identifiers while preserving historical aliases.

**Recovery Gap:** The exact individual scenario descriptions, preconditions, test data, expected results, and identifier-to-scenario mappings could not be recovered.

| Canonical ID | Historical alias | Recovery Status |
|---|---|---|
| AIUC-TC-001 | AI-TC-001 | Original scenario unavailable |
| AIUC-TC-002 | AI-TC-002 | Original scenario unavailable |
| AIUC-TC-003 | AI-TC-003 | Original scenario unavailable |
| AIUC-TC-004 | AI-TC-004 | Original scenario unavailable |
| AIUC-TC-005 | AI-TC-005 | Original scenario unavailable |
| AIUC-TC-006 | AI-TC-006 | Original scenario unavailable |
| AIUC-TC-007 | AI-TC-007 | Original scenario unavailable |
| AIUC-TC-008 | AI-TC-008 | Original scenario unavailable |
| AIUC-TC-009 | AI-TC-009 | Original scenario unavailable |
| AIUC-TC-010 | AI-TC-010 | Original scenario unavailable |
| AIUC-TC-011 | AI-TC-011 | Original scenario unavailable |
| AIUC-TC-012 | AI-TC-012 | Original scenario unavailable |
| AIUC-TC-013 | AI-TC-013 | Original scenario unavailable |
| AIUC-TC-014 | AI-TC-014 | Original scenario unavailable |
| AIUC-TC-015 | AI-TC-015 | Original scenario unavailable |
| AIUC-TC-016 | AI-TC-016 | Original scenario unavailable |
| AIUC-TC-017 | AI-TC-017 | Original scenario unavailable |
| AIUC-TC-018 | AI-TC-018 | Original scenario unavailable |
| AIUC-TC-019 | AI-TC-019 | Original scenario unavailable |
| AIUC-TC-020 | AI-TC-020 | Original scenario unavailable |
| AIUC-TC-021 | AI-TC-021 | Original scenario unavailable |
| AIUC-TC-022 | AI-TC-022 | Original scenario unavailable |
| AIUC-TC-023 | AI-TC-023 | Original scenario unavailable |
| AIUC-TC-024 | AI-TC-024 | Original scenario unavailable |
| AIUC-TC-025 | AI-TC-025 | Original scenario unavailable |
| AIUC-TC-026 | AI-TC-026 | Original scenario unavailable |
| AIUC-TC-027 | AI-TC-027 | Original scenario unavailable |
| AIUC-TC-028 | AI-TC-028 | Original scenario unavailable |
| AIUC-TC-029 | AI-TC-029 | Original scenario unavailable |
| AIUC-TC-030 | AI-TC-030 | Original scenario unavailable |
| AIUC-TC-031 | AI-TC-031 | Original scenario unavailable |
| AIUC-TC-032 | AI-TC-032 | Original scenario unavailable |
| AIUC-TC-033 | AI-TC-033 | Original scenario unavailable |
| AIUC-TC-034 | AI-TC-034 | Original scenario unavailable |
| AIUC-TC-035 | AI-TC-035 | Original scenario unavailable |
| AIUC-TC-036 | AI-TC-036 | Original scenario unavailable |
| AIUC-TC-037 | AI-TC-037 | Original scenario unavailable |
| AIUC-TC-038 | AI-TC-038 | Original scenario unavailable |
| AIUC-TC-039 | AI-TC-039 | Original scenario unavailable |
| AIUC-TC-040 | AI-TC-040 | Original scenario unavailable |
| AIUC-TC-041 | AI-TC-041 | Original scenario unavailable |
| AIUC-TC-042 | AI-TC-042 | Original scenario unavailable |
| AIUC-TC-043 | AI-TC-043 | Original scenario unavailable |
| AIUC-TC-044 | AI-TC-044 | Original scenario unavailable |
| AIUC-TC-045 | AI-TC-045 | Original scenario unavailable |
| AIUC-TC-046 | AI-TC-046 | Original scenario unavailable |
| AIUC-TC-047 | AI-TC-047 | Original scenario unavailable |
| AIUC-TC-048 | AI-TC-048 | Original scenario unavailable |
| AIUC-TC-049 | AI-TC-049 | Original scenario unavailable |
| AIUC-TC-050 | AI-TC-050 | Original scenario unavailable |

### 15.1. Recovered Testing Domains

The available historical definitions support the following testing domains:

- Intent classification.
- Product grounding.
- Recommendation relevance.
- Budget compliance.
- Product description generation.
- Structured response validation.
- Prompt injection.
- Authorization.
- Privacy.
- Tool execution.
- Human approval.
- Cost controls.
- Timeout handling.
- Fallback behavior.
- Regression evaluation.

These domains are not assigned to individual historical test candidate identifiers because their original mappings could not be verified.

### 15.2. Identifier Collision

COR-003 is reconciled in this revision: AIUC-TC-001 through AIUC-TC-050 are canonical for SC-PD-009. Original aliases remain in the inventory. No missing scenario descriptions have been invented.

### 15.3. Test Candidate Baseline

| Indicator | Value |
|---|---:|
| Candidates before SC-PD-009 | 165 |
| Historical records added by SC-PD-009 | 50 |
| Cumulative historical candidate records | 215 |
| Individually recovered SC-PD-009 scenarios | 0 |
| Product test executions | 0 |

The 215 records must not be represented as 215 verified unique test cases.

The 100 planned AI evaluation dataset cases remain a separate inventory.

## 16. Architectural and Product Decisions

The following decision identifiers and subjects were recovered.

The descriptions are reconstructed summaries rather than verified original decision statements.

| ID | Recovered Decision Subject |
|---|---|
| DEC-096 | Establish three mandatory MVP AI use cases |
| DEC-097 | Use a configurable model provider abstraction |
| DEC-098 | Ground AI behavior through authorized information retrieval |
| DEC-099 | Introduce vector retrieval only when justified |
| DEC-100 | Use structured AI response contracts |
| DEC-101 | Validate AI-generated information through backend services |
| DEC-102 | Maintain prompts under version control |
| DEC-103 | Restrict AI tools through an explicit allowlist |
| DEC-104 | Prevent direct database access by the AI model |
| DEC-105 | Delegate budget calculations to deterministic services |
| DEC-106 | Treat retrieved information and external input as untrusted |
| DEC-107 | Isolate temporary conversational context |
| DEC-108 | Keep long-term personalization or memory capabilities optional and scope-controlled |
| DEC-109 | Limit tool calls to six under the historical proposed operational policy |
| DEC-110 | Use mock AI responses during development and automated testing |
| DEC-111 | Support AI regression evaluation |
| DEC-112 | Avoid relying exclusively on model-based evaluation |
| DEC-113 | Require explicit authorization for paid AI usage |
| DEC-114 | Apply privacy-conscious AI telemetry |
| DEC-115 | Preserve controlled fallback behavior |

### 16.1. Decision Preservation

The historical decision range DEC-096 through DEC-115 contains twenty records.

No additional decision identifiers are created.

The exact original decision wording, rationale, alternatives, approval details, and complete traceability mappings were not recovered.

## 17. AI Risk Register

The following historical risk identifiers and subjects were recovered.

| ID | Recovered Risk Subject |
|---|---|
| RSK-036 | Prompt injection |
| RSK-037 | Unauthorized or unsafe tool execution |
| RSK-038 | Prompt or internal instruction disclosure |
| RSK-039 | Conversational context and memory exposure |
| RSK-040 | Invalid or inconsistent AI responses |
| RSK-041 | AI behavior regression |
| RSK-042 | Uncontrolled AI costs |
| RSK-043 | Stale or inconsistent retrieved information |
| RSK-044 | Hardware and execution resource limitations |
| RSK-045 | AI bias |

### 17.1. Recovered Mitigation Principles

The available historical definitions establish mitigation concepts including:

- Input and output validation.
- Authorization and tool allowlists.
- Product grounding.
- Context isolation.
- Privacy controls.
- Automated regression evaluation.
- Cost and resource limits.
- Controlled fallback.
- Lightweight development infrastructure.
- Responsible AI evaluation.

These principles are not presented as verified original risk-specific mitigation assignments.

### 17.2. Risk Recovery Gaps

The following original risk attributes were not recovered:

- Exact probability ratings.
- Exact impact ratings.
- Individual risk scores.
- Risk owners.
- Complete mitigation assignments.
- Residual risk assessments.
- Original risk acceptance decisions.

Potential overlaps with previously registered project risks remain subject to COR-004.

## 18. Traceability

### 18.1. Recovered Scope and Requirement Mapping

| Scope | AI Use Case | Requirement Mapping |
|---|---|---|
| SCP-031 | AI-UC-001 | FR-085–FR-091 |
| SCP-032 | AI-UC-002 | FR-092–FR-094 |
| SCP-033 | AI-UC-003 | FR-095–FR-096 |
| SCP-034 | AI-UC-005 | FR-097 |
| SCP-035 | AI-UC-004 | FR-098 |
| SCP-036 | AI-UC-006 | FR-099 |
| SCP-037 | AI-UC-007 | FR-100 |
| SCP-038 | AI-UC-008 | Explicit mapping unavailable |
| SCP-039 | AI-UC-010 | Excluded from MVP |
| SCP-040 | Persistent Conversational Memory | Excluded from MVP |

AI-UC-009 remains an unscoped future candidate.

### 18.2. Traceability Limitations

The complete original mappings between AI use cases, business rules, non-functional requirements, guardrails, prompts, tools, decisions, risks, and individual test candidates could not be recovered.

Unverified business rule identifiers are intentionally not assigned.

This reconstruction does not resolve COR-005.

### 18.3. Historical Inventory Summary

| Artifact | Historical Count |
|---|---:|
| AI Use Cases | 10 |
| Mandatory MVP AI Use Cases | 3 |
| Prompt Definitions | 11 |
| Tool Definitions | 10 |
| Guardrails | 15 |
| Quality Metrics | 15 |
| Planned AI Evaluation Dataset Cases | 100 |
| SC-PD-009 Test Candidate Records | 50 |
| Decisions | 20 |
| Risks | 10 |

These quantities preserve the historical inventory. They do not establish complete recovery of every original artifact.

## 19. Known Baseline Inconsistencies

The following register reflects the controlled reconciliation; local application is pending.

| ID | Audit Item | Status |
|---|---|---|
| COR-001 | NFR priority count reconciliation | Corrected in revision; local application pending |
| COR-002 | Scope priority count reconciliation | Corrected in revision; local application pending |
| COR-003 | Duplicate AI test identifiers | Corrected in revision; local application pending |
| COR-004 | Overlapping requirements and risks | Deferred — story refinement |
| COR-005 | Incomplete backlog traceability | Priority alignment corrected; traceability deferred to story readiness |
| COR-006 | AI operational limits reconciliation | Policy reconciled; implementation verification pending |
| COR-007 | Product documentation versioning | Open — T03 |

### 19.1. AI-Specific Observations

The recovered AI baseline contains the following known discrepancies:

- AI-UC-009 has no identified approved scope mapping.
- AI-UC-010 is historically classified as Could, while SCP-039 is classified as Won't.
- Persistent conversational memory is excluded from the MVP under SCP-040.
- SC-PD-009 reused previously registered AI test candidate identifiers.
- Some AI operational limits require reconciliation.
- The original detailed business rule mappings could not be verified.
- Historical risk records may overlap.
- Historical scope priority totals require reconciliation.

### 19.2. Scope Authority

The historical AI inventory must not override approved Product Scope restrictions.

No inconsistency is silently corrected or treated as authorization for additional implementation.

Revision 1.0.1 records the authorized reconciliation; remaining traceability work is deferred to story readiness.

## 20. Approval and Revision History

### 20.1. Revision History

| Version | Date | Description | Status |
|---|---|---|---|
| 1.0.0 | 2026-12-14 | Original SC-PD-009 Product Discovery baseline | Historically approved; full text unavailable |
| 1.0.0-reconstructed.1 | 2026-12-15 | Controlled reconstruction for GIT-005 | Approved historically |
| 1.0.1 | 2026-12-16 | Controlled baseline reconciliation | Local application pending |

### 20.2. Recovery Limitations

The original document could not be recovered in full.

The primary outstanding recovery gaps include:

- Original detailed use case templates.
- Complete prompt definitions.
- Exact tool contracts.
- Detailed guardrail enforcement specifications.
- Metric calculation and evaluation rubrics.
- Individual AI evaluation dataset records.
- Individual SC-PD-009 test candidate scenarios.
- Exact decision statements and rationale.
- Original risk assessments.
- Complete business rule and requirement traceability.

The reconstructed revision must not be treated as evidence that these missing artifacts have been fully recovered.

### 20.3. Corrective Action Boundary

Historical corrective action boundary (GIT-005, completed; not an instruction for revision 1.0.1):

The authorized destination is:

`docs/architecture/ai-use-cases.md`

Before writing the document:

- The reconstructed content must be explicitly approved.
- The destination must be reconfirmed as a regular, empty file.
- The repository baseline must remain unchanged.

No other document may be modified or moved as part of this corrective action.

No commit or push is authorized.

### 20.4. Approval Record

| Approval Item | Status |
|---|---|
| Reconstruction authorization | Approved |
| Pre-correction validation | Passed — 6/6 |
| Reconstructed content approval | Approved historically |
| Destination reconfirmation before writing | Pending |
| Corrective action execution | Pending |
| Confirmation testing | Pending |
| Regression testing | Pending |
| GIT-005 closure | Resolved historically |

### 20.5. Final Statement

This document preserves the recoverable historical AI Use Cases baseline and explicitly identifies unavailable original content.

It introduces no new approved product scope, requirements, decisions, risks, or test candidate records.

The reconstructed document remains subject to formal review and subsequent authorized baseline reconciliation.

---

**End of Document**

**Smart Commerce — SC-PD-009 — AI Use Cases**

**Version: 1.0.1**

**Status: Reconciled revision — local application pending**


### Controlled reconciliation — 1.0.1

SC-S01-ACT-004-T02, 2026-12-16. Original baseline retained in revision 1.0.0 (AI recovery revision retained separately). No scope items, requirements, business rules, stories, decisions or risks added or removed. Local application and version control remain pending.

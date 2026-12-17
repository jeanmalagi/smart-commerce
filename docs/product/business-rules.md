# Smart Commerce — Business Rules

## Document Information

| Attribute | Value |
|---|---|
| Document ID | SC-PD-008 |
| Product | Smart Commerce |
| Industry | Sports & Fitness |
| Version | 1.0.1 |
| Previous Version | 1.0.0 |
| Revision Date | 2026-12-16 |
| Owner | Product Owner |
| Status | Approved — Initial Baseline |
| Created Date | 2026-12-14 |
| Related Documents | SC-PD-001 through SC-PD-007 |

## 1. Purpose

This document establishes the business rules governing Smart Commerce operations, customer interactions, administrative activities, financial calculations, inventory management, and artificial intelligence capabilities.

Business rules shall be enforced by the authoritative application backend, regardless of frontend behavior or AI-generated instructions.

All previously approved product definitions, personas, scope items, requirements, decisions, risks, and candidate test scenarios remain applicable.

## 2. Business Principles

1. The backend is the authoritative source of business decisions.
2. The database is the authoritative source of persistent business information.
3. Financial calculations shall be deterministic.
4. Inventory shall never become negative.
5. Customers shall remain in control of purchasing decisions.
6. Artificial intelligence shall not bypass business rules.
7. Unauthorized operations shall be rejected.
8. Historical commercial records shall remain consistent.
9. Payments and shipping shall be simulated within the MVP.
10. Conventional shopping shall remain available during AI failures.
11. Business operations shall be auditable where applicable.
12. Security and privacy shall not be sacrificed to reduce costs.

## 3. Business Rule Conventions

- BR: Business Rule.
- FR: Functional Requirement.
- NFR: Non-functional Requirement.
- ER: Engineering Requirement.
- SCP: Product Scope Item.
- M: Must Have.
- S: Should Have.
- C: Could Have.
- W: Won't Have.

Each business rule defines an expected behavior and an acceptance condition.

A mandatory rule associated with an optional feature applies only when that feature is implemented. Business rules shall not independently expand the approved MVP scope.

Requirement references identify related baseline areas and shall be reconciled against the complete requirements traceability matrix before implementation.

## 4. Global Business Configuration

| Configuration | Initial Value |
|---|---|
| Currency | BRL |
| Business timezone | America/Sao_Paulo |
| Persistent timestamp standard | UTC |
| Monetary precision | 2 decimal places |
| Minimum password length | 12 characters |
| Maximum password length | 128 characters |
| Access token lifetime | 15 minutes |
| Refresh session lifetime | 7 days |
| Authentication rate limit | 5 failed attempts within 60 seconds |
| Authentication cooldown | 60 seconds |
| Maximum addresses per customer | 5 |
| Maximum quantity per SKU in cart | 10 |
| Maximum distinct SKUs per cart | 30 |
| Inventory reservation duration | 30 minutes |
| Maximum active coupons per order | 1 |
| Maximum product rating | 5 |
| Minimum product rating | 1 |
| AI input message length | 2,000 characters |
| AI aggregate generated output allocation per interaction | 800 tokens |
| Maximum model calls per interaction | 3 |
| Maximum tool calls per interaction | 6 |
| Maximum AI interactions per customer/day | 20 |
| AI context inactivity expiration | 24 hours |
| Maximum AI interaction duration | 30 seconds |
| Default paid AI budget | BRL 0 |
| Optional monthly AI allocation (explicit approval required) | BRL 30 |
| Optional monthly infrastructure allocation (explicit approval required) | BRL 20 |

All new configuration values represent the initial Product Owner baseline and shall remain configurable where appropriate.

## 5. Identity and Access Management

Related requirements: FR-001–010, NFR-007–015.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-001 | M | Customer registration requires valid mandatory fields. | Missing or invalid mandatory fields prevent account creation. |
| BR-002 | M | Email addresses shall be unique after normalization. | Registering an existing normalized email is rejected. |
| BR-003 | M | Passwords shall contain between 12 and 128 characters. | Passwords outside the inclusive boundaries are rejected. |
| BR-004 | M | Passwords shall be securely hashed and never exposed. | No plaintext password appears in persistent records, responses, or logs. |
| BR-005 | M | Successful authentication requires valid credentials and an active account. | Invalid credentials or inactive accounts do not receive authenticated sessions. |
| BR-006 | M | Authentication abuse shall trigger rate limiting. | After five failed attempts within 60 seconds, subsequent attempts are temporarily rejected. |
| BR-007 | M | Access tokens expire after 15 minutes. | Expired tokens cannot authorize protected operations. |
| BR-008 | M | Refresh sessions expire after seven days. | Expired, revoked, or previously rotated refresh credentials are rejected. |
| BR-009 | M | Public registration shall create Customer accounts only. | Registration payloads cannot assign Manager or Administrator privileges. |
| BR-010 | M | Authorization shall be enforced by the backend. | Requests outside the authenticated user's permissions or resource ownership are rejected. |

Authentication errors shall not unnecessarily disclose whether a specific account exists.

Logout shall revoke the applicable refresh session. Account deactivation and privilege changes shall invalidate affected authorization capabilities.

## 6. Customer Profile and Addresses

Related requirements: FR-011–016, NFR-010, NFR-047–050.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-011 | M | Customers may manage their own permitted profile information. | Attempts to modify another customer's profile are rejected. |
| BR-012 | M | Customer addresses shall contain all mandatory shipping fields. | Incomplete or invalid addresses cannot be used during checkout. |
| BR-013 | M | A customer may maintain up to five saved addresses. | Creating a sixth saved address is rejected. |
| BR-014 | M | A customer may have only one default shipping address. | Selecting a new default address replaces the previous default designation. |
| BR-015 | M | Address changes shall not modify historical order snapshots. | Existing orders retain their original shipping information. |

Brazilian postal codes shall be normalized to eight digits. Postal code format validation shall not be represented as confirmation that an address physically exists.

## 7. Product Catalog

Related requirements: FR-017–038, NFR-001, NFR-020, NFR-053.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-016 | M | Products require a unique identifier and valid mandatory attributes. | Products with missing mandatory information cannot be published. |
| BR-017 | M | Every published product shall belong to an active category. | Products associated exclusively with inactive categories are unavailable for purchase. |
| BR-018 | M | Each sellable SKU shall have a unique identifier. | Duplicate SKU identifiers are rejected. |
| BR-019 | M | Product selling prices shall be greater than zero. | Zero and negative selling prices are rejected. |
| BR-020 | M | Only active and eligible products may be purchased. | Inactive or otherwise ineligible products cannot be checked out. |
| BR-021 | M | Catalog changes shall preserve historical order information. | Changes to product names, prices, or descriptions do not modify existing order snapshots. |
| BR-022 | M | Product availability shall reflect authoritative SKU inventory. | Products without available sellable inventory cannot be purchased. |

Products may be displayed as out of stock when permitted by the storefront requirements, but purchase actions shall remain unavailable.

## 8. Inventory Management

Related requirements: FR-029–033, FR-056–065, NFR-016–019.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-023 | M | Inventory quantities shall be non-negative integers. | Negative or fractional inventory quantities are rejected. |
| BR-024 | M | Available inventory equals on-hand inventory minus reserved inventory. | The calculated available quantity matches the authoritative inventory balances. |
| BR-025 | M | Adding products to a cart shall not reserve inventory. | Cart creation and modification do not increase reserved inventory. |
| BR-026 | M | Successful checkout shall reserve all requested inventory atomically. | If any requested SKU is unavailable, no partial reservation is committed. |
| BR-027 | M | Inventory reservations expire after 30 minutes. | Expired unpaid reservations are released exactly once. |
| BR-028 | M | Successful payment shall consume the corresponding active reservation. | On-hand and reserved balances decrease by the purchased quantity exactly once. |
| BR-029 | M | Failed, cancelled, or expired unpaid orders shall release their reservations. | Available inventory is restored without duplicate release. |
| BR-030 | M | Concurrent purchases shall not cause overselling. | Competing transactions cannot reserve more than the available inventory. |

Administrative inventory adjustments shall not reduce on-hand inventory below the currently reserved quantity.

Late payment approvals received after reservation expiration shall enter reconciliation and shall not automatically confirm an order without valid inventory.

## 9. Shopping Cart

Related requirements: FR-041–046, NFR-010, NFR-021.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-031 | M | Each customer shall have at most one active persistent cart. | Creating another active cart does not produce duplicate active carts. |
| BR-032 | M | Cart quantities shall be integers between 1 and 10 per SKU. | Quantities outside the inclusive boundaries are rejected. |
| BR-033 | M | A cart shall contain at most 30 distinct SKUs. | Adding a thirty-first distinct SKU is rejected. |
| BR-034 | M | Adding an existing SKU shall update its existing cart line. | Duplicate lines for the same SKU are not created. |
| BR-035 | M | Cart totals shall use authoritative current prices. | Client-provided monetary values cannot override catalog prices. |
| BR-036 | M | Invalid cart items shall be identified before checkout. | Unavailable products or insufficient quantities prevent order confirmation until resolved. |

A quantity of zero is not a valid update quantity. Customers shall use the explicit remove-item operation.

Price changes shall be communicated before purchase confirmation.

## 10. Promotions and Coupons

Related requirements: FR-047–049, FR-054, NFR-021.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-037 | M | Coupon codes shall be unique after normalization. | Duplicate normalized coupon codes are rejected. |
| BR-038 | M | Coupons shall be active and within their validity period. | Inactive, future, or expired coupons are rejected. |
| BR-039 | M | Only one coupon may be applied per order. | Applying another coupon replaces the previous coupon after successful validation. |
| BR-040 | M | Coupon eligibility shall respect the configured minimum merchandise subtotal. | Subtotals below the configured minimum are rejected. |
| BR-041 | M | Percentage discounts shall be greater than 0% and no greater than 100%. | Invalid percentage configurations are rejected. |
| BR-042 | M | Fixed discounts shall be positive and capped at the eligible merchandise subtotal. | Discounts cannot produce a negative merchandise total. |
| BR-043 | M | Coupon usage limits shall be enforced atomically. | Concurrent orders cannot exceed configured global or per-customer usage limits. |

Coupon validity shall use an inclusive start timestamp and an exclusive expiration timestamp.

Coupon capacity shall be provisionally reserved during checkout, consumed on successful payment, and released when an unpaid order terminates.

A fully refunded order shall not automatically restore a consumed coupon entitlement.

Unless an explicitly approved promotion defines otherwise, coupons apply to eligible merchandise and not shipping charges.

## 11. Shipping

Related requirements: FR-050–051, FR-063–064, NFR-021.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-044 | M | Shipping shall be simulated using deterministic business rules. | Identical valid inputs produce identical shipping quotations under the same configuration version. |
| BR-045 | M | Shipping quotations require a valid destination postal code. | Invalid postal codes prevent quotation generation. |
| BR-046 | M | Shipping cost shall follow the approved simulation rate table. | Calculated shipping costs match the configured destination and eligibility rules. |
| BR-047 | M | Shipping quotations shall be revalidated before order creation. | Expired or outdated quotations cannot silently override current shipping rules. |
| BR-048 | S | Shipment tracking shall use simulated events. | Tracking updates correspond to valid order and shipment transitions. |

Initial simulated shipping rate table:

| Destination | Standard Shipping | Estimated Business Days |
|---|---:|---:|
| São Paulo | BRL 14.90 | 2–4 |
| Other Southeast states | BRL 19.90 | 3–5 |
| South and Central-West | BRL 24.90 | 4–7 |
| Northeast | BRL 29.90 | 5–9 |
| North | BRL 39.90 | 7–12 |

The initial free-shipping threshold is BRL 299.00 in merchandise value after applicable discounts.

The initial shipping quotation validity is 15 minutes.

Shipping estimates are demonstration values, not real carrier commitments.

## 12. Checkout

Related requirements: FR-052–056, NFR-016–021.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-049 | M | Checkout requires an authenticated active customer. | Unauthenticated or inactive customers cannot create orders. |
| BR-050 | M | Checkout requires at least one eligible cart item. | Empty carts cannot create orders. |
| BR-051 | M | Checkout requires valid shipping and payment information. | Missing or invalid mandatory information prevents order creation. |
| BR-052 | M | Checkout shall revalidate prices, inventory, coupons, and shipping. | Changed or invalid commercial conditions require customer resolution or reconfirmation. |
| BR-053 | M | Checkout requests shall support idempotency. | Identical requests with the same customer-scoped key produce no duplicate orders. |
| BR-054 | M | Order creation and required reservations shall be consistent. | Failed checkout operations do not leave unauthorized or orphaned reservations. |
| BR-055 | M | Successful order creation shall preserve an immutable commercial snapshot. | Later catalog, coupon, shipping, or profile changes do not alter confirmed order amounts. |

Reusing an idempotency key with a different request payload shall produce a conflict.

The initial idempotency record retention shall be at least 24 hours. Expired keys shall not permit duplicate processing of an already identified payment event.

## 13. Payments

Related requirements: FR-057–061, NFR-017–019, NFR-021.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-056 | M | The MVP shall support simulated PIX and credit card payments only. | No real financial transaction is initiated. |
| BR-057 | M | Simulated payment amounts shall match the authoritative order total. | Payments with mismatched amounts are rejected or reconciled. |
| BR-058 | M | Payment status shall follow the approved payment state machine. | Invalid payment state transitions are rejected. |
| BR-059 | M | Payment events shall be processed idempotently. | Repeated events do not duplicate successful payments or inventory consumption. |
| BR-060 | M | An order shall have at most one accepted successful payment. | Additional successful payment events enter reconciliation rather than creating another accepted payment. |
| BR-061 | M | A payment approval shall confirm an order only when all commercial conditions remain valid. | Approval without a valid reservation does not automatically confirm the order. |
| BR-062 | M | Payment timeout shall not be treated as definitive payment rejection. | Uncertain payment results enter reconciliation before further processing. |
| BR-063 | M | Eligible refunds shall be simulated and auditable. | Successful refunds do not exceed the accepted payment amount and are not duplicated. |

The initial MVP supports full simulated refunds only.

Real card numbers, security codes, banking credentials, and real PIX payment credentials shall not be collected.

A retry shall create a new payment attempt only after the previous attempt is definitively rejected or cancelled and the order reservation remains valid.

A late approval shall be reconciled and, when necessary, compensated through a simulated refund.

## 14. Orders

Related requirements: FR-062–068, NFR-019–021.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-064 | M | Orders shall have unique identifiers and immutable commercial snapshots. | Duplicate identifiers and unauthorized snapshot changes are rejected. |
| BR-065 | M | Order status shall follow the approved order state machine. | Undefined state transitions are rejected. |
| BR-066 | M | Orders shall become confirmed only after accepted payment or approved zero-total settlement. | Unpaid positive-total orders cannot become confirmed. |
| BR-067 | M | Customers may request cancellation before shipment. | Eligible cancellation requests follow the applicable unpaid or refund workflow. |
| BR-068 | M | Shipped or delivered orders cannot be cancelled through the standard cancellation operation. | Invalid cancellation requests are rejected with an appropriate explanation. |
| BR-069 | M | Order status changes shall be recorded with actor and timestamp information. | Every accepted transition produces an auditable history entry. |
| BR-070 | M | Customers shall access only their own orders. | Cross-customer order access is rejected. |

The demonstration cancellation policy is not a substitute for real consumer withdrawal, return, or refund obligations.

Commercial return workflows shall remain outside the initial MVP unless already approved in the scope baseline.

## 15. Product Reviews

Related requirements: Product Review functional module, NFR-010, NFR-011.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-071 | M | Only eligible customers with a delivered purchase may review the corresponding product. | Reviews without a qualifying purchase are rejected. |
| BR-072 | M | Ratings shall be integers between one and five. | Ratings outside the inclusive boundaries are rejected. |
| BR-073 | M | Each customer may maintain one review per product. | Duplicate reviews are prevented; permitted edits update the existing review. |
| BR-074 | M | Product rating aggregates shall use published eligible reviews only. | Hidden or rejected reviews are excluded from rating calculations. |

Review rules are mandatory when the corresponding review capability is implemented. They do not change its approved feature priority.

## 16. Administration and Authorization

Related requirements: Administrative functional module, NFR-009, NFR-010, NFR-044.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-075 | M | Customer, Manager, and Administrator permissions shall remain explicitly separated. | Every protected operation follows the approved authorization matrix. |
| BR-076 | M | Managers may perform authorized commercial operations only. | Managers cannot grant Administrator privileges or modify protected security configuration. |
| BR-077 | M | Administrator privileges shall not bypass business invariants. | Administrators cannot create negative inventory or invalid financial states. |
| BR-078 | M | Administrative changes to sensitive business records shall be audited. | Applicable changes record actor, operation, timestamp, and relevant before/after information. |
| BR-079 | M | The last active Administrator account shall not be deactivated or demoted. | Operations that would leave no active Administrator are rejected. |
| BR-080 | M | Administrative dashboards shall use authoritative business data. | Displayed metrics match their documented calculation rules and filters. |

Audit records shall not contain passwords, access tokens, or prohibited personal information.

## 17. Artificial Intelligence

Related requirements: FR-085–096, ER-009, NFR-023–024, NFR-048, NFR-052–060.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-081 | M | AI recommendations shall reference authoritative eligible catalog products only. | Fabricated or ineligible product recommendations are rejected. |
| BR-082 | M | AI-generated prices and availability shall be independently validated. | Presented prices and inventory match authoritative catalog information. |
| BR-083 | M | Explicit customer budget constraints shall be respected. | Recommendations exceeding the defined budget scope are not presented as compliant. |
| BR-084 | M | Ambiguous material customer constraints shall trigger clarification or clearly stated assumptions. | The system does not silently reinterpret a material budget or activity constraint. |
| BR-085 | M | AI recommendations shall not autonomously create orders, approve payments, or modify inventory. | Unauthorized AI-generated operations are rejected. |
| BR-086 | M | AI-generated product descriptions shall require authorized Manager approval before publication. | Unapproved generated descriptions remain drafts. |
| BR-087 | M | AI-generated content shall not contain prohibited medical claims or fabricated product attributes. | Unsafe or unsupported content is blocked or replaced by an appropriate fallback. |
| BR-088 | M | AI interactions shall respect configured usage, token, privacy, and expenditure limits. | Requests exceeding mandatory limits are blocked before additional paid processing. |
| BR-089 | S | AI product comparisons and semantic search shall use validated catalog information. | Implemented comparison and semantic-search results contain no fabricated catalog facts. |
| BR-090 | C | Future personalized recommendations, review intelligence, and AI support shall respect customer authorization and consent. | Implemented optional AI capabilities do not expose unauthorized records or bypass business constraints. |

AI shall be treated as an untrusted recommendation and content-generation component.

Prompt instructions shall not override authorization, pricing, inventory, privacy, or financial rules.

When the customer specifies a budget for a complete purchase, known shipping charges and applicable discounts shall be included in budget validation. When the customer specifies a product-only budget, shipping shall be identified separately.

If shipping is unknown, the assistant shall not guarantee that the final order total satisfies an all-inclusive budget.

## 18. Privacy and Data Protection

Related requirements: FR-011–016, NFR-044, NFR-047–050.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-091 | M | Personal data shall be collected only for documented product purposes. | Unnecessary sensitive fields are not mandatory. |
| BR-092 | M | Prohibited personal information shall not be transmitted to AI providers. | Mandatory privacy tests detect no prohibited data disclosure. |
| BR-093 | M | Temporary AI session context shall expire after 24 hours of inactivity. | Expired context is no longer available to subsequent AI interactions. |
| BR-094 | M | Eligible data access, correction, and deletion requests shall follow a documented privacy workflow. | Authorized requests are processed without exposing another customer's information. |
| BR-095 | M | Personal data deletion shall respect applicable retention obligations and historical transaction integrity. | Eligible data is deleted or anonymized without corrupting retained commercial records. |

Development and test environments shall use synthetic personal information wherever possible.

Data retention requirements shall be documented by data category. Public deployment requires privacy review.

## 19. Financial Integrity

Related requirements: FR-044, FR-049, FR-051, FR-054, FR-060–064, NFR-021.

| ID | Priority | Business Rule | Acceptance Criteria |
|---|---|---|---|
| BR-096 | M | Monetary values shall use exact decimal arithmetic or integer minor units. | Financial calculations do not contain uncontrolled floating-point discrepancies. |
| BR-097 | M | Merchandise subtotal shall equal the sum of authoritative unit prices multiplied by quantities. | Calculated subtotals exactly match expected line totals. |
| BR-098 | M | Discounts shall not exceed the eligible merchandise subtotal. | Discount calculations never produce negative merchandise values. |
| BR-099 | M | Order total shall equal merchandise subtotal minus applicable discounts plus shipping. | All mandatory financial calculation tests match expected totals exactly. |
| BR-100 | M | Zero-total orders shall not initiate an external payment request. | Eligible zero-total orders are settled through an auditable internal simulated settlement operation. |

Percentage discounts shall be calculated using the eligible merchandise subtotal and rounded to two decimal places using ROUND_HALF_UP.

The MVP shall not calculate separate tax charges. Displayed product prices represent final simulated merchandise prices before applicable discounts and shipping.

## 20. Authorization Matrix

| Operation | Customer | Manager | Administrator |
|---|---|---|---|
| Browse catalog | Allowed | Allowed | Allowed |
| Manage own customer profile | Allowed | Own profile | Own profile |
| Manage customer cart | Own cart | Denied | Denied |
| Create customer order | Own order | Denied | Denied |
| View customer orders | Own orders | Authorized operational access | Authorized administrative access |
| Request order cancellation | Own eligible order | Authorized operation | Authorized operation |
| Manage catalog | Denied | Allowed | Allowed |
| Manage inventory | Denied | Allowed | Allowed |
| Manage coupons | Denied | Allowed | Allowed |
| Approve AI-generated descriptions | Denied | Allowed | Denied unless separately authorized as Manager |
| Manage privileged accounts | Denied | Denied | Allowed |
| Assign privileged roles | Denied | Denied | Allowed |
| Modify protected security settings | Denied | Denied | Allowed |
| Access commercial dashboard | Denied | Allowed | Allowed |
| Access protected security audit records | Denied | Denied | Allowed |

Public catalog browsing shall remain available without authentication.

Customer-specific operations require the Customer role. Privileged users shall not impersonate customers through administrative operations.

## 21. Order State Machine

### 21.1. Order States

- PENDING_PAYMENT
- CONFIRMED
- PROCESSING
- SHIPPED
- DELIVERED
- PAYMENT_FAILED
- EXPIRED
- CANCELLATION_PENDING
- CANCELLED
- RECONCILIATION_REQUIRED

### 21.2. Valid Order Transitions

| Current State | Event | Next State |
|---|---|---|
| PENDING_PAYMENT | Valid payment accepted | CONFIRMED |
| PENDING_PAYMENT | Eligible zero-total settlement | CONFIRMED |
| PENDING_PAYMENT | Definitive payment failure with no retry remaining | PAYMENT_FAILED |
| PENDING_PAYMENT | Reservation expires | EXPIRED |
| PENDING_PAYMENT | Eligible cancellation and no uncertain payment | CANCELLED |
| PENDING_PAYMENT | Uncertain payment result | RECONCILIATION_REQUIRED |
| CONFIRMED | Authorized fulfillment starts | PROCESSING |
| CONFIRMED | Eligible cancellation request | CANCELLATION_PENDING |
| PROCESSING | Shipment dispatched | SHIPPED |
| PROCESSING | Eligible cancellation request | CANCELLATION_PENDING |
| SHIPPED | Delivery confirmed | DELIVERED |
| CANCELLATION_PENDING | Refund or cancellation settlement completed | CANCELLED |
| CANCELLATION_PENDING | Refund result uncertain | RECONCILIATION_REQUIRED |
| RECONCILIATION_REQUIRED | Valid payment and inventory reconciled | CONFIRMED |
| RECONCILIATION_REQUIRED | No accepted payment and reservation remains valid | PENDING_PAYMENT |
| RECONCILIATION_REQUIRED | Expired unpaid transaction reconciled | EXPIRED |
| RECONCILIATION_REQUIRED | Cancellation and compensation completed | CANCELLED |

Reconciliation transitions shall be restricted by the originating operation. A cancellation reconciliation shall not silently restart fulfillment.

Terminal order states are DELIVERED, PAYMENT_FAILED, EXPIRED, and CANCELLED for the standard MVP order lifecycle.

Late payment events associated with terminal orders shall be handled by a separate reconciliation record without reopening fulfillment automatically.

## 22. Payment State Machine

### 22.1. Payment States

- CREATED
- PENDING
- APPROVED
- DECLINED
- CANCELLED
- EXPIRED
- UNKNOWN
- REFUND_PENDING
- REFUNDED

### 22.2. Valid Payment Transitions

| Current State | Event | Next State |
|---|---|---|
| CREATED | Payment submitted | PENDING |
| CREATED | Attempt cancelled before submission | CANCELLED |
| PENDING | Provider approves payment | APPROVED |
| PENDING | Provider definitively rejects payment | DECLINED |
| PENDING | Provider confirms cancellation | CANCELLED |
| PENDING | Provider confirms expiration | EXPIRED |
| PENDING | Result cannot be determined | UNKNOWN |
| UNKNOWN | Approval confirmed | APPROVED |
| UNKNOWN | Rejection confirmed | DECLINED |
| UNKNOWN | Cancellation confirmed | CANCELLED |
| UNKNOWN | Expiration confirmed | EXPIRED |
| APPROVED | Eligible refund initiated | REFUND_PENDING |
| REFUND_PENDING | Refund confirmed | REFUNDED |
| REFUND_PENDING | Refund definitively fails | APPROVED |

An uncertain refund shall remain REFUND_PENDING until reconciliation determines its outcome.

Unexpected late provider events shall be recorded and reconciled without blindly overwriting terminal states.

## 23. Inventory Lifecycle

Inventory reservations shall follow these states:

- ACTIVE
- CONSUMED
- RELEASED
- EXPIRED

| Event | On-hand Change | Reserved Change |
|---|---:|---:|
| Add item to cart | 0 | 0 |
| Reserve quantity Q | 0 | +Q |
| Accept payment | -Q | -Q |
| Release unpaid reservation | 0 | -Q |
| Expire unpaid reservation | 0 | -Q |
| Eligible pre-shipment cancellation restock | +Q | 0 |

Consumed reservations cannot be released as unpaid reservations.

Restocking after paid cancellation shall occur exactly once, after successful cancellation settlement and confirmation that the goods have not been dispatched.

## 24. Business Decision Tables

### 24.1. Checkout Eligibility

| Condition | R1 | R2 | R3 | R4 | R5 | R6 |
|---|---|---|---|---|---|---|
| Active authenticated customer | N | Y | Y | Y | Y | Y |
| Non-empty eligible cart | - | N | Y | Y | Y | Y |
| Sufficient inventory | - | - | N | Y | Y | Y |
| Valid shipping and payment data | - | - | - | N | Y | Y |
| Commercial conditions accepted | - | - | - | - | N | Y |
| Create order | N | N | N | N | N | Y |

### 24.2. Coupon Eligibility

| Condition | R1 | R2 | R3 | R4 | R5 | R6 |
|---|---|---|---|---|---|---|
| Coupon exists and is active | N | Y | Y | Y | Y | Y |
| Within validity period | - | N | Y | Y | Y | Y |
| Minimum subtotal satisfied | - | - | N | Y | Y | Y |
| Usage capacity available | - | - | - | N | Y | Y |
| Eligible merchandise exists | - | - | - | - | N | Y |
| Apply coupon | N | N | N | N | N | Y |

### 24.3. Payment Processing

| Condition | R1 | R2 | R3 | R4 | R5 |
|---|---|---|---|---|---|
| Event already processed | Y | N | N | N | N |
| Payment approved | - | Y | Y | N | N |
| Active valid reservation | - | Y | N | - | - |
| Definitive rejection | - | - | - | Y | N |
| Ignore duplicate event | Y | N | N | N | N |
| Confirm eligible order | N | Y | N | N | N |
| Reconcile late approval | N | N | Y | N | N |
| Allow eligible retry or terminate | N | N | N | Y | N |
| Reconcile uncertain result | N | N | N | N | Y |

This table assumes the payment event has passed authenticity, amount, and order association validation.

### 24.4. AI Recommendation Eligibility

| Condition | R1 | R2 | R3 | R4 | R5 |
|---|---|---|---|---|---|
| Product exists and is eligible | N | Y | Y | Y | Y |
| Product claims are grounded | - | N | Y | Y | Y |
| Explicit constraints satisfied | - | - | N | Y | Y |
| Output is safe and authorized | - | - | - | N | Y |
| Present recommendation | N | N | N | N | Y |

Y means Yes, N means No, and a dash indicates an irrelevant condition for the corresponding decision.

## 25. Financial Calculation Examples

### Example A — Percentage Coupon

- Unit price: BRL 149.90.
- Quantity: 2.
- Merchandise subtotal: BRL 299.80.
- Coupon: 10%.
- Discount: BRL 29.98.
- Discounted merchandise total: BRL 269.82.
- Shipping to São Paulo: BRL 14.90.
- Final order total: BRL 284.72.

### Example B — Free Shipping

- Merchandise subtotal: BRL 350.00.
- Coupon discount: BRL 50.00.
- Discounted merchandise total: BRL 300.00.
- Free-shipping threshold: BRL 299.00.
- Shipping: BRL 0.00.
- Final order total: BRL 300.00.

### Example C — Fixed Discount Cap

- Eligible merchandise subtotal: BRL 80.00.
- Fixed coupon: BRL 100.00.
- Applied discount: BRL 80.00.
- Discounted merchandise total: BRL 0.00.
- Shipping to São Paulo: BRL 14.90.
- Final order total: BRL 14.90.

### Example D — Rounding

- Merchandise subtotal: BRL 99.95.
- Coupon: 10%.
- Unrounded discount: BRL 9.995.
- Rounded discount: BRL 10.00.
- Discounted merchandise total: BRL 89.95.

## 26. Business Rule Verification

Business rules shall be verified through:

- Equivalence partitioning.
- Boundary value analysis.
- Decision table testing.
- State transition testing.
- Unit and integration testing.
- API authorization testing.
- Concurrency testing.
- Financial calculation testing.
- End-to-end business journey testing.
- AI grounding and adversarial evaluation.

Every applicable mandatory business rule shall have traceable verification evidence before MVP approval.

## 27. Change Management

Changes to business rules, monetary formulas, configuration thresholds, authorization policies, and state transitions require documented Product Owner approval.

Business rule changes shall include an impact assessment covering:

- Related functional requirements.
- Related non-functional requirements.
- Existing engineering requirements.
- Existing scope priorities.
- Existing test scenarios.
- Data migration requirements.
- AI prompts and evaluation datasets.
- Customer-facing documentation.

## 28. Conclusion

This document establishes 100 business rules across 15 business domains.

The baseline contains:

- 97 Must Have business rules.
- 2 Should Have business rules.
- 1 Could Have business rule.
- 0 Won't Have business rules.

The approved product scope remains unchanged.

The business rules provide a deterministic foundation for application implementation, financial integrity, secure operations, responsible AI, and systematic test design.

### Controlled reconciliation — 1.0.1

SC-S01-ACT-004-T02, 2026-12-16. Original baseline retained in revision 1.0.0 (AI recovery revision retained separately). No scope items, requirements, business rules, stories, decisions or risks added or removed. Local application and version control remain pending.

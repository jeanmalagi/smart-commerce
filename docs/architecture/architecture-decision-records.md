# Smart Commerce — Architecture Decision Records

- **Document version:** 1.0.0
- **Product baseline:** 1.0.1
- **Date:** 2026-12-17
- **Reference:** SC-S01-ACT-005-T01 / T02, EP-001, US-001, TT-004
- **Decision status:** ACCEPTED

## Purpose and scope

This document consolidates the eight architecture decisions and two application structures accepted during T01. It describes the target architecture, not implemented or tested functionality. Smart Commerce is a Brazilian B2C sports and fitness storefront with a single retailer, BRL pricing, Brazilian Portuguese UI, English code and documentation, and simulated payments and shipping. The product baseline remains authoritative for requirements, priorities and business rules.

## ADR-001 — Modular Monolith Architecture

**Status:** ACCEPTED

**Context:** A single engineer with limited weekly capacity and hardware must deliver an incremental, maintainable commerce application.

**Decision:** Use a Git monorepo with a separate frontend and a single modular backend organized by business domain. Keep identity, catalog, inventory, cart, checkout, orders, payments, shipping, administration and AI responsibilities distinct. Create modules only when needed.

**Rationale:** A modular monolith reduces deployment and operational complexity while supporting clear boundaries and testability.

**Consequences:** Modules share a backend deployment and relational persistence. Cross-module dependencies must remain explicit. Microservices, Kubernetes and distributed infrastructure are outside the initial scope.

## ADR-002 — Backend Technology Stack

**Status:** ACCEPTED

**Context:** The backend must expose reliable APIs, enforce business rules and support AI integration.

**Decision:** Use Python 3.12 (local runtime 3.12.3), FastAPI, Pydantic, SQLAlchemy and Alembic. Use the existing isolated `backend/.venv` and a `pyproject.toml` for project configuration. Select compatible dependency versions during implementation.

**Rationale:** This stack supports typed validation, API development, relational persistence and automated testing.

**Consequences:** Business logic and authorization belong on the server. Keep configuration separate from domain logic. Do not install dependencies globally or assume that planned libraries are already installed.

## ADR-003 — Frontend Technology Stack

**Status:** ACCEPTED

**Context:** The storefront and administration interface require responsive, maintainable UI components.

**Decision:** Use Next.js with App Router, React, TypeScript, Tailwind CSS and shadcn/ui. Preserve Node.js 22.23.5 through the existing `.nvmrc`. Organize code by feature and use REST/JSON to communicate with the backend.

**Rationale:** The stack supports reusable components, static typing and responsive web development.

**Consequences:** The frontend must not become the authority for prices, stock, authorization or financial calculations. Dependency compatibility and scaffolding will be validated during frontend implementation. Existing empty directories must be considered when initializing Next.js.

## ADR-004 — Relational Database and Persistence

**Status:** ACCEPTED

**Context:** Commerce workflows require consistent inventory, order and payment state.

**Decision:** Use PostgreSQL 16 Alpine, subject to compatibility validation, with SQLAlchemy and versioned Alembic migrations. Use database constraints and transactions for critical operations. Reserve stock during checkout rather than cart operations; preserve idempotency, order snapshots and payment reconciliation rules defined in the product baseline.

**Rationale:** Relational persistence supports consistency and transactional business operations.

**Consequences:** Schema changes require migrations and appropriate tests. Payment and shipping remain simulated. Database configuration and actual concurrency behavior require later implementation and validation.

## ADR-005 — Lightweight Development Infrastructure

**Status:** ACCEPTED

**Context:** The assessed workstation has an Intel Core i3-8130U (2 cores, 4 threads), 3.7 GiB RAM, Intel UHD 620 integrated graphics and approximately 193 GiB available storage at the last disk assessment. Historical memory samples show substantial swap use.

**Decision:** Run backend and frontend natively on Ubuntu 24.04 LTS. Run PostgreSQL through Docker Compose V2 on demand, using project-isolated containers, networks and volumes. Reuse a compatible image if appropriate without modifying existing projects. Avoid running unnecessary services concurrently. Use GitHub Actions within available free quotas.

**Rationale:** This approach reduces local resource pressure and avoids unnecessary infrastructure costs.

**Consequences:** Local performance and compatibility must be measured during implementation. No heavy local LLM, additional infrastructure service or paid resource is required for initial development. Paid usage requires explicit approval. Weekly capacity remains five hours, allocated 80% implementation, 10% learning and 10% documentation and evaluation.

## ADR-006 — API, Authentication and Authorization

**Status:** ACCEPTED

**Context:** Customer, manager and administrator workflows require clear API contracts and access boundaries.

**Decision:** Use REST/JSON APIs, JWT authentication and role-based access control (RBAC). Enforce resource ownership, least privilege and authorization on the backend. Preserve public catalog access and authenticated workflows as specified in the product baseline. Use environment-based configuration and keep real secrets outside version control.

**Rationale:** Server-side enforcement prevents reliance on client-side visibility or AI output as authorization mechanisms.

**Consequences:** Authentication, token lifecycle, access control, validation and error handling require implementation and testing. The exact token storage and refresh strategy remains subject to implementation design. AI cannot bypass authorization or execute purchases autonomously.

## ADR-007 — AI Provider Abstraction

**Status:** ACCEPTED

**Context:** AI features must be testable, grounded in authoritative commerce data and affordable on constrained hardware.

**Decision:** Use a configurable provider adapter, beginning with a deterministic mock provider. Integrate a real provider later when compatibility, availability and cost are acceptable. Preserve the three mandatory AI use cases: shopping assistant, budget-based recommendations and product description generation with human approval. Use structured responses, allowlisted tools, server-side validation and conventional shopping fallback. Treat retrieved content as untrusted. Do not grant AI direct database, shell or unrestricted network access.

**Rationale:** Provider abstraction and mocks support repeatable tests, controlled costs and reduced vendor coupling.

**Consequences:** Mock results do not establish real-model quality. Real-model evaluation remains mandatory before MVP release. The backend is authoritative for prices, stock, totals and permissions. Persistent conversational memory and autonomous purchases are outside the initial scope.

### Approved operational policy

| Control | Limit |
|---|---|
| Input | 2,000 characters |
| Generated output | 800 tokens aggregate per complete interaction |
| Model calls | 3 per interaction |
| Tool calls | 6 per interaction |
| Daily interactions | 20 per customer |
| Interaction deadline | 30 seconds |
| Temporary context inactivity TTL | 24 hours |
| Paid usage | Disabled by default |
| Default monthly AI budget | BRL 0 |

Optional experimental spending requires explicit approval: up to BRL 30/month for AI and BRL 20/month for infrastructure, with a combined ceiling of BRL 50/month. These are documentary policies, not implemented controls.

## ADR-008 — Quality Engineering and Test Architecture

**Status:** ACCEPTED

**Context:** Quality must be built into the product without overloading the workstation or confusing engineering checks with product tests.

**Decision:** Use Pytest and HTTPX for backend tests; Vitest and React Testing Library for frontend tests; Playwright with TypeScript for primary E2E automation; and automated AI prompt evaluation. Start with sequential backend tests and one Chromium headless Playwright worker. Use GitHub Actions for automated quality checks and reporting. Preserve mandatory security, accessibility, AI resilience and evaluation requirements. Additional tools and suites retain their approved product priorities.

**Rationale:** Layered tests provide early feedback, reproducibility and regression coverage while allowing expensive checks to be scheduled appropriately.

**Consequences:** Test frameworks, pipelines and release gates require implementation. Mock-based AI tests do not replace real-model release evidence. Existing 215 product test candidate records and 100 planned AI evaluation cases are not executed tests.

## STRUCT-BE — Backend Organization

**Status:** ACCEPTED

```text
backend/
├── app/
│   ├── core/
│   ├── api/
│   ├── modules/
│   │   ├── identity/
│   │   ├── catalog/
│   │   ├── inventory/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── orders/
│   │   ├── payments/
│   │   ├── shipping/
│   │   ├── administration/
│   │   └── ai/
│   ├── db/
│   └── main.py
├── tests/
├── migrations/
├── .venv/
├── pyproject.toml
└── .env.example
```

`core` contains shared configuration and infrastructure utilities; `api` composes routes; `modules` contains domain responsibilities; `db` configures persistence; `tests` contains backend unit and integration tests; `migrations` contains versioned schema changes. The virtual environment is local and excluded from version control.

## STRUCT-FE — Frontend Organization

**Status:** ACCEPTED

```text
frontend/
├── src/
│   ├── app/
│   ├── components/
│   │   └── ui/
│   ├── features/
│   │   ├── identity/
│   │   ├── catalog/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── orders/
│   │   ├── administration/
│   │   └── ai/
│   ├── hooks/
│   ├── lib/
│   └── types/
├── public/
├── tests/
├── package.json
└── .env.example
```

`app` contains App Router routes and layouts; `components/ui` contains reusable UI primitives; `features` groups functionality; `hooks`, `lib` and `types` hold shared client utilities and types. Root-level `tests/e2e`, `tests/performance` and `tests/ai-evaluation` remain reserved for cross-application suites.

Both trees are target structures. Create files and modules incrementally; empty directories do not require Git placeholders. No directory creation or application scaffolding is required by this document.

## Baseline preservation and follow-ups

- Product baseline 1.0.1 and the 130 historical product decisions remain unchanged. ADR identifiers are independent.
- COR-004 remains deferred to story refinement; COR-005 remains partially resolved; COR-006 is a resolved documentary policy, not a verified runtime implementation. COR-001, COR-002, COR-003 and COR-007 remain resolved.
- ENV-005 remains open and non-blocking. DVC-EXC-001 remains restricted to the previously accepted Markdown hard line breaks in `docs/product/product-vision.md`.
- Preserve the initial commit and approved documentation commit, existing reports and all historical metrics. No new commit, push, dependency installation or product test execution is implied by acceptance of this document.

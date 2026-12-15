# Smart Commerce

**Train smarter. Shop smarter.**

An AI-powered e-commerce platform designed for athletes, fitness enthusiasts, and individuals pursuing an active lifestyle.

Smart Commerce combines a modern full-stack shopping experience, artificial intelligence, and quality engineering to help customers discover products tailored to their goals, preferences, and budgets.

![Status](https://img.shields.io/badge/status-in%20development-orange)
![Python](https://img.shields.io/badge/Python-3.12-blue)
![Node.js](https://img.shields.io/badge/Node.js-22-green)
![Architecture](https://img.shields.io/badge/architecture-modular%20monolith-blue)
![Quality](https://img.shields.io/badge/engineering-quality%20first-green)

## Table of Contents

- [Project Overview](#project-overview)
- [Product Vision](#product-vision)
- [Target Audience](#target-audience)
- [Project Status](#project-status)
- [Planned Features](#planned-features)
- [Artificial Intelligence](#artificial-intelligence)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Quality Engineering](#quality-engineering)
- [Security and Responsible AI](#security-and-responsible-ai)
- [Development Standards](#development-standards)
- [Product Roadmap](#product-roadmap)
- [Project Purpose](#project-purpose)
- [License](#license)

## Project Overview

Smart Commerce is a full-stack e-commerce project focused on the sports and fitness industry.

The platform is designed to provide a conventional online shopping experience enhanced by intelligent product discovery, personalized assistance, and budget-aware recommendations.

The initial product targets the Brazilian B2C market, using Brazilian Portuguese as the primary application language and BRL as the default currency.

The MVP will operate with fictional products, simulated payments, and simulated shipping. It is not intended to process real commercial transactions.

## Product Vision

To become an intelligent e-commerce platform that empowers athletes, fitness enthusiasts, and individuals pursuing an active lifestyle to discover and purchase sports and fitness products tailored to their needs, goals, preferences, and budgets.

Smart Commerce combines a reliable online shopping experience with artificial intelligence to deliver personalized recommendations, intelligent product discovery, informed purchasing decisions, and efficient customer support.

### Product Pillars

- AI First
- Customer Experience
- Quality First
- Scalability
- Mobile First
- Responsible AI

## Target Audience

The platform is designed for:

- CrossFit enthusiasts.
- Hyrox and hybrid athletes.
- Runners.
- Strength training practitioners.
- Fitness beginners.
- Active lifestyle consumers.
- Store managers.
- System administrators.

## Project Status

**Current phase: Engineering Foundation — Sprint 1**

Smart Commerce is under active development.

### Implemented and Validated

- Product discovery baseline.
- Local development workspace structure.
- Isolated Python virtual environment.
- Node.js version management.
- Shared VS Code configuration.
- Python and Node.js environment smoke tests.
- Local Git repository initialization.
- Root Git ignore configuration.
- Repository ignore regression validation.

### In Progress

- Repository documentation and development standards.

### Not Implemented Yet

- Backend application.
- Frontend application.
- Application database integration.
- Authentication and authorization.
- Product catalog and inventory.
- Shopping cart and checkout.
- Payment and shipping simulators.
- AI shopping assistant.
- AI recommendation services.
- Automated product test suites.
- CI/CD pipelines.

Technology badges represent selected technologies, not completed integrations.

## Planned Features

### Customer Experience

- Customer registration and authentication.
- Customer profile and address management.
- Product catalog and product details.
- Conventional product search.
- Filtering, sorting, and pagination.
- Shopping cart management.
- Simulated shipping calculation.
- Checkout and simulated payments.
- Order history and tracking.
- Eligible order cancellation.

### Store Management

- Category management.
- Product and SKU management.
- Inventory management.
- Basic administrative dashboard.
- Order management.
- Administrative user management.
- Audit logging.

### Product Categories

The MVP will include 50 fictional products distributed across five categories:

| Category | Planned Products |
|---|---:|
| Footwear | 12 |
| Sportswear | 12 |
| Training Accessories | 10 |
| Fitness Equipment | 8 |
| Hydration and Essentials | 8 |
| Total | 50 |

## Artificial Intelligence

Artificial intelligence is a strategic component of Smart Commerce.

### MVP AI Capabilities

| Capability | Description | Status |
|---|---|---|
| AI Shopping Assistant | Assists customers with product discovery and selection | Planned |
| Budget-Based Recommendations | Recommends products within customer-defined financial constraints | Planned |
| Product Description Generator | Generates product description drafts for human review | Planned |

### Future AI Capabilities

- Semantic product search.
- Intelligent product comparison.
- Historical personalization.
- Review intelligence.
- AI customer support.

Future capabilities are subject to product prioritization and technical validation.

### AI Design Principles

- Product information must be grounded in authoritative application data.
- Prices, availability, and financial calculations must be validated by the backend.
- AI must not invent products or product attributes.
- AI must respect explicit customer constraints.
- AI-generated product descriptions require human approval.
- AI must not execute autonomous purchases.
- Conventional shopping must remain available when AI services are unavailable.

## Technology Stack

The following technologies have been selected for the proposed architecture. Application-level integration is pending.

### Frontend

| Technology | Purpose |
|---|---|
| Next.js | Full-stack React framework |
| React | User interface development |
| TypeScript | Typed JavaScript development |
| Tailwind CSS | Responsive styling |
| shadcn/ui | Proposed reusable UI components |

### Backend

| Technology | Purpose |
|---|---|
| Python 3.12 | Backend and AI engineering |
| FastAPI | REST API development |
| Pydantic | Data validation |
| SQLAlchemy | Database access |
| Alembic | Database migrations |
| PostgreSQL 16 | Relational database |

### Artificial Intelligence

| Technology or Approach | Purpose |
|---|---|
| Provider abstraction | Configurable LLM integration |
| Structured outputs | Response validation |
| Tool calling | Controlled access to application capabilities |
| Mock AI provider | Deterministic development and testing |
| Prompt evaluation | AI behavior and quality assessment |

External LLM providers will be selected according to availability, cost, hardware constraints, and quality requirements.

### Infrastructure

| Technology | Purpose |
|---|---|
| Docker | Containerized infrastructure |
| Docker Compose V2 | Local service orchestration |
| Git | Version control |
| GitHub | Planned remote repository |
| GitHub Actions | Planned CI/CD automation |

## Architecture

Smart Commerce adopts a modular monolith approach to reduce initial operational complexity while preserving clear business boundaries.

The following diagram represents the target architecture, not currently running services.

```mermaid
flowchart TD
    Customer[Customer]
    Admin[Manager or Administrator]
    Frontend[Next.js Frontend]
    API[FastAPI Backend]
    Commerce[Commerce Modules]
    AI[AI Services]
    Provider[Configurable LLM Provider]
    DB[(PostgreSQL)]
    Payment[Payment Simulator]
    Shipping[Shipping Simulator]

    Customer --> Frontend
    Admin --> Frontend
    Frontend --> API
    API --> Commerce
    API --> AI
    Commerce --> DB
    Commerce --> Payment
    Commerce --> Shipping
    AI --> Commerce
    AI --> Provider
```

The backend remains authoritative for business rules, authorization, product data, inventory, and financial calculations.

AI services interact with controlled application capabilities rather than directly accessing the database.

## Repository Structure

```text
smart-commerce/
├── backend/
├── frontend/
├── infrastructure/
├── docs/
│   ├── product/
│   ├── architecture/
│   └── sprints/
├── tests/
│   ├── e2e/
│   ├── performance/
│   └── ai-evaluation/
├── scripts/
├── .vscode/
├── .gitignore
├── .nvmrc
├── README.md
└── CONTRIBUTING.md
```

Additional application directories and CI/CD configuration will be introduced incrementally.

## Getting Started

### Prerequisites

The current development environment uses:

| Tool | Validated Version |
|---|---|
| Ubuntu | 24.04 LTS |
| Git | 2.43.0 |
| Python | 3.12.3 |
| pip | 24.0 |
| Node.js | 22.23.5 |
| npm | 10.9.9 |
| NVM | 0.40.3 |
| Docker | 29.1.3 |
| Docker Compose | 2.40.3 |
| VS Code | 1.150.0 |

These versions describe the validated development environment. Compatibility with alternative versions will be assessed when necessary.

### 1. Access the Local Workspace

```bash
cd "$HOME/workspace/smart-commerce"
```

Remote repository cloning instructions will be added after GitHub configuration.

### 2. Configure Python

Create the virtual environment if it does not already exist:

```bash
python3 -m venv backend/.venv
```

Activate it:

```bash
source backend/.venv/bin/activate
```

Verify the environment:

```bash
python --version
python -m pip --version
```

Backend dependency installation instructions will be added after application initialization.

### 3. Configure Node.js

From the repository root:

```bash
nvm install
nvm use

node --version
npm --version
```

Frontend dependency installation instructions will be added after application initialization.

### 4. Verify Docker

```bash
docker --version
docker compose version
docker info
```

Application-specific Docker services will be configured in a future development activity.

### 5. Run Environment Smoke Tests

Activate the Python virtual environment:

```bash
source backend/.venv/bin/activate
python scripts/smoke_python.py
```

Select the configured Node.js version:

```bash
nvm use
node scripts/smoke_node.js
```

Both smoke tests validate the local development environment. They are not application functional tests.

### 6. Start the Application

Application startup instructions are not available yet.

The backend, frontend, database integration, and application infrastructure are currently planned for subsequent implementation activities.

## Quality Engineering

Quality is integrated into the development lifecycle from the beginning.

### Planned Testing Strategy

| Testing Layer | Selected or Proposed Tool |
|---|---|
| Backend unit testing | Pytest |
| Backend API and integration testing | Pytest / HTTPX |
| Frontend unit and component testing | Vitest / React Testing Library |
| End-to-end testing | Playwright / TypeScript |
| BDD automation | Cypress / Cucumber |
| Contract testing | Pact |
| Performance testing | k6 |
| Basic security testing | OWASP ZAP |
| Accessibility testing | axe |
| AI evaluation | Promptfoo or custom evaluator |
| Test reporting | Allure |

Tools will be introduced according to MVP priorities, technical feasibility, and development capacity.

### Current Quality Evidence

| Validation | Result |
|---|---|
| Python environment smoke test | 5/5 passed |
| Node.js environment smoke test | 4/4 passed |
| Git ignore regression | 50/50 passed |
| Git ignore preventive validation | 8/8 passed |

These results represent development environment and repository validation.

Application-level tests have not been executed yet.

### Quality Principles

- Risk-based testing.
- Early defect detection.
- Test automation integrated with development.
- Reproducible test data.
- Independent test execution.
- Traceability between requirements and tests.
- Continuous integration.
- Evidence-based acceptance.
- Continuous improvement.

## Security and Responsible AI

Smart Commerce will adopt security and responsible AI principles throughout the development lifecycle.

- Role-based access control.
- Least-privilege authorization.
- Secure credential management.
- Customer data isolation.
- Input and output validation.
- Audit logging.
- Controlled AI tool execution.
- Prompt injection resistance.
- Human approval for AI-generated product content.
- AI cost and usage controls.
- Graceful degradation when AI services are unavailable.

These are planned application controls and must be implemented and validated before being considered operational.

Real credentials, private keys, customer information, and authentication state files must never be committed to the repository.

## Development Standards

The project follows an incremental Scrum-inspired development process.

Repository standards include:

- English source code and technical documentation.
- Conventional Commits.
- Feature-oriented branches.
- Traceable development activities.
- Acceptance criteria.
- Definition of Ready.
- Definition of Done.
- Code review.
- Automated quality checks.
- Evidence-based approval.

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed development guidelines.

## Product Roadmap

| Release | Planned Milestone | Status |
|---|---|---|
| v0.1.0 | Engineering foundation | In progress |
| v0.2.0 | Identity and product catalog | Planned |
| v0.3.0 | Shopping experience | Planned |
| v0.4.0 | Transactions and administration | Planned |
| v0.5.0 | AI shopping assistant | Planned |
| v0.6.0 | Budget recommendations and AI content | Planned |
| v1.0.0-rc | Quality and release validation | Planned |
| v1.0.0 | MVP release | Planned |

Release identifiers represent planned milestones and do not indicate published Git tags.

## Project Purpose

Smart Commerce is a professional portfolio and continuous learning project combining three engineering disciplines:

### Full-Stack Engineering

Design and implementation of maintainable frontend applications, backend services, APIs, relational databases, and business workflows.

### Quality Engineering

Application of professional software testing practices, automation frameworks, risk-based testing, quality gates, and continuous integration.

### AI Engineering

Development and evaluation of grounded AI capabilities, structured responses, controlled tool execution, responsible AI practices, and cost-aware model integration.

The project demonstrates an end-to-end software engineering lifecycle, from product discovery to implementation, validation, and eventual deployment.

## License

A license has not been selected yet.

Public distribution and licensing terms will be defined before the repository is made publicly available.

---

**Smart Commerce — Train smarter. Shop smarter.**

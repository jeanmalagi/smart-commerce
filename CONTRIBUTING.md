# Smart Commerce — Development and Contribution Standards

Document version: 1.0.0

## 1. Purpose

This document defines the development, documentation, version control, testing, and contribution standards for Smart Commerce.

All changes should be consistent with the approved product scope, architecture, and quality requirements.

## 2. Development Process

Smart Commerce follows an incremental Scrum-inspired workflow.

Development activities should include:

1. Product backlog refinement.
2. Acceptance criteria definition.
3. Technical implementation.
4. Testing and evidence collection.
5. Code review.
6. Documentation updates.
7. Product Owner approval.

Work should remain traceable to the corresponding epic, user story, technical task, or operational activity.

## 3. Language Standards

- Source code: English.
- Variables, functions, and classes: English.
- Technical documentation: English.
- Git commit messages: English.
- Application user interface: Brazilian Portuguese.
- Learning discussions: Portuguese or English.

## 4. Branching Strategy

The project adopts a lightweight feature-branch workflow.

The main branch is the primary integration branch.

### Branch Naming

| Prefix | Purpose |
|---|---|
| feature/ | New functionality |
| fix/ | Defect correction |
| docs/ | Documentation changes |
| test/ | Test implementation or maintenance |
| refactor/ | Internal code improvements |
| chore/ | Engineering maintenance |
| ci/ | Continuous integration changes |
| hotfix/ | Urgent production correction |

### Examples

```text
feature/us-004-customer-registration
feature/us-005-authentication
fix/git-002-ignore-patterns
docs/product-vision
test/us-004-registration-api
refactor/catalog-service
chore/development-environment
ci/backend-quality-checks
```

Branch names should use lowercase letters, hyphens, and meaningful descriptions.

The initial repository bootstrap may be completed directly on main when explicitly authorized.

After repository initialization, changes should normally be developed on short-lived branches and integrated through reviewed pull requests.

## 5. Commit Message Standards

The project adopts Conventional Commits.

### Format

```text
type(scope): short description
```

### Supported Commit Types

| Type | Purpose |
|---|---|
| feat | New functionality |
| fix | Defect correction |
| docs | Documentation |
| test | Test implementation or maintenance |
| refactor | Code restructuring |
| perf | Performance improvement |
| style | Formatting-only changes |
| build | Build system or dependencies |
| ci | Continuous integration |
| chore | Maintenance |
| revert | Reverting previous changes |

### Examples

```text
feat(auth): implement customer registration
fix(cart): prevent invalid product quantities
docs(readme): document development environment
test(api): cover duplicate email registration
refactor(catalog): simplify product filtering
perf(search): optimize product queries
ci(backend): configure automated quality checks
chore(repo): initialize project structure
```

Commit descriptions should be concise, meaningful, and written in English.

Commits should represent logical changes and avoid unrelated modifications.

## 6. Coding Standards

### Python

- Follow PEP 8 conventions.
- Use snake_case for variables and functions.
- Use PascalCase for classes.
- Prefer explicit type hints.
- Use meaningful module and package names.
- Apply separation of concerns.
- Validate external inputs.
- Use Ruff for linting and formatting when configured.

### TypeScript and React

- Use TypeScript for application code.
- Use camelCase for variables and functions.
- Use PascalCase for React components and types.
- Prefer reusable components.
- Avoid unnecessary use of any.
- Separate presentation and business logic.
- Use ESLint and Prettier when configured.

### Database

- Use consistent snake_case naming.
- Maintain schema changes through Alembic migrations.
- Avoid manual, undocumented schema modifications.
- Use explicit constraints where required.
- Preserve transactional consistency.

## 7. Testing Standards

Tests should be deterministic, independent, maintainable, and traceable to requirements.

The testing strategy includes:

- Unit testing.
- API and integration testing.
- End-to-end testing.
- Behavior-driven testing.
- Contract testing.
- Performance testing.
- Security testing.
- Accessibility testing.
- AI evaluation.

Testing tools will be introduced according to approved scope and priorities.

Test cases should include positive, negative, boundary, and risk-based scenarios where applicable.

## 8. AI Engineering Standards

AI-related changes must preserve:

- Prompt version control.
- Structured response contracts.
- Grounding in authoritative data.
- Controlled tool access.
- Deterministic business calculations.
- Customer data isolation.
- Human approval requirements.
- Cost and usage controls.
- Regression evaluation.
- Graceful fallback behavior.

AI-generated content must not bypass business rules, authorization, or human approval requirements.

## 9. Security Standards

Never commit:

- Real API keys.
- Passwords.
- Private keys.
- Access tokens.
- Authentication state files.
- Real customer data.
- Local environment credentials.
- Sensitive database backups.

Environment templates must contain placeholders only.

The Git ignore configuration must be maintained as the project evolves.

Git ignore rules do not replace secret scanning or manual review.

## 10. Pull Request Standards

Once the remote repository is configured, pull requests should include:

- Summary of changes.
- Related user story or task.
- Implementation details.
- Test evidence.
- Known limitations.
- Documentation updates.
- Relevant screenshots for UI changes.
- Security and AI considerations when applicable.

Pull requests should remain focused and reasonably sized.

Unresolved critical or high-severity defects must prevent approval when applicable to the change.

## 11. Definition of Ready

Before implementation, the work item should have:

- A clear objective.
- Defined scope.
- Acceptance criteria.
- Identified dependencies.
- Relevant risks.
- Sufficient technical context.
- A feasible implementation approach.

The approved project-level Definition of Ready remains authoritative.

## 12. Definition of Done

A work item is considered complete when:

- Acceptance criteria are satisfied.
- Implementation is reviewed.
- Relevant tests pass.
- Required evidence is available.
- Documentation is updated.
- Applicable quality gates pass.
- No unresolved blocking defects remain.
- Product Owner approval is recorded.

The approved project-level Definition of Done remains authoritative.

## 13. Documentation Standards

Technical documents should:

- Be written in English.
- Use clear and consistent Markdown formatting.
- Include version information when applicable.
- Distinguish planned functionality from implemented functionality.
- Record relevant architectural decisions.
- Preserve historical evidence and traceability.
- Avoid exposing sensitive information.

Documentation directories:

```text
docs/product/
docs/architecture/
docs/sprints/
```

## 14. Release Standards

The project adopts semantic versioning for planned software releases.

```text
MAJOR.MINOR.PATCH
```

- MAJOR: Incompatible changes.
- MINOR: Backward-compatible functionality.
- PATCH: Backward-compatible corrections.

Pre-release identifiers may be used for release candidates.

Document versions are maintained independently of application release versions.

## 15. Cost and Infrastructure Restrictions

The project prioritizes free development tools and local infrastructure.

Paid services require explicit authorization.

Local development should respect the available hardware capacity.

Unnecessary infrastructure complexity should be avoided.

## 16. Initial Repository Restrictions

During the current repository bootstrap phase:

- Do not stage files before authorization.
- Do not create commits before authorization.
- Do not configure remote repositories before authorization.
- Do not push repository content before authorization.
- Do not modify global Git settings without explicit approval.

These restrictions remain active until the corresponding development tasks are authorized.

## 17. Continuous Improvement

Development standards may evolve through technical decisions, retrospectives, and quality improvements.

Changes must remain consistent with the approved product baseline and must not silently introduce new scope.

---

Smart Commerce — Engineering with Quality First.

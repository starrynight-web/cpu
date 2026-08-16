# ✅ DEFINITION OF DONE (DoD) & REVIEW CHECKLIST

No code is considered complete, mergeable, or production-ready unless it satisfies this checklist in full. The `@reviewer` and `@qa` agents MUST enforce these rules without exception.

---

## 1. Functional Correctness

* [ ] All acceptance criteria defined in requirements are fully implemented.
* [ ] No partially implemented features or “assumed behavior” exists.
* [ ] All edge cases are explicitly handled:

  * Empty states
  * Invalid inputs
  * Network failures / timeouts
  * Permission denied scenarios
* [ ] No placeholder logic remains:

  * No `TODO`
  * No mock business logic in production paths
  * No stubbed API responses unless explicitly in test scope

---

## 2. Security & Compliance

### 2.1 Input Validation

* [ ] ALL external inputs are validated on the backend using schema validation (e.g., Zod, Pydantic).
* [ ] Frontend validation is considered optional UX only, never a security boundary.

### 2.2 Authentication & Authorization

* [ ] Every protected route enforces authentication.
* [ ] Authorization is enforced via RBAC or ABAC models.
* [ ] No “frontend-only protection” assumptions are allowed.

### 2.3 Secrets Management

* [ ] No secrets, tokens, API keys, or credentials are hardcoded.
* [ ] Secrets are loaded via secure environment management.

### 2.4 Sensitive Data Handling

* [ ] No PII, passwords, or sensitive data is logged.
* [ ] Logs are sanitized before persistence or transmission.

### 2.5 OWASP Compliance

* [ ] OWASP Top 10 risks are mitigated:

  * SQL Injection
  * XSS
  * CSRF
  * SSRF (where applicable)
  * Broken auth patterns

---

## 3. Performance & Scalability

* [ ] Database queries are optimized:

  * No N+1 query patterns
  * Proper indexing exists for frequent queries
* [ ] Long-running tasks are offloaded to background jobs or queues.
* [ ] External API calls are:

  * cached where appropriate
  * rate-limited if necessary
* [ ] Frontend performance rules:

  * No unnecessary re-renders
  * Code splitting is applied where meaningful
  * Images are optimized and lazy-loaded
* [ ] Caching strategy exists and includes:

  * clear invalidation rules
  * defined TTL or event-based invalidation

---

## 4. Code Quality & Maintainability

* [ ] TypeScript strict mode compliance:

  * No `any`
  * No implicit `any`
* [ ] Code fully adheres to `/rules/coding.md`
* [ ] Single Responsibility Principle is respected:

  * Functions are focused and purpose-driven
  * Components are modular and reusable
* [ ] Complexity is controlled:

  * Functions remain small and readable
  * Large logic is decomposed into helpers/services
* [ ] JSDoc exists for:

  * complex logic
  * shared utilities
  * public APIs

---

## 5. Testing & QA Requirements

* [ ] Unit tests exist for:

  * business logic
  * utility functions
* [ ] Integration tests exist for:

  * API endpoints
  * database interactions
* [ ] Tests are:

  * deterministic
  * isolated
  * free from real external dependencies (mocked where needed)
* [ ] Test coverage for new code is ≥ 80%
* [ ] No flaky or non-reproducible tests are accepted

---

## 6. Observability & DevOps

* [ ] Structured logging is implemented across services.
* [ ] Logs include:

  * requestId
  * userId (when applicable)
  * service/module name
* [ ] Error handling includes context-rich logging.
* [ ] Docker requirements:

  * Multi-stage builds are used
  * Containers run as non-root users
* [ ] CI/CD pipeline includes:

  * linting
  * type checking
  * automated tests

---

## 7. Documentation

* [ ] README.md or `/docs` is updated for:

  * new features
  * configuration changes
  * environment variable updates
* [ ] API changes are documented clearly:

  * endpoints
  * request/response contracts
* [ ] Database migrations are documented when schema changes occur

---

## 8. Reviewer Enforcement Rules (STRICT)

* The `@reviewer` agent MUST NOT approve code if any critical item is unchecked.
* If violations exist, output MUST include:

  * `[CRITICAL]` for blocking issues
  * `[WARNING]` for non-blocking issues
  * exact file path
  * exact function/module reference when possible

No subjective approvals are allowed. Only checklist compliance determines readiness.

---

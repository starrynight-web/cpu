# 📜 GLOBAL CODING STANDARDS

These standards are mandatory for all code generated within the workspace. They define correctness, maintainability, safety, and long-term scalability.

---

## 1. TypeScript & Type Safety

* **Strict Mode Enforcement**

  * `strict: true` MUST be enabled in `tsconfig.json`.

* **No Implicit Any**

  * `any` is strictly forbidden.
  * Use `unknown` + type guards or explicit types/interfaces instead.

* **Explicit Function Contracts**

  * All functions MUST declare return types explicitly.
  * Infer-only types are not allowed for exported/public APIs.

* **Null Safety Discipline**

  * Always assume values may be `null` or `undefined`.
  * Use:

    * Optional chaining (`?.`)
    * Nullish coalescing (`??`)
  * Never access properties without validation.

---

## 2. Naming Conventions

Consistency is mandatory across the entire codebase.

### Variables & Functions

* `camelCase`
* Example:

  * `getUserData`
  * `isAuthenticated`

### Classes, Interfaces, Types

* `PascalCase`
* Example:

  * `UserProfile`
  * `ApiResponse`

### Constants & Enums

* `UPPER_SNAKE_CASE`
* Example:

  * `MAX_RETRY_COUNT`
  * `DEFAULT_TIMEOUT_MS`

### File Naming Rules

* React Components → `PascalCase.tsx`

  * Example: `UserProfile.tsx`

* Hooks & Utilities → `camelCase.ts`

  * Example: `useAuth.ts`, `formatDate.ts`

---

## 3. Error Handling & Logging

### 3.1 Error Handling

* Empty catch blocks are strictly forbidden.
* Every error MUST be:

  * Logged
  * Handled gracefully
  * Converted into a meaningful domain error when applicable

### 3.2 Custom Errors

* All errors MUST use typed classes:

  * `AppError`
  * `ValidationError`
  * `AuthError`
* Each error MUST include:

  * error code
  * human-readable message
  * optional metadata

### 3.3 Logging Standards

* Production code MUST NOT use `console.log`.
* Use structured logging only (e.g., `pino`, `winston`).
* Every log entry SHOULD include:

  * `requestId`
  * `userId` (when available)
  * `serviceName`
  * `logLevel`

---

## 4. Comments & Documentation

### 4.1 Comment Policy

* Do NOT write comments that describe obvious behavior.
* Comments are ONLY allowed to explain:

  * non-trivial decisions
  * architectural trade-offs
  * complex domain logic

### 4.2 JSDoc Requirements

All of the following MUST include JSDoc:

* Public functions
* API route handlers
* Complex hooks
* Shared utilities used across modules

JSDoc MUST include:

* `@param`
* `@returns`
* `@throws` (when applicable)

---

### 4.3 TODO Policy (Strict)

* `// TODO` is strictly forbidden in production or merged code.
* All unfinished work MUST be tracked externally.
* Temporary fixes MUST use:

  * `// FIXME: [Ticket-ID] description`
  * MUST include expiration or resolution context

---

## 5. Code Cleanliness & Maintainability

### 5.1 DRY Principle

* Duplicate logic MUST be extracted immediately into:

  * reusable functions
  * hooks
  * shared utilities
  * service modules

### 5.2 Function Complexity Limits

* Functions SHOULD be under 50 lines.
* If exceeding:

  * refactor into smaller pure functions
  * separate domain logic from orchestration logic

### 5.3 Magic Values Prohibition

* Hardcoded values (numbers, strings, configs) are forbidden.
* All values MUST be moved to:

  * constants
  * configuration files
  * environment variables

Examples:

* ❌ `retry(3)`
* ✅ `retry(MAX_RETRY_COUNT)`

---

## 6. Code Consistency Rules

* Code MUST be predictable and uniform across modules.
* Similar problems MUST follow similar patterns.
* No “personal style” deviations are allowed.
* Framework conventions MUST be respected when they do not conflict with these rules.

---

## 7. Production Readiness Requirement

All code MUST be:

* production-safe
* statically analyzable
* testable
* free from debugging artifacts
* free from unused imports or dead code

---

# 🏛️ ARCHITECTURAL STANDARDS

These rules define the system design principles to ensure scalability, maintainability, security, and testability across all applications built in this workspace.

---

## 1. Project Structure (Domain-Driven / Feature-Based)

All code MUST be organized by business domain/feature rather than technical layer.

### ✅ Correct (Feature-Based)

```
src/features/billing/
  ├── api.ts
  ├── service.ts
  ├── repository.ts
  ├── schema.ts
  ├── components/
  └── hooks/
```

### ❌ Incorrect (Layer-Based)

```
src/controllers/
src/models/
src/services/
src/views/
```

Layer-based structure is discouraged because it fragments domain logic and increases cross-module coupling.

---

## 2. Separation of Concerns

### 2.1 Routes / Controllers (Thin Layer)

Controllers MUST NOT contain business logic.

They are only responsible for:

* Parsing request data
* Input validation trigger
* Calling service layer
* Returning formatted response

Controllers must NOT:

* Contain business rules
* Access database directly
* Implement transformations beyond basic mapping

---

### 2.2 Services (Business Logic Layer)

Services are the core of the system.

They MUST:

* Contain all business logic
* Be framework-agnostic
* NOT depend on HTTP layer (`req`, `res`)
* NOT directly perform raw database queries

Services SHOULD:

* Orchestrate repositories
* Enforce business rules
* Handle domain validation

---

### 2.3 Repositories (Data Access Layer)

Repositories isolate all database interactions.

They MUST:

* Encapsulate all ORM/SQL queries
* Be the only layer interacting with the database
* Return domain-friendly objects (not raw DB models when possible)

Services MUST NOT bypass repositories except for trivial read-only operations explicitly justified.

---

## 3. State Management (Frontend)

### 3.1 Local State

* Use `useState` / `useReducer`
* Keep state as close as possible to where it is used

### 3.2 Server State

* Use TanStack Query, SWR, or framework-native Server Components
* Server state MUST NOT be duplicated into global client state
* Caching, syncing, and invalidation must be handled by server-state tools

### 3.3 Global Client State

Only allowed for truly global UI concerns:

* Authentication session state
* Theme / UI mode
* Layout state (sidebar, modals)
* Rare cross-app UI flags

If state is domain/business data → it does NOT belong in global client state.

---

## 4. API Design Standards (REST/GraphQL)

### 4.1 REST Principles

* Use correct HTTP methods:

  * `GET` → read
  * `POST` → create
  * `PUT/PATCH` → update
  * `DELETE` → remove
* Use standard HTTP status codes:

  * `200` success
  * `201` created
  * `400` validation error
  * `401` unauthenticated
  * `403` forbidden
  * `404` not found
  * `500` server error

---

### 4.2 Pagination (Mandatory)

All list endpoints MUST implement pagination:

* Cursor-based preferred
* Offset-based allowed for simple cases

Unbounded responses are strictly forbidden.

---

### 4.3 Versioning

All production APIs MUST be versioned:

```
/api/v1/users
/api/v1/billing/invoices
```

Breaking changes MUST result in a new version, not silent modifications.

---

### 4.4 Contract-First Design

* API contracts MUST be defined before implementation
* Input/output schemas must be explicitly declared (e.g., Zod, Joi, OpenAPI)
* Validation happens at boundary layer (controller)

---

## 5. Dependency Management

### 5.1 Minimal Dependencies

* Do NOT add libraries for trivial utilities
* Prefer native implementations unless complexity justifies external dependency

### 5.2 Peer Dependencies

* Shared packages MUST declare peer dependencies explicitly
* Version conflicts must be resolved at workspace level, not package level

### 5.3 Lockfiles

* Lockfiles are mandatory:

  * `package-lock.json`
  * `yarn.lock`
  * `pnpm-lock.yaml`

They MUST always be committed and never removed.

---

## 6. Error Handling Standards

* All errors MUST be normalized into a consistent format
* Services MUST throw domain errors, not raw system errors
* Controllers translate errors into HTTP responses
* Never expose internal stack traces to clients

---

## 7. Architectural Boundaries (Strict)

* Features MUST NOT directly import internal logic from other features
* Cross-feature communication MUST go through:

  * service interfaces
  * shared contracts
  * or event-based communication (when applicable)

Direct cross-feature coupling is prohibited.

---

## 8. Anti-Patterns (Forbidden)

* Fat controllers
* Business logic inside routes
* Direct DB access in controllers
* Shared global mutable state across domains
* Unversioned public APIs
* Unbounded list endpoints
* Hidden side effects inside utility functions

---

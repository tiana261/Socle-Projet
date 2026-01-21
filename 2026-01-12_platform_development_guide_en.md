# Development Guide – Platform (FastAPI/React/PostgreSQL) – v0 (EN)

## 0) Objective and Scope

This document defines **principles** and **development rules** applicable to future products built on the same technical platform (e.g., CTMS, eQMS/eDMS):

- **Adaptive** architecture based on complexity:
  - **Single service** (modular monolith) for simple products (e.g., eDMS)
  - **Hub & Spoke** when multiple domains/services need to share authentication, RBAC, and reference data
- Backend **FastAPI / Python** (async) + DB **PostgreSQL**
- Frontend **React / TypeScript**
- Containerized deployment (Docker) on a target **to be chosen**:
  - AKS/Kubernetes (for "platform" / multi-service scenarios)
  - Azure managed containers (e.g., Azure Container Apps / App Service Containers) for simple services
- CI/CD via **GitHub Actions**

The goal is to provide a **readable**, **prioritized** reference that can be leveraged by both a team and an LLM (in a "vibe coding" context).

### 0.1) Rules Hierarchy (what applies to whom)

This guide does not replace your existing references: it organizes them.

- **Global rules (always applicable)**
  - `~/.codeium/windsurf/memories/global_rules.md`
- **Project / repo rules (take precedence over global in case of conflict)**
  - `.windsurfrules`
  - CI/CD docs and repo practices
- **LLM rules**
  - how the LLM should work (analysis → plan → modifications → tests)
  - and how it should leverage MCPs
- **MCP rules**
  - An **MCP service** is a *tool server* used on the **IDE / CI** side to provide structured and reproducible information to the dev/LLM.
  - The MCP serves to **help the LLM understand the existing codebase** (search, inspection, contracts) — it does not replace rules or human responsibility.
  - **ALWAYS:** transparent usage (sources, results) and reproducible.
  - **NEVER:** delegate an architecture or security decision to an MCP.
  - See also **4.1.3**.

### 0.2) What this guide should enable (quality criteria)

- **Decide quickly**: who decides what, and when to escalate to the architect.
- **Avoid debt**: prevent duplications and pseudo-refactors.
- **Deliver with confidence**: consistent tests + CI/CD.
- **Frame AI**: an LLM must first analyze the existing codebase and produce maintainable code.

---

## 1) Architecture (principles, security, design system, folders, CI/CD)

### 1.1 Guiding Principles (non-negotiable)

#### 1.1.1 Human comprehensibility first

- Code must remain maintainable by humans (not just "understandable by an LLM").

#### 1.1.2 Single source of truth

- **NEVER:** duplicate business logic under a different name.
- **ALWAYS:** reuse or refactor existing code.

#### 1.1.3 Fix the root cause, never mask

- **NEVER:** add a silent fallback (return empty/default) to "make it pass".
- **ALWAYS:** fix the root cause.
- **Important:** this does not oppose **resilience** patterns (retry, circuit breaker) when they are:
  - explicit (not silent)
  - observable (logs/metrics)
  - and they do not transform a failure into a functional "success".

#### 1.1.4 Security and auditability by default

- Every business write operation must be traceable (audit trail / events / structured logs).
- Secrets must never be committed.

- For the "Security by design (from day 1)" baseline, see **1.3**.

#### 1.1.5 Tests as a deliverable

- Tests are part of the product.
- No feature is "done" without an appropriate testing strategy.

---

### 1.2 Product Architecture

#### 1.2.1 Modular Monolith vs Hub & Spoke

- **Single service** (modular monolith): when the scope is controlled and a single domain suffices.
- **Hub & Spoke**: when multiple domains/services need to share authentication, RBAC, and reference data.

#### 1.2.2 Directory Organization (enforced standard)

##### 1.2.2.1 Backend (domain-first)

- `app/api`: routers/DTO (HTTP)
- `app/domain`: business services, entities, rules
- `app/infrastructure`: DB access, external clients, implementations

Target structure (example):

```text
app/
  main.py                   # FastAPI bootstrap
  api/
    v1/
      routers/              # endpoints grouped by domain
      deps.py               # dependencies (auth, DB session, etc.)
      schemas/              # DTO / schemas (Pydantic)
  domain/
    <domain>/
      entities/             # entities, value objects
      services/             # business logic (use-cases)
      ports/                # interfaces/contracts (DIP)
      errors.py             # business errors
  infrastructure/
    db/
      session.py            # session/engine
      models/               # ORM models
      repositories/         # port implementations (DB)
      migrations/           # migrations (if managed in repo)
    clients/                # external clients (HTTP, Azure, etc.)
    settings.py             # config/env (pydantic settings)
tests/
  unit/
  integration/
```

##### 1.2.2.2 Frontend (features/shared/app)

Objective: eliminate `components` vs `pages` duplicates, and separate design system / features.

Target structure (example):

```text
src/
  app/
    routes/                 # route configuration
    layout/                 # layouts
    providers/              # Context providers
  pages/                    # route entry points (thin components)
  features/
    <feature>/              # e.g., dashboard, login, ...
      components/
      hooks/
      api/                  # feature-specific API calls
      types/
  shared/
    ui/                     # design system (source of truth)
    hooks/
    api/                    # apiClient/axios config + interceptors
    lib/                    # utilities
    styles/
```

Design System first (Builder.io / Figma):

- **ALWAYS:** build/validate the Design System in `src/shared/ui` first.
- **NEVER:** import screens/features via Builder.io without *rebuilding/mapping* them to the `shared/ui` foundation.
- **ALWAYS:** Builder.io import is a UI accelerator, not a source of truth for components.

Anti-duplication rules:

- **ALWAYS:** pages live in `src/pages`.
- **NEVER:** introduce `src/components/pages`.
- **ALWAYS:** a design system component lives in `src/shared/ui` (source of truth).
- **NEVER:** duplicate a DS component in another directory (e.g., two `Label`s).

### 1.3 Security by Design (from day 1)

- **ALWAYS:** activate a security baseline from v1 (instead of a retrofit).
- **ALWAYS:** organize a risk analysis at kickoff in collaboration with the CISO / security manager (OWASP Top 10, attack surfaces, data, audit requirements).

Application baseline (eTS reference):

- **ALWAYS:** headers validation middleware
- **ALWAYS:** XSS protection middleware
- **ALWAYS:** security headers middleware
- **ALWAYS:** rate limiting
- **ALWAYS:** input sanitization middleware
- **ALWAYS:** request context middleware (log correlation, user context)
- **ALWAYS:** auth middleware (JWT/RBAC)
- **ALWAYS:** anti-bypass ORM control on business tables if audit trail is required
- **ALWAYS:** PII redaction/filtering in logs and error messages (logs/exceptions without PII in clear text)

CI/CD baseline (eTS reference):

- **ALWAYS:** use a set of open-source tools (SAST/SCA/DAST/container) in CI.

| Tool | Type | Frequency | Status |
|---|---|---|---|
| Semgrep | SAST | Push + Weekly | ✅ |
| Bandit | SAST Python | Push | ✅ |
| OWASP ZAP | DAST | Manual + Weekly | ✅ |
| Trivy | Container | Push | ✅ |
| Dependabot | SCA | Auto | ✅ |
| pip-audit | SCA Python | Push | ✅ |
| npm audit | SCA npm | Push | ✅ |

---

### 1.4 Code Standards

#### 1.4.1 Language and Readability

- Code and artifacts in English.
- Consistent naming, short functions, single responsibility.

#### 1.4.2 Error Handling

- Standardized API errors (status/message/code).
- **NEVER:** expose stack traces to users.

#### 1.4.3 Database (ORM)

- **NEVER:** direct SQL `update/delete` on business models.
- **ALWAYS:** load the object, modify, commit (events/audit).

#### 1.4.4 SOLID (SRP, OCP, LSP, ISP, DIP)

- **SRP (Single Responsibility Principle)**: a code unit = one responsibility. If a class/function changes for 3 reasons, it's too broad.
- **OCP (Open/Closed Principle)**: extend by composition/configuration rather than modifying everywhere. Add a case without breaking existing cases.
- **LSP (Liskov Substitution Principle)**: a subtype must be able to replace the expected type without breaking behavior (contract respected).
- **ISP (Interface Segregation Principle)**: prefer several small coherent contracts rather than one large "catch-all" contract.
- **DIP (Dependency Inversion Principle)**: depend on abstractions (ports/interfaces) rather than implementations (adapters/infrastructure).

Concrete applications (guideline):

- Backend:
  - Router = HTTP (validation, auth/permissions, DTO mapping)
  - Service = business (use-cases, rules, orchestration)
  - Repository = DB (queries, persistence)

- Frontend:
  - UI = rendering + simple interactions (no "hardcoded" HTTP calls)
  - Hooks = orchestration (fetch, state, cache, invalidation)
  - API Client = centralized network access

---

### 1.5 Testing Strategy

#### 1.5.1 Principles

- **ALWAYS:** every new bug fix must have a non-regression test (when reasonable).
- **ALWAYS:** every new business logic (service) must have at least unit tests.
- **ALWAYS:** every RBAC/audit/security modification must have targeted tests.

#### 1.5.2 CI and Tests

- Tests must be executed automatically in CI.
- CI must produce useful artifacts (coverage, security reports).

#### 1.5.3 Definition of Done (DoD) – feature = code + tests
 
 - **ALWAYS:** deliver a feature with associated tests (unit + integration based on risk).
 - **ALWAYS:** a bug fix includes a non-regression test when reasonable.
 - **ALWAYS:** a DB migration (if applicable) includes targeted tests (at minimum upgrade) and a rollback strategy.
 - **NEVER:** deliver a feature without tests.
 - **Exception:** only via an explicit *waiver* from the Lead (reason + catch-up ticket + date).

---

### 1.6 CI/CD (simplify, standardize, make predictable)

#### 1.6.1 Objectives
 
 - Reduce the "surface area" of workflows.
 - Avoid duplication (same jobs copied in 10 files).
 - Make explicit what is blocking vs informational.

#### 1.6.2 Minimum recommended standard (per repo/service)

- **CI Pull Request (blocking)**
  - Backend: lint + tests + coverage (minimum threshold to be defined)
  - Frontend: lint + tests + coverage (minimum threshold to be defined)
  - Security (open-source tools): Semgrep + Bandit + pip-audit + npm audit (depending on stack)
  - Vulnerabilities: **blocking on HIGH+**

- **Build/Scan image (blocking on HIGH+)**
  - Docker build
  - Scan (Trivy)

- **Deploy (manual or controlled)**
  - Orchestrated deployment
  - Post-deploy smoke tests

#### 1.6.3 Structural Recommendation

- Use **reusable workflows** (`workflow_call`) to share:
  - image build
  - scans
  - tests
- Single location for action versions (pinned actions).

#### 1.6.4 Environment Configuration (recommended)

- **ALWAYS:** use **GitHub Environments** to manage `dev/dqv/prod` differences.
- **ALWAYS:** use `vars` (non-sensitive) and `secrets` (sensitive) per environment to make workflows dynamic.
- **NEVER:** hardcode URLs, identifiers, or environment parameters in workflows.

#### 1.6.5 Repo/Branch Strategy (standard)

- **Repo:** 1 repo per service.
- **Main branches:** `develop` / `dqv` / `main`.
- **Work branches:**
  - `feature/<...>`
  - `fix/<...>`
- **Major versioning (if necessary):** main branch variants per version, e.g., `main-2.x`.

#### 1.6.6 Anti-Chaos CI/CD Rules

- **ALWAYS:** a single "PR" pipeline per repo (not 5 variants).
- **ALWAYS:** one "deploy" workflow per environment OR one parameterizable workflow (but not both in parallel).
- **ALWAYS:** clearly separate:
  - blocking controls (tests/lint/critical)
  - informational controls (warnings, reports)
- **NEVER:** duplicate the same job in multiple files without factorization.

---

## 2) Roles & Governance

### 2.1 Governance (who decides what)

#### 2.1.1 Roles

- **Tech Lead / Project Manager (validator of foundational principles)**
  - Validates: structural choices and principles (target architecture, deployment, quality, security, conventions).
  - Arbitrates: when to simplify (single service) vs when to industrialize (Hub & Spoke).
- **Developer (orchestrator / gatekeeper)**
  - Precisely describes intent and constraints to the LLM.
  - Controls: rule compliance, non-duplication, tests, security.
  - Assumes responsibility for the change (DoD, merge, rollback).
- **LLM (code author)**
  - Writes code and tests, respecting Global/Project/LLM rules.
  - Does not make foundational decisions, does not bypass quality to "make it pass".

#### 2.1.2 Changes Requiring Explicit Architect Validation

- New service/microservice, new shared module, new cross-cutting "pattern"
- New major dependency
- New auth mechanism, JWT claims, RBAC, audit trail
- Structural CI/CD modifications (new workflows, deployment strategy changes)
- DB migrations with broad impact
- Major DB schema modifications: table addition/deletion, relation modification, FK/constraint modification

#### 2.1.3 Systematic Pull Request Review to `develop`

- **ALWAYS:** every PR to `develop` is reviewed and approved by a Tech Lead.
- **ALWAYS:** green CI before merge.
- **NEVER:** direct merge without review (except explicitly validated emergency procedure).

---

## 3) Rules for Developers

### 3.1 Top 10 – Dev Rules ("vibe coding" context)

Objective: enable the dev (orchestrator) to produce quickly **without generating debt**, when code is mostly written with an LLM.

1. **ALWAYS: Search before Create**
   - Before creating an endpoint/service/hook/component: search for existing, identify the official entry point, reuse/extend.

2. **NEVER: Duplicate logic under a different name**
   - One concept = one name. Any PR introducing a synonym must be corrected (see **3.2.3**).

3. **ALWAYS: SOLID and layer separation**
   - Router = HTTP, Service = business, Repository = DB. Frontend: UI / hooks / API clients (see **1.4.4**).

4. **NEVER: Add a fallback that masks a bug**
   - No empty/default return to "make it pass": fix the root cause (see **1.1.3**).

5. **ALWAYS: Tests as deliverable (non-regression included)**
   - A delivered feature = code + associated tests. **NEVER:** deliver a feature without tests (see **1.5.3**).

6. **ALWAYS: Atomic change, controlled scope**
   - One PR = one clear objective. Every PR to `develop` is reviewed and approved by a Tech Lead (see **2.1.3**).

7. **NEVER: Bypass ORM on business tables**
   - No direct SQL `update/delete` on business models: load object, modify, `commit` (audit/events) (see **1.4.3**).

8. **ALWAYS: Properly managed secrets and environments**
   - Secrets via GitHub Environments/vars/secrets. Never hardcoded, never committed (see **1.6.4**).

9. **ALWAYS: i18n and maintainable UI**
   - No "hardcoded" UI text if the project is i18n; reusable components in a common foundation (Design System first, avoid `components/pages` duplicates) (see **1.2.2.2**, **0.1** and **4.2**).

10. **ALWAYS: The dev remains responsible for integration**
   - The LLM writes; the dev orchestrates, verifies, runs tests/CI, and validates compliance with Global/Project/LLM rules (see **2.1.1** and **4.1.2**).

### 3.2 Anti-Duplication Rules

- **ALWAYS:** apply "Search before Create" (search existing, official entry point, reuse/extend).
- **ALWAYS:** centralize cross-cutting features (hub or shared module).
- **ALWAYS:** one concept = one name (short glossary per domain; no synonyms in PR).

- Operational details (and internal API rules): see **4.2**.

---

## 4) Rules for LLMs

### 4.1 LLM Rules (and how to use MCPs)

#### 4.1.1 LLM Principles (non-negotiable)

- **ALWAYS:** all AI-assisted code must remain comprehensible, maintainable, and auditable by humans.
- **ALWAYS:** AI is an accelerator, not an authority.

These principles are concretely implemented via:

- SOLID (see **1.4.4**)
- anti-duplication rules (see **4.2**)

#### 4.1.2 LLM Rules (operational)

- **ALWAYS:** start by mapping the existing codebase (search, file reading) before coding.
- **ALWAYS:** apply "Search before Create" first (see **4.2.1**) and SOLID (see **1.4.4**).
- **ALWAYS:** propose a short plan (2–5 items) for multi-file changes.
- **ALWAYS:** apply SOLID (see **1.4.4**) to decide where to place logic (router/service/repository; UI/hooks/clients).
- **ALWAYS:** generate/update tests with the code.
- **ALWAYS:** creating new files is authorized only under dev (orchestrator) control/validation.
- **NEVER:** create a new abstraction if an existing abstraction fits.
- **NEVER:** add silent fallbacks (return empty/default) to "pass".
- **ALWAYS:** request architect validation if structural change.

#### 4.1.3 MCP: role (help the LLM, not decide)

An MCP is a **tool server** (IDE/CI) that provides **structured** results for: code search, inspection, targeted analysis, contract understanding.

- **ALWAYS:** consider an MCP as a *source of information*, not an authority.
- **ALWAYS:** require traceable and reproducible results (sources, commands, scope).
- **ALWAYS:** favor read-only; any write action must remain audited and go through PR.
- **NEVER:** delegate an architecture/security decision to an MCP.

### 4.2 Anti-Duplication Rules (detailed)

#### 4.2.1 "Search before Create" Rule

- **ALWAYS:** before creating a new helper/service/component:
  - search existing (codebase + docs)
  - identify the official "entry point"
  - propose reuse or extension

#### 4.2.2 Centralization Policy

- Cross-cutting features must be centralized (hub or shared module):
  - email templates
  - audit trail
  - RBAC / permissions
  - security utilities

#### 4.2.3 Naming, Internal API and "source of truth"

Objective: prevent the drift "we recreate instead of understanding", especially when the LLM codes.

- **ALWAYS:** one concept = one name.
- **ALWAYS:** create a list of "official terms" per domain (short glossary); any PR introducing a synonym must be corrected.
- **NEVER:** create a new helper/service if an equivalent exists.

Internal API rules (to keep code maintainable):

- **ALWAYS:** define an official entry point per responsibility:
  - a clear internal "public" API (module/service)
  - private helpers (not imported everywhere)
- **NEVER:** import an "internal" module from outside its domain.
- **ALWAYS:** if exposing a new function, it must be:
  - named according to the official vocabulary
  - tested
  - used at least once (otherwise, no API to create)

---


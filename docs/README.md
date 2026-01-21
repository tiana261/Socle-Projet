# EDMS Architecture Overview

This document provides an architectural overview of the EDMS application, covering the repository structure, backend and frontend architecture, infrastructure, security and compliance, testing and quality, observability, and prioritized recommendations.

## Purpose
- Describe current architecture and technology choices.
- Identify strengths, risks, and gaps.
- Propose actionable improvements and a prioritized roadmap.

## High-Level Architecture
- Backend: FastAPI (Python) + SQLAlchemy + Alembic + PostgreSQL, JWT auth, SharePoint integration.
- Frontend: React (create-react-app), Bootstrap/React-Bootstrap, Axios.
- Infrastructure: Docker Compose with services for backend, frontend, PostgreSQL, and pgAdmin.

## Repository Structure (key paths)
- `backend/` — FastAPI app and tooling
  - `app/` — application code
    - `api/` — routers and endpoints
    - `core/` — configuration, security helpers
    - `crud/` — data access helpers over SQLAlchemy models
    - `db/` — session, migrations runner, DB checks
    - `models/` — SQLAlchemy models
    - `schemas/` — Pydantic schemas
    - `services/` — external services (e.g., SharePoint)
  - `alembic/`, `alembic.ini` — migrations
  - `requirements.txt` — backend dependencies
  - scripts and diagnostics (various `check_*.py`, SQL files)
- `frontend/` — React application
  - `src/` — pages, components, entry point
  - `Dockerfile`, `package.json`
- `docs/` — documentation (this file, SP list details)
- `data/` — ERD and related assets
- `docker-compose.yml` — local development stack

## Backend Architecture
- Framework: FastAPI with modular routers under `app/api/` and aggregator `app/api/api.py`.
- Configuration: `app/core/config.py` provides `Settings` using environment variables via Pydantic BaseSettings.
- Database:
  - PostgreSQL with SQLAlchemy (synchronous engine by default).
  - Session management in `app/db/session.py`.
  - Alembic for migrations (`alembic/`, `alembic.ini`).
- Auth & Security:
  - JWT with `python-jose`; password hashing via `passlib[bcrypt]`.
  - CORS middleware in `app/main.py`.
- External Integrations:
  - SharePoint via `Office365-REST-Python-Client` in `app/api/endpoints/sharepoint.py` and/or `services/`.
- API Surface:
  - Namespaced under `settings.API_V1_STR` (default `/api/v1`).
  - Dedicated endpoints for documents, versions, tags, CSV import, users, debug tools, metadata update, process owners, SharePoint, etc.
- Logging & Health:
  - Basic logging via `logging.basicConfig`.
  - `GET /` and `GET /health` implemented.

### Strengths
- Clear separation of concerns (api/core/crud/db/models/schemas/services).
- Standard, well-understood stack for Python web APIs.
- Alembic migrations present.

### Risks / Gaps
- Secrets should not be present in the codebase (config must only read from environment).
- Config duplication: DB URL assembled in `Settings` and read separately in `db/session.py` (ensure a single source of truth).
- CORS is currently permissive for development; needs environment-aware restriction.
- Debug endpoints are included by default; should be gated by environment.
- Logging is not structured; no request correlation ID or metrics.
- Many diagnostic scripts live at `backend/` root; consider consolidating under a scripts directory.

## Frontend Architecture
- Stack: React 18 + CRA (react-scripts), Axios for HTTP, Bootstrap/React-Bootstrap for UI.
- Structure: `src/pages`, `src/components`, app shell (`App.js`), routing via `react-router-dom`.
- Configuration: `package.json` has a `proxy` to `http://backend:8000`. Docker Compose provides `REACT_APP_API_URL`.

### Strengths
- Simple, standard React setup with Bootstrap for fast UI development.

### Risks / Gaps
- API configuration is split between `proxy` and `REACT_APP_API_URL`; unify API base URL configuration across environments.
- No centralized API client with interceptors (auth, error handling).
- No explicit route guards/protected routes or error boundaries.
- i18n not configured; consider `react-i18next` for scalability.

## Data & Migrations
- PostgreSQL 13 (alpine image) is used locally in Compose.
- Alembic is configured; migration execution strategy should be defined (manual vs on-start task).
- Initialization folder is mounted (`backend/app/db/init/`); currently empty in the repo.

## Infrastructure & Deployment
- Docker Compose services:
  - `backend`: FastAPI served by Uvicorn with reload for development.
  - `frontend`: CRA dev server with hot reload.
  - `db`: PostgreSQL with persisted volume.
  - `pgadmin`: Database GUI tool.
- Environment variables sourced from `.env` and defaults in `docker-compose.yml`.
- Production deployment not defined here; recommend CI/CD with image builds, migrations, and environment-specific configs.

## Security & Compliance
- Secrets management: must be via environment variables (never hard-coded).
- CORS restricted by environment for allowed origins in production.
- Add security headers (HSTS, CSP, X-Frame-Options, X-Content-Type-Options) via middleware/reverse proxy.
- Rate limiting on auth endpoints; strong password policies; token TTL and rotation policies.
- Logging should avoid PII and comply with privacy requirements.

## Observability
- Logging: move to structured JSON logs with request ID correlation.
- Health: add readiness endpoint (`/ready`) besides liveness (`/health`).
- Metrics: instrument FastAPI with Prometheus metrics (e.g., `prometheus-fastapi-instrumentator`).

## Testing & Quality
- Backend: pytest is present; tests live in `backend/tests` and `backend/app/tests`.
  - Unify structure, add fixtures and a dedicated test database.
  - Add coverage reporting and enforce thresholds in CI.
- Frontend: testing libraries are installed; define testing strategy (RTL unit tests, API mocks, integration flows).
- Lint/format: extend beyond CRA defaults (ESLint + Prettier config in repo).

## Recommended Improvements (Prioritized)
1. Security & Configuration
   - Remove any hard-coded secrets from the codebase.
   - Make `Settings` the single source of truth; refactor `db/session.py` to use `settings.SQLALCHEMY_DATABASE_URI` or `settings.DATABASE_URL`.
   - Restrict CORS origins per environment.
   - Gate all debug endpoints behind an environment flag.
2. Observability
   - Implement structured logging with request IDs.
   - Add `/ready` endpoint and Prometheus metrics.
3. Frontend Robustness
   - Centralize API client (`src/services/api.ts/js`) with Axios interceptors (auth/error handling/timeouts).
   - Use environment-specific `.env.*` files to set a single API base URL strategy (drop `proxy` or align consistently).
   - Add Error Boundary and protected routes.
   - Introduce i18n with `react-i18next` if multi-language support is needed.
4. Codebase Hygiene
   - Move ad-hoc scripts to `backend/scripts/` with a standardized runner.
   - Consolidate tests under `backend/tests/` with `unit/` and `integration/` folders.
   - Document local dev setup, env variables, and migration workflow.
5. Deployment & CI/CD
   - Configure CI to run lint/tests (BE/FE), build images, run migrations, and deploy.
   - For production, serve built frontend statically (e.g., Nginx) and run Uvicorn/Gunicorn behind a reverse proxy.

## Environment & Configuration Guidelines
- `.env.example` should list all required variables (backend and frontend) without real values.
- For local development, use `.env` (not committed) and Docker Compose overrides as needed.
- For production, use a secret manager or Docker/Orchestrator secrets for sensitive values.

## Architectural Decisions & Conventions
- API versioning under `/api/v1`.
- Layered backend (Router → Service/CRUD → DB).
- Pydantic v1 models in `schemas`, SQLAlchemy v2 in `models`, CRUD separated for testability.
- Keep business logic out of routers; place in `services/`.

## References
- ERDs: `data/EDMS_ERD.png`, `data/EDMS_ERD_New.png`, and PlantUML files in repo root.
- SharePoint integration: `backend/app/api/endpoints/sharepoint.py` (and related services).

---

For questions, improvements, or refactors, please open issues or PRs with the context and acceptance criteria.

## 11) SharePoint Libraries Integration Analysis

### 11.1 Libraries identified (from docs/sp-library/*.iqy)

- eDMS_DraftDocuments.iqy
  - Site: https://vcls.sharepoint.com/sites/visionVCLSDEV
  - ListId: 571ba6d2-a1a0-4b25-9e38-abebcb83e44d
  - ViewId: 60E6C91F-4F66-4F32-A340-561090EC5C97
- eDMS_PublishedDocuments.iqy
  - ListId: bf08a0fb-f6fd-4f37-bc9a-b699cc71fb3f
  - ViewId: E918CCDB-40A9-4C9F-ADE0-6199F0F96CFE
- eDMS_ExpiredDocuments.iqy
  - ListId: 9fd556dc-ec3e-484b-9602-7da893f66e4a
  - ViewId: 1F3C171D-76E9-405E-9450-6443D5722A52
- eDMS_DocumentsTemplates.iqy
  - ListId: 38b0cf51-f059-48c1-9d2c-802eb742a7c5
  - ViewId: 68173721-E7C4-4755-9542-21331FB93EB8

These files confirm four document libraries (Draft, Published, Expired, Templates). They are the physical storage of binaries corresponding to metadata managed in PostgreSQL.

### 11.2 Role of libraries vs. lists in the new EDMS

- SharePoint Lists (see docs/sp-list) carry legacy metadata snapshots.
- SharePoint Libraries hold actual files and SP-specific attributes (UniqueId, ETag, ServerRelativeUrl, etc.).
- In the new EDMS (FastAPI + React + PostgreSQL), PostgreSQL is the source of truth for business metadata, workflow, roles, and versioning; SharePoint remains the authoritative binary store and collaborative editor.

### 11.3 PostgreSQL integration: `sp_files` and `document_versions`

- Introduce/confirm a dedicated table `sp_files` with prefixed columns:
  - `sf_id` (PK)  SharePoint file identifier (prefer UniqueId GUID from Graph/REST).
  - `sf_site_url` (text)  e.g., `https://vcls.sharepoint.com/sites/visionVCLSDEV`.
  - `sf_list_id` (uuid/text)  Library GUID from IQY/Graph.
  - `sf_server_rel_url` (text)  ServerRelativeUrl to the file (folder + name).
  - `sf_url` (text)  WebUrl to open the file in SharePoint UI.
  - `sf_name` (text), `sf_etag` (text), `sf_size` (bigint), `sf_last_modified_at` (timestamptz), `sf_created_at` (timestamptz).
  - Index: (`sf_list_id`, `sf_server_rel_url`) and `sf_name`.

- Link `document_versions` to `sp_files` using a foreign key:
  - `document_versions.dv_sf_id`  `sp_files.sf_id`.
  - Keep `document_versions.dv_fn_id`  `file_names.fn_id` for logical naming.
  - Optional: `document_versions.dv_sp_version_label` (text) to mirror SP version label for reconciliation.

- Library-to-status mapping strategy:
  - Draft files in Draft library; published in Published; expired in Expired; templates in Templates.
  - EDMS status is controlled by `document_versions.dv_status` (draft|published|expired). Transitions trigger SharePoint operations (move/copy) and updates to `dv_status` and possibly `dv_sf_id`.

### 11.4 Operations and synchronization

- Create Draft
  - EDMS: create `documents` + `document_versions` (status=draft), assign `dv_fn_id`, reserve sequence if needed.
  - SharePoint: upload file to Draft library, create `sp_files` entry, set `dv_sf_id`.

- Publish
  - EDMS: create/update `document_versions` to status=published, update workflow records and audit.
  - SharePoint: move/copy file to Published library; create a new `sp_files` row if FileID changes; update `dv_sf_id`.

- Expire
  - EDMS: mark version as expired, audit the change.
  - SharePoint: move/copy to Expired library or set lifecycle metadata; update `dv_sf_id` if a new file instance is created.

- Templates
  - EDMS: reference templates for new drafts; store template references in `sp_files` and link by FK (per type via config if needed).

### 11.5 Suggested schema additions and naming

- `sp_files` columns use `sf_*` prefixes as above.
- Optional: `documents.do_template_sf_id` (FK`sp_files.sf_id`) to link a default template per document type/code.
- Optional: `document_versions.dv_sp_version_label` (text) for cross-checks with SharePoint.

### 11.6 Configuration alignment (.env)

- Ensure env vars capture SharePoint site and libraries:
  - `SHAREPOINT_SITE_URL`, `SHAREPOINT_SITE_ID`, and either `SHAREPOINT_LIBRARY_NAME` or per-library names (DRAFT/PUBLISHED/EXPIRED/TEMPLATES).
  - Keep Azure credentials and CORS origins as placeholders in `.env.example`; never commit real secrets.

### 11.7 Recommendation on the hybrid approach

- Strengths
  - Leverages SharePoint collaboration and Office integration while keeping a normalized EDMS data model.
  - Clear separation: business truth in PostgreSQL, binary truth in SharePoint.
- Challenges
  - Synchronization complexity and error handling across systems.
  - Potential drift between EDMS versions and SP file instances.
- Mitigations
  - Idempotent operations and periodic reconciliation (`sp_files` vs `document_versions`).
  - Central `audit_log` for transitions with before/after JSON (no PII).
  - Define authoritative flows (EDMS drives SharePoint changes).

### 11.8 Next steps

- Finalize `sp_files` columns and implement population in the SharePoint service (Graph/REST).
- Decide whether to mirror SharePoint version labels or rely solely on EDMS `dv_version`.
- Create optional compatibility views for legacy list shapes (draft/published/expired) over `document_versions`.

## 12) RBAC schema (users/roles/permissions)

Goal: granular authorization with simple, normalized tables and prefixed column names.

- users
  - us_id (PK)
  - us_external_id (nullable, AAD objectId/UPN) UNIQUE
  - us_email UNIQUE
  - us_display_name
  - us_active boolean default true
  - us_created_at timestamptz, us_updated_at timestamptz

- roles
  - ro_id (PK)
  - ro_name UNIQUE
  - ro_description

- permissions
  - pe_id (PK)
  - pe_code UNIQUE (e.g., document.read, document.write, publish, expire, admin.user.manage)
  - pe_description (text)
  - pe_resource (optional)
  - pe_action (optional)

- user_roles
  - ur_id (PK)
  - ur_us_id FKusers.us_id
  - ur_ro_id FKroles.ro_id
  - UNIQUE(ur_us_id, ur_ro_id)

- role_permissions
  - rp_id (PK)
  - rp_ro_id FKroles.ro_id
  - rp_pe_id FKpermissions.pe_id
  - UNIQUE(rp_ro_id, rp_pe_id)

Indexes and constraints:
- users: UNIQUE(us_email), UNIQUE(us_external_id) when provided.
- permissions: UNIQUE(pe_code).
- user_roles, role_permissions composite uniques as above.

Notes:
- No groups table per your decision; map AAD/SP groups externally if needed, assign roles to users in-app.

## 13) SharePoint Lists/Libraries de-duplication strategy

Problem: certain SharePoint lists (e.g., eDMS_DraftMetadata, eDMS_PublishedMetadata, eDMS_ExpiredMetadata) correspond to libraries with the same lifecycle (e.g., eDMS_DraftDocuments, eDMS_PublishedDocuments, eDMS_ExpiredDocuments). We must avoid duplicating entities in PostgreSQL.

Principles:
- PostgreSQL is canonical for business metadata. SharePoint is canonical for binaries.
- Unify document metadata across statuses into `documents` and `document_versions`.

Authoritative keys and constraints:
- documents: `do_code` UNIQUE (and `dt_id` if codes are per type). Consider `do_title`, `dt_id`, etc.
- document_versions: UNIQUE(do_id, dv_version). Optional UNIQUE(dv_sf_id) to enforce one file per version. Partial unique to allow only one published per document: UNIQUE(do_id) WHERE dv_status = 'published'.
- sp_files: UNIQUE(sf_id) across all libraries. Index (sf_list_id, sf_server_rel_url).
- file_names: UNIQUE(fn_name) if applicable.

List  Library mapping (name-based):
- eDMS_DraftMetadata  eDMS_DraftDocuments
- eDMS_PublishedMetadata  eDMS_PublishedDocuments
- eDMS_ExpiredMetadata  eDMS_ExpiredDocuments
- Templates are files only (eDMS_DocumentsTemplates library); no corresponding metadata list is needed in the core model.

ETL/staging approach (to avoid duplication):
- Stage raw exports into a single staging table `sp_metadata_stage` with column `src_list` in {Draft, Published, Expired} and timestamps (Modified/Created).
- De-duplication rule by business key `(DocumentCode, Version)`:
  - Choose a single canonical row using precedence and recency.
  - Suggested precedence: Published > Draft > Expired. Tie-breaker: Latest ModifiedDate.
- Upsert into core tables:
  - Find or create `documents` by `do_code` (and `dt_id`).
  - Upsert `document_versions` by (do_id, dv_version), set `dv_status` accordingly.
  - Resolve `sp_files` by SharePoint UniqueId (preferred) or by (sf_list_id, sf_server_rel_url) if UniqueId unavailable in export.
  - Set `document_versions.dv_sf_id` to the matched `sp_files.sf_id`.

Example canonicalization view (conceptual SQL):
- WITH unioned AS (
    SELECT *, 1 AS precedence FROM sp_metadata_stage WHERE src_list = 'Published'
    UNION ALL
    SELECT *, 2 AS precedence FROM sp_metadata_stage WHERE src_list = 'Draft'
    UNION ALL
    SELECT *, 3 AS precedence FROM sp_metadata_stage WHERE src_list = 'Expired'
  ), ranked AS (
    SELECT *, ROW_NUMBER() OVER (
      PARTITION BY document_code, version
      ORDER BY precedence ASC, modified_at DESC
    ) AS rn
    FROM unioned
  )
  SELECT * FROM ranked WHERE rn = 1;

Operational notes:
- Never mirror all SP list tables as-is in the core schema; treat them as staging only.
- Use `sp_files.sf_id` (SharePoint UniqueId) to guarantee no duplication across libraries. If exports lack UniqueId, reconcile by (list_id + server_relative_url + etag/size) then fetch UniqueId via API during ingestion.
- During status transitions, EDMS updates `document_versions.dv_status` and orchestrates SP file moves; the canonical entity remains the same (no duplicates).

## 14) Timestamp columns convention

- All tables MUST include `created_at` and `updated_at` columns.
- Type: `timestamptz`.
- Defaults: `created_at DEFAULT now()`, `updated_at DEFAULT now()`.
- On UPDATE: `updated_at` is automatically refreshed via a reusable trigger.
- Replace any previously mentioned prefixed timestamps (e.g., `us_created_at`/`us_updated_at`) with these canonical names across all tables.

Example (documentation only; to be applied in migrations):

```sql
-- Reusable trigger function (defined once per database)
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Per-table trigger
CREATE TRIGGER <table>_set_updated_at
BEFORE UPDATE ON <table>
FOR EACH ROW EXECUTE FUNCTION set_updated_at();
```

## 15) Canonical table naming (normalized)

Conventions
- Tables: snake_case, plural nouns.
- IDs: prefixed by table abbreviation (as already defined), plus `created_at` and `updated_at` on all tables.

Canonical table names
- users
- roles
- permissions
- user_roles
- role_permissions
- documents
- document_versions
- document_types
- steps
- doc_type_steps
- file_names
- sp_files
- doc_version_roles
- doc_version_coauthors
- sequences
- app_config_values  (normalized; previously referred to as app_config)
- audit_logs         (normalized; previously referred to as audit_log)
- activities
- activity_owners
- processes
- sp_metadata_stage  (staging area; optional rename: sp_metadata_staging)

Notes
- Column prefixes remain as previously specified (e.g., `us_id`, `ro_id`, `pe_id`, `do_id`, `dv_id`, `dt_id`, `st_id`, `fn_id`, `sf_id`, etc.).
- Optional FKs on document_versions follow the same convention: `dv_ay_id` (activities), `dv_pr_id` (processes).
- Apply global timestamps: `created_at timestamptz DEFAULT now()`, `updated_at timestamptz DEFAULT now()` and an `updated_at` trigger.

Renames from earlier drafts
- app_config  app_config_values (keep column prefixes as documented).
- audit_log  audit_logs.

## 16) Workflow model (workflows, workflow_steps, dt_wf_id)

Purpose: introduce reusable workflows with ordered steps and link each document type to a workflow.

### 16.1 Tables

- workflows
  - `wf_id` (PK)
  - `wf_name` text UNIQUE NOT NULL
  - `wf_description` text
  - `wf_active` boolean DEFAULT true
  - `created_at` timestamptz DEFAULT now(), `updated_at` timestamptz DEFAULT now()

- workflow_steps (ordered steps per workflow)
  - `wfs_id` (PK)
  - `wfs_wf_id` FKworkflows.wf_id NOT NULL
  - `wfs_st_id` FKsteps.st_id NOT NULL
  - `wfs_order` integer NOT NULL
  - `created_at` timestamptz DEFAULT now(), `updated_at` timestamptz DEFAULT now()
  - Constraints: UNIQUE(`wfs_wf_id`, `wfs_st_id`), UNIQUE(`wfs_wf_id`, `wfs_order`)

- document_types (link to a workflow)
  - add `dt_wf_id` FKworkflows.wf_id NULLABLE

### 16.2 Deprecation of doc_type_steps and migration path

- Deprecated: `doc_type_steps` (typestep join). Use `workflows` + `workflow_steps` instead.
- Migration plan:
  1) Create `workflows` and `workflow_steps` from existing `doc_type_steps` (one workflow per `dt_id`, or consolidate identical sequences across types).
  2) Populate `document_types.dt_wf_id` for each type.
  3) Remove or archive `doc_type_steps` after validation. Optionally provide a compatibility view selecting from `workflow_steps` where `wf_id = document_types.dt_wf_id`.

### 16.3 ERD updates

- Add entities: `workflows` and `workflow_steps`.
- Add relation: `document_types.dt_wf_id`  `workflows.wf_id`.
- Add relations: `workflow_steps.wfs_wf_id`  `workflows.wf_id`, `workflow_steps.wfs_st_id`  `steps.st_id`.
- Keep `steps` catalog as-is; only ordering and assignment move to `workflow_steps`.
- Action: update `data/EDMS_ERD_New.png` (and PlantUML if applicable) to reflect these relationships.

### 16.4 Runtime tracking options (current step vs. transition history)

Two complementary approaches for operational tracking of a document version through a workflow:

- Current step on version (simpler)
  - Columns on `document_versions`: `dv_current_st_id` (FKsteps.st_id), `dv_current_started_at` (timestamptz), `dv_current_assignee_us_id` (FKusers.us_id, optional).
  - Pros: simple queries, minimal tables. Cons: no detailed history.

- Full workflow instance with transition history (richer audit)
  - workflow_instances
    - `wi_id` (PK), `wi_dv_id` FKdocument_versions.dv_id, `wi_wf_id` FKworkflows.wf_id, `wi_started_at`, `wi_ended_at` NULL, `wi_status` (e.g., active|completed|cancelled), `created_at`, `updated_at`.
  - workflow_transitions
    - `wt_id` (PK), `wt_wi_id` FKworkflow_instances.wi_id, `wt_from_st_id` FKsteps.st_id NULL, `wt_to_st_id` FKsteps.st_id, `wt_performed_by_us_id` FKusers.us_id, `wt_performed_at` timestamptz, `wt_decision` (approve/reject/escalate/advance), `wt_comment` text, `created_at`, `updated_at`.
  - Pros: complete history, analytics, and robust audits. Cons: more tables and logic.

Recommendation: start with the full history model for auditability. You can still expose the current step as a view over the latest transition per `wi_id`.

## 17) Canonical EDMS core schema (pruned)

This section enumerates the definitive core tables to keep in PostgreSQL and the elements to deprecate or keep as staging only.

### 17.1 Keep (core, canonical)
- users, roles, permissions, user_roles, role_permissions
- documents, document_versions
- document_types, steps
- workflows, workflow_steps, document_types.dt_wf_id
- workflow_instances, workflow_transitions (runtime tracking)
- file_names, sp_files
- doc_version_roles, doc_version_coauthors
- sequences
- app_config_values
- audit_logs
- activities, activity_owners
- processes

All tables include `created_at` and `updated_at` with a BEFORE UPDATE trigger to refresh `updated_at`.

### 17.2 Staging/compatibility only (not core)
- draft_metadata, published_metadata, expired_metadata (use `document_versions` + status)
- draft_metadata_roles (use `doc_version_roles`)
- draft_coauthors (use `doc_version_coauthors`)
- document_type_steps (replaced by `workflows` + `workflow_steps` and `document_types.dt_wf_id`)

### 17.3 Deprecated/omit in core (unless explicitly required)
- approval_workflow, approval_steps, document_types_workflow (older model  replaced by `workflows`/`workflow_steps`)
- departments, tags, document_tags, approvers, document_templates (not in current EDMS scope; reintroduce only with clear acceptance criteria)

## 18) Schema updates: document-level activity/process and doc_version_participants

- Document-level associations
  - Each document has exactly one activity and one process.
  - documents: add `do_ay_id` FKactivities.ay_id and `do_pr_id` FKprocesses.pr_id.
  - Remove version-level text fields for process/activity; filtering should use document-level FKs.

- Consolidated participants per version
  - Replace `doc_version_roles` and `doc_version_coauthors` with `doc_version_participants`:
    - `dvp_id` (PK), `dvp_dv_id` FKdocument_versions.dv_id, `dvp_us_id` FKusers.us_id,
      `dvp_role` enum(Approver|Writer|QA_Reviewer|Reviewer|Coauthor), optional `dvp_display_name`, `dvp_sort_order`, `dvp_status`, `dvp_coauthor_at`.
    - Unique(dvp_dv_id, dvp_us_id, dvp_role). Timestamps on all rows.

- Indices/constraints
  - document_versions: UNIQUE(dv_do_id, dv_version); UNIQUE(dv_do_id) WHERE dv_status='published'.
  - documents: index(do_ay_id), index(do_pr_id) for filtering.

## 19) Suppression des relations de r�les sur documents/versions (RBAC only)

- D�cision
  - Aucune table de r�les au niveau documents ou versions (ex. `doc_version_roles`, `doc_version_coauthors`, `doc_version_participants`) dans le mod�le c�ur.
  - Les r�les sont exclusivement g�r�s par le RBAC (users/roles/permissions) pour le contr�le dacc�s.
  - Les interactions m�tier (qui r�vise/qui approuve) sont trac�es via le runtime workflow: `workflow_instances` et surtout `workflow_transitions` (`performed_by_us_id`, `decision`, `comment`).

- Impacts
  - ERD mis � jour: suppression de toute entit�/lien de r�les par document/version; conservation de `documents.do_ay_id` et `documents.do_pr_id`.
  - Donn�es sources (SharePoint) de type Approver/Writer/QA Reviewer/Reviewer/Coauthor: ne sont pas normalis�es en tables c�urs.

- Migration (options)
  - Option A (recommand�e): convertir ces champs historiques en transitions initiales dans `workflow_transitions` pour conserver une tra�abilit� chronologique.
  - Option B: conserver ces champs uniquement dans `audit_logs.migration_data` sans structure relationnelle.

- Rappels
  - Le RBAC g�re qui PEUT faire une action; le workflow runtime trace qui A FAIT quelle action et quand.

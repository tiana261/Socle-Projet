# EDMS – SharePoint Lists to PostgreSQL Schema (Consolidated)

This document consolidates the schema for the EDMS metadata store derived from SharePoint lists and libraries. It reflects the latest decisions:

- No role relations at document/version level. Roles are only for RBAC (access control). Participation is tracked via workflow runtime (`workflow_transitions`).
- A document is linked to exactly one activity and one process at the document level.
- Documents file embeds metadata columns imported from SharePoint (prefixed with `doc_`).
- Normalized reference tables exist for activities (`act_*`), processes (`pro_*`), document types, and sequences (`sq_*`).
- Global timestamps: use `created_at timestamptz DEFAULT now()` and `updated_at timestamptz DEFAULT now()` with an automatic trigger updating `updated_at` on write.

---

## 1) Conventions

- Table names: snake_case, plural (e.g., `documents`, `activities`, `processes`).
- Column prefixes:
  - Documents: `doc_*`
  - Activities: `act_*`
  - Processes: `pro_*`
  - Sequences: `sq_*`
  - Workflow runtime: `wi_*` (instances), `wt_*` (transitions)
- Primary keys: UUIDs with `DEFAULT uuid_generate_v4()` unless otherwise specified.
- Foreign keys: explicit `REFERENCES` with matching types.
- No per-document/versions role tables.

### Tables actuellement disponibles (SQL présents)

Seules les tables disposant d’un fichier SQL dans `docs/sql-files` sont listées ci-dessous:

- Core documents
  - documents (documents.sql)
  - documents indexes (documents_indexes.sql)
  - document_types (document_types.sql)
  - document_files (document_files.sql)
  - document_lifecycle_history (document_lifecycle_history.sql)
  - document_metadata (document_metadata.sql)
  - document_step_assignments (document_step_assignments.sql)
  - document_version_links (document_version_links.sql)
  - sharepoint_folders (sharepoint_folders.sql)
  - file_names (file_names.sql)
  - document_workflow_log (document_workflow_log.sql)

- Taxonomie & workflow
  - steps (steps.sql)
  - workflows (workflows.sql)
  - step_workflows (step_workflows.sql)

- Référentiels métier
  - activities (activities.sql)
  - processes (processes.sql)
  - sequences (sequences.sql)
  - activity_owners (activity_owners.sql)

- RBAC et utilisateurs
  - users (users.sql)
  - roles (roles.sql)
  - permissions (permissions.sql)
  - user_roles (user_roles.sql)
  - role_permissions (role_permissions.sql)

- Logs & notifications (présents sous forme de SQL)
  - audit_logs (audit_logs.sql)
  - file_access_logs (file_access_logs.sql)
  - email_templates (email_templates .sql)
  - notification_logs (notification_logs .sql)

---

## 2) RBAC (access control)

RBAC is out of the document metadata domain but included here for completeness. Roles here govern permissions only; they are not used to store who approved/reviewed a specific document version.

- users (see `docs/sql-files/users.sql`)
- roles (see `docs/sql-files/roles.sql`)
- permissions (see `docs/sql-files/permissions.sql`)
- user_roles (see `docs/sql-files/user_roles.sql`)
- role_permissions (see `docs/sql-files/role_permissions.sql`)

Notes
- Do not model approvers/reviewers/co-authors as document relations. Use workflow runtime audit instead.

---

## 3) Document taxonomy and workflow model

- document_types (see `docs/sql-files/document_types.sql`)
  - PK: `doc_type_id UUID`
  - Typical columns: `doc_type_code` (unique), `doc_type_name`, `wfl_id` (FK to `workflows`), configuration fields.

- steps (see `docs/sql-files/steps.sql`)
  - PK: `step_id` or `st_id` depending on file; store step name and order.

- workflows, workflow_steps (see `docs/sql-files/workflows.sql`, `docs/sql-files/step_workflows.sql`)
  - `workflows` (PK `wfl_id`), active flag.
  - `workflow_steps` joins a workflow to ordered steps.

Runtime tracking (DDL below in section 7):
- `workflow_instances (wi_*)` and `workflow_transitions (wt_*)` give full audit of actions (who/when/decision/comment).

---

## 4) Activities and Processes

Definitions reflect your latest files.

- activities (see `docs/sql-files/activities.sql`)
```sql
CREATE TABLE activities (
    act_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    act_name TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

- processes (see `docs/sql-files/processes.sql`)
```sql
CREATE TABLE processes (
    pro_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pro_name TEXT NOT NULL,
    pro_code TEXT UNIQUE,
    pro_active BOOLEAN DEFAULT TRUE,
    pro_owner_us_id UUID NULL REFERENCES users(user_id),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_processes_name ON processes(pro_name);
CREATE INDEX IF NOT EXISTS idx_processes_code ON processes(pro_code);
```

Optionnel (non créé à ce stade, à ajouter si besoin de gouvernance):
- activity_owners
  - `ayo_id` PK, `ayo_act_id` → activities.act_id, `ayo_us_id` → users.user_id, UNIQUE(ayo_act_id, ayo_us_id)

---

## 5) Sequences (numbering)

- sequences (see `docs/sql-files/sequences.sql`)
```sql
CREATE TABLE sequences (
    sq_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sq_next_value INTEGER NOT NULL,
    sq_prefix TEXT UNIQUE NOT NULL,
    sq_dt_id UUID NULL REFERENCES document_types(doc_type_id),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_sequences_doc_type_prefix ON sequences(sq_dt_id, sq_prefix);
```

---

## 6) Documents (metadata + associations)

Current definition (see `docs/sql-files/documents.sql`) with SharePoint-imported metadata embedded under `doc_*`.

```sql
CREATE TABLE documents (
    -- Identifiants
    doc_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    doc_document_root_id VARCHAR(100) NOT NULL,        -- Ex: "SOP-014"
    doc_version_number INTEGER NOT NULL,
    doc_code VARCHAR(50) GENERATED ALWAYS AS (doc_document_root_id || '-v' || doc_version_number) STORED,

    -- Informations générales
    doc_name VARCHAR(500) NOT NULL,
    doc_type_id UUID NOT NULL REFERENCES document_types(doc_type_id),

    -- État du cycle de vie (DRAFT/PUBLISHED/EXPIRED)
    doc_lifecycle_state VARCHAR(20) NOT NULL
        CHECK (doc_lifecycle_state IN ('DRAFT', 'PUBLISHED', 'EXPIRED', 'ARCHIVED')),

    -- Statut du workflow (différent du cycle de vie)
    doc_workflow_status VARCHAR(50) DEFAULT 'draft'
        CHECK (doc_workflow_status IN ('draft', 'in_review', 'approved', 'rejected')),
    current_workflow_step_id UUID REFERENCES steps(step_id),

    -- Dates importantes
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    doc_created_by_user_id UUID REFERENCES users(user_id),
    published_at TIMESTAMP WITH TIME ZONE,
    doc_published_by_user_id UUID REFERENCES users(user_id),
    expired_at TIMESTAMP WITH TIME ZONE,
    doc_expired_by_user_id UUID REFERENCES users(user_id),

    -- Fichiers SharePoint (chemin de base)
    doc_sharepoint_folder_path VARCHAR(500),            -- Ex: "DRAFT_FOLDER/SOP-014/v4"
    doc_sharepoint_site_id VARCHAR(100),

    -- Colonnes importées depuis les métadonnées (draft_metadata)
    doc_title text NOT NULL,
    doc_description text NOT NULL,
    doc_meta_document_code text,
    doc_meta_global_status text,
    doc_meta_effective_date timestamptz,
    doc_meta_expiration_date timestamptz,
    doc_file_names_id integer REFERENCES file_names(id),
    doc_meta_version integer,
    doc_meta_tamper_warning boolean,
    doc_meta_related_documents jsonb,
    doc_file_id integer,
    doc_meta_document_type_id integer REFERENCES document_types(id),
    doc_meta_description text,
    doc_meta_writting_at timestamptz,
    doc_old_id text,
    doc_meta_writer_date timestamptz,
    doc_adate_raw text,
    doc_revdate_raw text,
    doc_keywords text,
    
    doc_qc_date text,
    doc_meta_resp_cancel text,
    doc_meta_co_authors text,

    -- Association document -> activity/process
    doc_act_id UUID REFERENCES activities(act_id),
    doc_pro_id UUID REFERENCES processes(pro_id),

    -- Contraintes
    UNIQUE(doc_document_root_id, doc_version_number),

    -- Index (DDL séparé)
    INDEX idx_document_root (doc_document_root_id),
    INDEX idx_lifecycle_state (doc_lifecycle_state),
    INDEX idx_workflow_status (doc_workflow_status)
);
```

Indexes for filtering by activity/process (see `docs/sql-files/documents_indexes.sql`):
```sql
CREATE INDEX IF NOT EXISTS idx_documents_do_ay_id ON documents(doc_act_id);
CREATE INDEX IF NOT EXISTS idx_documents_do_pr_id ON documents(doc_pro_id);
```

Notes
- Cohérence des types: `doc_meta_document_type_id` et `doc_file_names_id` référencent des tables non uniformisées dans les SQL actuels.
  - `document_types` a `doc_type_id UUID` (pas `id INTEGER`). Si vous souhaitez maintenir une FK, adapter le type et la référence ou conserver ces champs comme “ingestion/raw”.
  - `file_names` est maintenant défini dans `docs/sql-files/file_names.sql`.
- Rappel: pas de tables de rôles par document/version. La participation est auditée via `workflow_transitions`.

---

## 7) Workflow runtime (non inclus ici)

Les tables de runtime (instances, transitions) ne sont pas listées ici car aucun fichier SQL correspondant n'est présent dans `docs/sql-files` pour l'instant. Le workflow est néanmoins pris en compte via:

- `workflows.sql`, `steps.sql`, `step_workflows.sql` pour la définition statique des workflows.
- À créer plus tard: tables d'exécution (instances et transitions) pour tracer « qui fait quoi et quand » (décision, commentaire, timestamps). Lorsque vous ajouterez les fichiers SQL, nous intégrerons leur DDL et leur index dans ce README.

---

## 8) Tables non incluses (explications)

Des colonnes d’ingestion référencent des tables qui n’ont pas encore de fichier SQL dans `docs/sql-files`. Elles ne sont donc pas listées avec DDL ici. Explications:

- sp_files: identifiants/URLs SharePoint par fichier. À créer si vous avez besoin de référencer précisément la source SharePoint.

---

## 9) Indices et contraintes – récapitulatif

- documents
  - UNIQUE(doc_document_root_id, doc_version_number)
  - Index: `doc_document_root_id`, `doc_lifecycle_state`, `doc_workflow_status`, `doc_act_id`, `doc_pro_id`
- processes
  - UNIQUE(pro_code), Index: `pro_name`, `pro_code`
- activities
  - UNIQUE(act_name)
- sequences
  - UNIQUE(sq_prefix), Index composite (`sq_dt_id`, `sq_prefix`)
 - file_names
  - Index: `name`
 - activity_owners
  - UNIQUE(ayo_act_id, ayo_us_id)
  

---

## 10) Ingestion SharePoint – bonnes pratiques

- Ne pas utiliser les IDs SharePoint comme clés métiers. Conservez-les en staging ou dans l’audit si nécessaire.
- Normaliser emails (trim, lowercase) pour les correspondances d’utilisateurs.
- Créer les `users` à la volée (par email) ou passer par une table de staging selon votre politique d’identité.
- Ne pas dupliquer les documents entre listes/bibliothèques SharePoint; centraliser l’identité dans `documents`.
- Respecter la règle: pas de relations de rôles par document/version. Utiliser le workflow runtime pour l’historique.
- Appliquer le trigger `updated_at` partout et éviter la mise à jour manuelle.

---

## 11) Points à valider / décisions ouvertes

- `file_names` n’existe pas encore en SQL – la proposition ci-dessus vous convient-elle ?
- Souhaitez-vous retirer les colonnes d’ingestion `doc_*` qui dupliquent des FKs normalisées (p.ex. `doc_process` vs `doc_pro_id`) après migration ?
- Souhaitez-vous une table `document_versions` séparée ou conserver l’approche courante (version intégrée dans `documents` via `doc_version_number` et `doc_lifecycle_state`) ?

---

## 12) Historique des décisions clés

- Suppression de toute relation de rôles au niveau documents/versions. RBAC uniquement pour le contrôle d’accès; participation tracée via `workflow_transitions`.
- Déplacement des liens activité/processus au niveau `documents` (colonnes `doc_act_id`, `doc_pro_id`).
- Conventions de nommage harmonisées: `doc_*`, `act_*`, `pro_*`, `sq_*`.

# Implementation Review and Migration Plan

**Review date:** 2026-12-20

**Repository reviewed:** `joao-jordy/gestar.me`, branch `main`

**Purpose:** Give maintainers and coding agents a sequenced, testable migration plan. Each work package is intentionally narrow enough to implement and review independently.

## Executive assessment

This repository is a JHipster blueprint and customization overlay, not a complete, buildable application. The checked-in files describe a JHipster 6.9.1 monolith and preserve its domain model, selected Angular screens, translations, catalog CSVs, and generation/deployment scripts. The generated Java application, Angular workspace, Maven wrapper, dependency manifests, and test suites are absent. Therefore this is a source-level review of the blueprint and overlay; it cannot establish the behavior or security of a generated or deployed instance.

The right modernization is a **well-tested modular monolith**, not a microservice rewrite. Keep the existing Java/Spring, Angular, and PostgreSQL direction unless product discovery establishes a concrete reason to replace it. First make the application reproducible and safe to change; then migrate the data model and runtime deliberately. Do not run the current generation script as a migration mechanism.

**Release gate:** Do not use this blueprint as evidence that a production deployment is safe. If a generated or deployed instance reuses the committed JWT key or exposes the documented default accounts, isolate it from real patient data, rotate/revoke credentials, and verify server-side authorization before proceeding.

## Review findings

| ID | Priority | Finding and evidence | Consequence |
| --- | --- | --- | --- |
| R1 | Blocker | The tracked tree has no generated `src/`, `pom.xml`, `mvnw`, `package.json`, Angular workspace, or tests. `.yo-rc.json` records JHipster 6.9.1 (`.yo-rc.json:6`); the README also documents that this is a blueprint. | A clean checkout cannot build or run the application, and runtime/API claims cannot be independently verified. Generated output can drift from the JDL and overlay. |
| R2 | Critical | `update-project.sh` deletes generated folders, commits and pushes changes to `master`, then runs `git reset --hard` and `git clean -fd` (`update-project.sh:13-41`). It has no fail-fast guard and invokes an unpinned global `jhipster`. | A routine regeneration can destroy uncommitted work, publish changes unexpectedly, target the wrong branch, and leave a partially generated workspace after errors. |
| R3 | Critical if reused | `.yo-rc.json:24` contains a committed JWT signing key. The home-page overlay advertises `admin/admin` and `user/user` (`custom/src/main/webapp/app/home/home.component.html:23-25`), and the translations repeat the default-account text. | Treat the key as compromised for any environment that used it. Default credentials must not be enabled or advertised in production. The generated backend is absent, so actual production use is unknown. |
| R4 | High | The JDL has contradictory and restrictive relationships: `Gestante`–`Gestacao` and `Gestante`–`Bebe` are one-to-one, `Gestacao`–`Bebe` is both one-to-one and many-to-many, and `AvaliacaoDaGestacao`–`Gestacao` is one-to-one (`jhipster-jdl.jh:208-222`, `225-231`). Birth records also use one-to-one links to reusable hospitals, doulas, and clinicians. | Repeat pregnancies, multiple assessments, multiple newborns, and reuse of care providers/venues are not represented consistently. Existing data needs a deliberate backfill before cardinalities change. |
| R5 | High | The UI exposes the Gestante route to any authenticated user but gates most other clinical routes behind `ROLE_ADMIN` (`custom/src/main/webapp/app/layouts/navbar/navbar.component.html:25-56`). Intended business roles in `docs/use-case-gestarme.txt` are not implemented as named roles. | Staff workflows do not match the product use cases. A hidden menu is not an API access-control boundary; server-side authorization for generated endpoints must be verified before real data is used. |
| R6 | High | The domain contains sensitive identity and health data. The tracked sources describe JWT authentication and platform audit features, but there is no generated security configuration to inspect and no documented per-record authorization, field-change audit, retention, or recovery implementation. | Privacy and operational controls are unproven. Establish access policy, auditability, retention, backup/restore, and incident procedures before data cutover; do not infer compliance from framework defaults. |
| R7 | Medium | CPF, phone, and CEP constraints are character-length checks, not format/check-digit validation (`jhipster-jdl.jh:5-20`; `custom/src/main/webapp/app/entities/gestante/gestante-update.component.ts:46-61`). Apgar is a free-form string, and measurements use floating-point values without explicit ranges/units beyond field names (`jhipster-jdl.jh:25-34`). | Invalid or ambiguous clinical/identity data can be stored. Validation must be enforced on the server as well as in the UI, with agreed Brazilian formats and clinical bounds. |
| R8 | Medium | `setup-default-data.sh` edits generated Liquibase XML using a long, manually enumerated set of `find`/`sed` commands. The generated changelogs are not checked in, and `custom/` includes inactive backups and legacy copies. | Catalog additions can be silently omitted or script edits can miss generated changesets. Overlay intent is harder to distinguish from stale files. |
| R9 | Medium | `deploy-project.sh` builds with `-DskipTests` and deploys a wildcard JAR to a hard-coded Heroku app (`deploy-project.sh:3-5`). No CI workflow or generated tests are tracked. | There is no repository-level evidence that tests, migration checks, or a release artifact are validated before deployment. |

### Review boundaries

- The role and data-protection findings above are design and verification gaps, not a claim that an untracked generated API is exploitable.
- The committed key is a release blocker **if** it was used to sign tokens in any real environment. Rotate it and invalidate affected tokens; do not copy it into a new deployment.
- The README contains useful domain analysis and documents several of these limitations. This plan adds an implementation sequence and acceptance checks; it does not replace clinical, privacy, or legal review.

## Recommended target (version snapshot)

As of the review date, a current compatible direction is:

| Concern | Target / rule |
| --- | --- |
| Architecture | Java/Spring modular monolith with a versioned REST API; PostgreSQL as the only production database |
| Generator baseline | JHipster 9.5.0 as a **pinned scaffolding tool**, not a runtime dependency. Its 2026-12-04 release is described upstream as the last planned JHipster 9 release; confirm its maintenance status before adopting it as a long-lived generator. Commit generated application source so builds do not depend on implicit regeneration. |
| Backend | Spring Boot 4.2.x; Java 25 LTS after proving the chosen JHipster templates, build plugins, and runtime support it |
| Frontend | Angular 22.x, with TypeScript selected from Angular's compatibility table; use a supported Node LTS. JHipster 9.5's generated dependency baseline reports Angular 22.3 and Node 24.23.0. Pin the version actually used in CI and local development. |
| Data | PostgreSQL 18.x, on the latest supported minor at implementation time |
| Build | Maven wrapper and npm lockfile committed; exact JHipster CLI version pinned for generation |
| Deployment | One documented, reproducible deployment path with external secrets, managed PostgreSQL, health checks, tested backups, and no credentials in source |

These are version **lines**, not permission to blindly upgrade every patch release. Resolve the latest supported patch versions and generator/framework compatibility when each migration begins. JHipster 9.5 is recent but has a limited stated release horizon; keep generated code and business logic reviewable without depending on future generator releases.

**Why keep a monolith:** the current product is one cohesive workflow with a small number of domain aggregates and a relational data model. Splitting it into services would add deployment, network, authorization, and data-consistency costs before the repository shows a need for independent scaling or ownership.

### LGPD inventory for the fields in this repository

This is an engineering inventory to take to the controller and privacy/legal reviewer, not a legal classification or decision on the applicable legal basis. Under the LGPD, CPF, RG, contact details, and address are personal data but are not automatically in the statutory sensitive-data list; health information is sensitive data. Context and linkage can raise the risk of any field. Pregnancy records, when linked to an identifiable person, reveal health information and must be treated as sensitive. The statutory bases in Articles 7 and 11 differ: do not assume consent is the right basis, or infer a health-care basis from the product's purpose. The controller must document the specific purpose, applicable basis for each operation, transparency notice, recipients/processors, and retention.

| Data in the JDL or application | LGPD handling classification for design | Purpose and minimization questions | Minimum technical and operational controls |
| --- | --- | --- | --- |
| Gestante name, date of birth, CPF, RG | Direct identifiers/personal data; CPF/RG are high-impact identifiers, not automatically sensitive data by statutory category | Is each identifier required to identify, match, or deliver care? Do not use CPF/RG as username, URL, log key, or analytics dimension. Confirm whether RG is necessary if CPF is sufficient. | Restrict full values to staff who need identity matching; mask in lists and support tools; prevent search-engine/index exposure; redact from logs, traces, URLs, and error reports; encrypt transport, storage, and backups. |
| Email, mobile, landline, address, CEP, city, UF | Contact/location personal data; can create physical-safety and re-identification risk | Collect only channels and address components needed for the documented workflow. Revisit the mandatory CEP/city rules and address max lengths; do not require optional address details without a purpose. | Limit display/export; do not disclose in generic notifications; restrict exports; record and review access to bulk downloads. |
| Gestante birth date, marital status, education, profession, occupation | Personal and potentially profiling/enabling data; not automatically statutory sensitive data | Keep only fields needed for care or an explicitly approved administrative purpose. Do not repurpose socioeconomic attributes for eligibility, marketing, or automated decisions without separate assessment. | Restrict access to users with an operational need; suppress from routine logs/metrics; document downstream use and recipients. |
| Gestante/baby blood type, health plan, medical history/antecedents, pregnancy dates, assessments, observations, complications | Sensitive personal data when health-related and linked to an identifiable person; free-text notes may contain more data than intended | Define the clinical/operational purpose and authorized roles for each field. Avoid collecting diagnoses or narrative details beyond the intended record. Avoid copying a relative's name or identifiers into family-history notes unless necessary and approved. | Strong backend authorization; encrypted connections, database, backups, and exports; strict audit of access and changes; short-lived, access-controlled exports; no sensitive field values in application logs, traces, analytics, or prompts. |
| Baby/newborn name, sex, gestational age, weight, height, Apgar, Capurro, newborn observations and care aspects | Personal data about the child; much of the record is health data and therefore sensitive. The LGPD's child/adolescent best-interest principle applies. | Define why each measure is collected, who may access it, and how the record is handled if a child later exercises rights. Avoid treating the newborn as a mere field of the adult's record. | Separate newborn record authorization from general gestante lookup; apply the best-interest principle; tightly limit exports and secondary use; include child-record handling in rights, retention, and incident procedures. |
| Antecedents and degree of kinship of relatives | May be sensitive health data about identifiable/identifiable-by-context third parties, in addition to the pregnant person's data | Record only the condition and relationship needed for the assessment; do not add relative names or contact data by default. Assess whether the relative can be identified from the combination of relationship, family, and context. | Treat as sensitive; limit to clinical roles; avoid notes that identify relatives; include indirect third-party data in access, correction, disclosure, and retention review. |
| Birth date/time, route, duration, hospital, position, doula/clinician, complications and cesarean indications | Personal data; the care event and indications are sensitive health information. Staff names/contact details are separate personal data. | Keep event information for the approved care/quality purpose. Separate any optional quality analytics from direct identifiers, with an approved de-identification method and no assumption that pseudonymized data is anonymous. | Restrict clinical record access; least-privilege staff administration; audit viewing and changes where proportionate; use de-identified aggregates for quality reports; avoid identifying staff or patients in telemetry. |
| Login, role, access history, audit events, IP/device/security data | Personal data and security metadata; may become sensitive when linked to clinical access or reveal care activity | Collect only what is needed for authentication, accountability, and security. Define retention per event type, prohibit audit logs from becoming shadow clinical notes, and restrict administrator access. | MFA for privileged users where supported; short-lived credentials/tokens; protected, tamper-resistant logs; no passwords, JWTs, request bodies, CPF, or health notes in logs; monitor access to audit stores. |
| Reference catalogs (profession, specialty, UF, kinship, clinical vocabularies) | Generally not personal data by themselves; linked usage records may reveal sensitive context | Keep catalog rows separate from a person's record; avoid placing real patient/staff data in catalog descriptions or seed fixtures. | Public catalog data can have ordinary integrity controls; any linked usage must inherit the record's access protections. |

For every field and workflow, record: controller and processor, data subject(s), purpose, legal basis (Article 7 or Article 11 as applicable), source, recipients, storage location, retention trigger, deletion/anonymization behavior, and whether it is disclosed or used for analytics. Do not mark the existing JDL's `required` fields as legally or clinically necessary without this review.

Because this product combines direct identifiers, pregnancy and health information, family-history data, and newborn/child data, the controller should perform and document a risk assessment and decide whether a RIPD is required or prudent before live use. Apply purpose limitation, adequacy, necessity, transparency, security, prevention, and accountability to each processing purpose; do not treat a server region or a cloud provider's certifications as proof of compliance. Document processor terms and sub-processors, access and data-subject request handling, and an incident response workflow. Under the ANPD incident regulation, incidents meeting the relevant-risk threshold require controller assessment and may trigger communication to the ANPD and affected subjects; assign an accountable responder and retain incident records as required by the regulation.

## Budget-first hosting strategy

**Assessment:** Starting with serverless compute and moving to dedicated compute later is a sound option for a small, intermittent workload, provided the application is containerized and stateless. It is not a guarantee of a near-zero monthly bill: the relational database, backups, logs, network egress, and support/operations can cost more than an idle web container. For this system, optimize for low fixed cost without making the patient-data store ephemeral.

### Suggested path

Use an OCI/Docker image for the Spring Boot monolith, serve the Angular build from the same application initially, and keep PostgreSQL as a separate persistent service. Avoid provider-specific business logic and serverless function decomposition. Treat "dedicated" first as a reserved/always-on application environment; move the database only if there is a separate, justified need.

| Stage | Runtime and data | Cost / operational intent | Gate to advance |
| --- | --- | --- | --- |
| 0. Local and CI | Containerized app; disposable PostgreSQL for tests | No production cloud resources. Build the image once in CI and publish it by immutable digest. | Reproducible build, tests, migration checks, and secrets externalized. |
| 1. Private pilot | One Cloud Run service, request-based billing and scale-to-zero; one small managed PostgreSQL instance; both in `southamerica-east1` (São Paulo), subject to region/product availability and data-controller approval. Synthetic data only until WP-4 controls are complete. | Low idle compute cost and little server administration. Expect a persistent database cost floor; estimate the complete bill with the provider calculator, not just the app line item. | Measured memory/startup, connection-pool sizing, backup/restore rehearsal, security review, and a tested monthly spend alert. |
| 2. Controlled live use | Same image and database; Cloud Run minimum instances may be set to one if cold starts or availability are unacceptable. Enable approved access controls, audit, backups/PITR, monitoring, and incident procedures before real records. | Spend rises to trade scale-to-zero for predictable responsiveness and availability. Choose database HA and recovery objectives with the data owner; do not assume the cheapest dev-sized database is fit for clinical operations. | Successful live-like load, recovery, authorization, and operational exercises; documented owner-approved RPO/RTO and budget. |
| 3. Reserved/dedicated app capacity | Run the same image on a reserved Compute Engine VM or managed instance group; keep the managed PostgreSQL database initially. A separate GCP project/VPC can provide stronger environment isolation without changing the app runtime. | Predictable app capacity and control, at the price of paying while idle and owning patching, deployment, monitoring, and host recovery. | Demonstrated reason: sustained utilization, predictable latency, contractual isolation, or cost analysis showing reserved compute is better. |
| 4. Dedicated platform, only if justified | Consider GKE Autopilot/standard or a dedicated environment only when there is a real multi-service, isolation, networking, or platform-team requirement. Migrate PostgreSQL separately, with rehearsed replication or backup/restore. | More control and potential scale, but higher baseline cost and operational complexity. Kubernetes is not the automatic next step from a small monolith. | A measured capacity/availability requirement and a staffed operations model justify platform overhead. |

### Practical constraints and safeguards

- **The database does not scale to zero with the app.** Cloud Run's free allowance and request-based billing can make low-traffic compute inexpensive, but Cloud SQL charges for provisioned database capacity and storage. Include backups/PITR, egress, logging, Artifact Registry, networking, and any minimum app instances in the estimate. Prices and free-tier eligibility vary by region/account and change; validate at decision time.
- **Cold starts are a user-experience tradeoff.** A Spring Boot monolith may take appreciably longer to initialize than a small function. Measure cold-start and first-request latency using the actual container. For live staff workflows, keep a minimum instance if the measured delay is unacceptable; do not promise scale-to-zero as a production SLO.
- **Bound scale to protect PostgreSQL.** Configure a maximum instance count and a small Hikari connection pool per instance. Confirm `max instances × pool size` stays safely below database connection capacity, including overlapping revisions during deployment. Load-test and monitor connection saturation before raising either limit.
- **Keep service instances disposable.** Do not store uploads, exports, sessions, or durable state in the container filesystem or in-memory cache. Use external object storage where approved, managed secrets, stateless auth, and an externalized database URL. Do not rely on local Ehcache for shared correctness across instances.
- **Keep the container portable.** Use the same image, health endpoints, environment-variable contract, and migration process on Cloud Run and the later VM/container platform. Keep cloud connectors and IAM integration at the deployment boundary. A Cloud Run-to-GKE move is possible with standard images, but it is not operationally free.
- **Avoid deployment-time schema surprises.** Run migrations as an explicit, serialized release step with backup and rollback plan; do not have every autoscaled application instance race to migrate the database at startup.
- **Set budgets and alerting before deploying.** Add billing budgets/alerts, maximum scale, log-retention limits, and alerts for database storage/CPU/connections, egress, failed backups, and service errors. A budget alert is not necessarily a hard spending cap.
- **Data governance precedes real data.** Confirm the data controller's approved provider, region, access model, retention, backup, processor terms, and incident process. A Brazilian region can help with latency and residency planning but does not by itself establish LGPD compliance.
- **Do not put real records in the cost pilot by default.** Use synthetic data until the controller has approved the field-level inventory above, legal bases, processor terms, access model, retention, incident path, and proportionate safeguards. If a live pilot is authorized, start with the minimum required fields and named users; review access and spend frequently.
- **Do not move app and database at once.** The lowest-risk eventual transition is usually: deploy the same image to dedicated compute, route traffic after smoke tests, keep the existing managed database; later migrate PostgreSQL as its own project with consistency checks and a cutover/rollback rehearsal.

### Decision rule

Choose Cloud Run for the pilot if usage is intermittent, the team values low operations overhead, the measured cold-start is acceptable, and the complete monthly quote fits the budget. Prefer a small always-on VM or reserved application capacity from the outset if usage is continuously active, cold starts are unacceptable, or serverless networking/database charges erase the savings. In either case, keep PostgreSQL managed unless the organization can operate backups, patching, monitoring, recovery, and access controls reliably itself.

Do not set a fixed dollar forecast from this repository: it contains no traffic profile, database size, availability target, region approval, or budget. Before provisioning, estimate at least an idle month, expected month, and peak month from measured pilot traffic using the provider's current calculator, then compare the same assumptions against a VM and against one minimum Cloud Run instance.

## PWA: browser-first access with optional installation

**Assessment:** A Progressive Web App is a good usability enhancement if the requirement is “open a link, sign in, and use it without visiting an app store.” A PWA does not require users to install it: they can continue using the HTTPS website in the browser. Installation is an optional shortcut that adds a home-screen/app-launcher icon where supported. If users only need link-based access, make the responsive web application the deliverable and treat PWA installation as progressive enhancement, not a prerequisite.

### Recommended scope

- Make the signed-in workflows responsive and accessible on supported phone, tablet, and desktop sizes. Optimize first for fast load, readable forms, keyboard/screen-reader usability, and clear save/error states; these help users without installing anything.
- Add a web app manifest, appropriate icons, theme metadata, and a service worker only after the modern Angular app is reproducible. Serve over HTTPS. Keep installation optional and browser-driven; do not block access on an install prompt or imply that installation is supported identically on every browser/device.
- Make the first PWA release **online-only for patient records**. Cache only versioned static shell assets (HTML/JS/CSS/icons) needed to start the UI. Do not cache authenticated API responses, patient lists/details, health catalog selections linked to a person, form drafts, exports, or authentication tokens in Cache Storage, IndexedDB, localStorage, or sessionStorage.
- Configure Angular service-worker asset caching explicitly. Do not define API `dataGroups` for authenticated or health endpoints. Add server `Cache-Control: no-store` (and appropriate private response headers) for authenticated patient data and auth/session responses. Verify CDN/proxy behavior as well as browser service-worker behavior.
- On loss of connectivity, show an explicit offline state and disable or fail writes visibly; do not queue clinical changes for later replay. Never present stale patient data as current. A cached app shell is acceptable only if it cannot expose a previously authenticated record after logout or on a shared device.
- Review the current authentication design before release. Browser-accessible storage of long-lived JWTs increases exposure if script injection occurs; prefer a reviewed `HttpOnly`, `Secure`, `SameSite` cookie/BFF approach where compatible with the API, with CSRF defenses, or use short-lived tokens and a documented threat model. Do not place credentials or PHI in the manifest, URL, notification payload, browser storage, logs, or analytics.
- Do not add push notifications in the initial scope. If later requested, require a separate purpose/legal-basis and threat review, explicit user opt-in, unsubscribe/revocation, and generic lock-screen-safe text that never reveals a patient's name, pregnancy, appointment, result, or care detail.
- Plan service-worker update behavior. A PWA may serve a previously cached shell while checking for a new build; show a safe update/reload path, keep API contracts backward compatible during rollout, and do not deploy frontend/backend changes that make an open or cached client corrupt or mis-submit records.

### Acceptance checks

- A user can open the HTTPS link and complete the approved workflow without installing anything; an install prompt is optional and appears only where supported.
- Test browser/device coverage is explicit, including iOS Safari and Android Chrome if both are in scope; document limitations rather than promising uniform installation behavior.
- Automated/browser tests inspect Cache Storage, IndexedDB, Web Storage, browser network cache headers, and service-worker behavior before login, after login, after logout, offline, and across an app update. No patient response or credential remains in app-managed caches.
- Offline mode clearly says records are unavailable and does not permit edits or silently queue requests. Reconnection does not replay stale mutations.
- A manual shared-device test verifies logout and account switching do not reveal prior patient content through back navigation, app shell, browser storage, or cached API responses.

**When to defer PWA installation features:** If the team has not yet implemented the WP-4 access controls and storage protections, ship a responsive HTTPS web app without service-worker caching. The no-install user benefit is already achieved; adding an installable shell does not require enabling offline storage.

### Upstream version references

- [JHipster 9.5.0 release](https://www.jhipster.tech/2026/12/04/jhipster-release-9.5.0.html) — Spring Boot 4.2 and generated dependency updates.
- [Angular release and support policy](https://angular.dev/reference/releases) and [Angular version compatibility](https://angular.dev/reference/versions).
- [Angular service-worker setup](https://angular.dev/ecosystem/service-workers/getting-started) and [service-worker cache configuration](https://angular.dev/ecosystem/service-workers/config).
- [MDN: making PWAs installable](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) — HTTPS and browser-dependent install behavior.
- [OWASP browser storage testing guidance](https://github.com/OWASP/www-project-web-security-testing-guide/blob/master/latest/4-Web_Application_Security_Testing/11-Client-side/12-Browser_Storage.md).
- [Node.js release status](https://nodejs.org/en/about/previous-releases).
- [Oracle Java support roadmap](https://www.oracle.com/java/technologies/java-se-support-roadmap.html).
- [PostgreSQL versioning policy](https://www.postgresql.org/support/versioning/).
- [Cloud Run pricing](https://cloud.google.com/run/pricing) and [Cloud Run locations](https://docs.cloud.google.com/run/docs/locations).
- [Cloud SQL pricing](https://cloud.google.com/sql/pricing), [Cloud Run to PostgreSQL connection guidance](https://docs.cloud.google.com/sql/docs/postgres/connect-run), and [point-in-time recovery](https://docs.cloud.google.com/sql/docs/postgres/backup-recovery/configure-pitr).
- [Cloud Run to GKE migration guidance](https://docs.cloud.google.com/run/docs/migrate/to-gke) — useful for portability expectations, not a recommendation to adopt Kubernetes by default.
- [Brazilian General Data Protection Law (LGPD), Law 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).
- [ANPD security guide for small-scale processing agents](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte), [RIPD guidance](https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/relatorio-de-impacto-a-protecao-de-dados-pessoais-ripd), and [security incident regulation announcement](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-aprova-o-regulamento-de-comunicacao-de-incidente-de-seguranca).

## Migration execution rules

These rules apply to every work package below.

1. Work from a clean branch and make one work package per pull request. Never run the existing `update-project.sh`.
2. Read this plan and the relevant sections of `README.md` first. Do not infer backend behavior from the Angular menu or JDL alone.
3. Keep each PR small, list files intentionally changed, and update this plan's checkboxes only when the acceptance criteria are met.
4. Never use real patient information in fixtures, screenshots, logs, test output, or prompts. Use synthetic data.
5. Do not invent clinical rules, role permissions, retention periods, or migration mappings. Record unresolved product decisions and stop before encoding them.
6. Preserve the existing source and database until a tested backup, migration rehearsal, and rollback path exist.

## Work packages

### WP-0 — Contain credentials and make regeneration non-destructive

**Priority:** Immediate | **Depends on:** None

**Scope:** `.yo-rc.json`, `custom/src/main/webapp/app/home/`, `update-project.sh`, developer/deployment documentation.

**Tasks**

- Confirm whether the committed JWT key or default accounts were ever used outside local development. If yes or uncertain, rotate the signing key, revoke tokens, and reset affected credentials.
- Remove the secret value from committed generator configuration. Supply it only through the supported environment/secret mechanism in the generated app.
- Remove default credential disclosure and prevent default accounts from being seeded/enabled in production.
- Replace regeneration side effects with a non-publishing, isolated generation command. Require an explicit clean worktree and explicit confirmation before overwriting generated output; do not commit, push, reset, or clean automatically.
- Pin the generator version and make failures stop the script immediately.

**Acceptance criteria**

- No usable signing key or production password appears in tracked files.
- The production UI and translations do not disclose development credentials.
- A simulated failed generation does not delete tracked/untracked user work or publish a branch.
- The runbook explains how to set secrets, rotate the signing key, and run generation safely.

### WP-1 — Restore a reproducible application baseline

**Priority:** Blocker | **Depends on:** WP-0

**Scope:** Generated Java/Angular application, Maven/npm manifests and wrappers, generation documentation, CI build.

**Tasks**

- Generate the current baseline in a disposable branch/worktree using a pinned CLI and the existing JDL/options; record the exact toolchain and generator commands.
- Reconcile the generated output with `custom/` and `setup-default-data.sh`; document every manual customization that generation cannot reproduce.
- Check in the complete buildable application or replace regeneration with a deterministic build from tracked source. Do not leave required runtime source only on a developer machine.
- Add Maven wrapper, Node version declaration, npm lockfile, and a clean-checkout build command.
- Establish baseline tests and capture current migration/schema behavior before changing the domain.

**Acceptance criteria**

- A fresh clone installs/builds without globally installed Maven or JHipster.
- CI can build the application and execute its current tests from a clean checkout.
- The tested commit contains every file required by the build and deploy; no step depends on an untracked generated directory.
- Generated-source changes are reviewable and repeatable from documented, pinned inputs.

### WP-2 — Agree and document target domain semantics

**Priority:** High | **Depends on:** WP-1

**Scope:** Product/domain decision record and a revised JDL/schema proposal only; no production data migration yet.

**Decisions required from product and clinical owners**

- Whether the system must support multiple pregnancies per gestante, repeated prenatal assessments, pregnancy loss, and multiple babies from one pregnancy.
- Whether a birth is modeled as one event per pregnancy and how newborns relate to that event.
- Which staff roles can view, create, update, export, and delete each class of data.
- Which clinical fields are required, their units/ranges, and whether values are point-in-time observations or summaries.

**Recommended starting shape, subject to owner approval**

- `Gestante` 1-to-many `Gestacao`; each gestation belongs to one gestante.
- `Gestacao` 1-to-many `AvaliacaoDaGestacao`; each assessment is dated and belongs to one gestation.
- `Gestacao` 1-to-many `Bebe`; remove the redundant direct `Bebe`–`Gestante` link.
- A birth event belongs to a gestation and can reference one or more newborns; choose optionality based on whether non-birth outcomes are in scope.
- Reusable `Hospital`, `Doula`, and `Medico` records are many-to-one references from a birth event. Keep obstetrician and pediatrician roles explicit and validate role eligibility if the domain requires it.
- Convert pregnancy complications from an unattached catalog into dated events linked to a gestation/assessment. Keep reference vocabularies separate from occurrences.
- Represent measurements and scores with explicit units and typed fields. Model Apgar at its relevant assessment times rather than as an unconstrained string.

**Acceptance criteria**

- A reviewed domain diagram and written decision record resolve all listed decisions.
- Revised schema has no duplicate association between the same concepts and supports approved repeat/multiple-birth scenarios.
- Every entity and relationship has documented ownership, deletion behavior, and required/optional semantics.
- No migration or destructive schema edit is merged in this package.

### WP-3 — Migrate schema and preserve existing data

**Priority:** High | **Depends on:** WP-2

**Scope:** Liquibase migrations, data-migration utility, migration tests, rollback/runbook.

**Tasks**

- Inventory existing generated database schema and production row counts before writing SQL.
- Define deterministic mapping from each old relationship to the approved target model. Handle duplicate or contradictory baby/gestation links explicitly.
- Add forward-only, versioned Liquibase changesets with preconditions; preserve source IDs where safe and create a mapping report for any re-keying.
- Make catalog seed data idempotent and distinguish reference data from patient data.
- Test upgrades from a copy of the old schema and test rollback/restore procedures on synthetic data.

**Acceptance criteria**

- A migration rehearsal on a sanitized production-shaped copy completes without orphaned records or silent row loss.
- Counts and relationship invariants are checked before and after migration; all exceptions are reported.
- Re-running the migration is safe under Liquibase's normal tracking behavior and does not duplicate catalog rows.
- A tested restore procedure returns the application and database to a known pre-migration state.

### WP-4 — Implement server-side authorization and privacy controls

**Priority:** High | **Depends on:** WP-1; role definitions from WP-2

**Scope:** Spring Security/API, user provisioning, audit events, privacy runbook.

**Tasks**

- Implement named least-privilege roles based on approved staff workflows; define record-level tenant/clinic boundaries if multiple organizations share the service.
- Enforce authorization in backend service/API layers, not only in Angular routes or menu visibility.
- Disable public self-registration unless explicitly approved; provision administrators through a secure, auditable process.
- Use the field-level LGPD inventory above to maintain a processing register: map each purpose and data subject to its Article 7/11 legal basis, recipients/processors, retention trigger, rights workflow, and deletion/anonymization behavior. Get controller/privacy review; do not encode a legal basis by inference.
- Document how newborn/child data is handled under the best-interest principle, and assess indirect health data about relatives in family-history fields.
- Add field-change audit events for clinical record changes, with actor, timestamp, entity reference, and before/after policy that avoids copying sensitive payloads unnecessarily.
- Define retention, correction/deletion, export, backup encryption, restore, incident response, and key-rotation procedures with the data controller. Include a documented decision path for whether an incident must be reported to the ANPD and affected data subjects, and retain incident records as required.
- Have the controller assess and document whether a RIPD is required or prudent for the actual scale, purposes, subjects, and processing operations.
- Decide whether any identifiers require application-level encryption or masking; measure the effect on search and support before choosing.

**Acceptance criteria**

- Integration tests prove unauthenticated and insufficiently privileged requests cannot read or mutate protected endpoints, including direct API calls.
- Staff role tests cover representative allow and deny cases for each record group.
- Admin access and sensitive-field changes are attributable in audit records without leaking secrets or full health payloads into routine logs.
- The controller-reviewed inventory covers each data field and purpose, including relatives and newborns, and records the applicable legal basis, retention, recipients, and rights/incident processes.
- Secret rotation, backup restore, and account-recovery procedures are documented and rehearsed.

### WP-5 — Modernize the client and domain validation

**Priority:** Medium | **Depends on:** WP-1 and approved contracts from WP-2/WP-4

**Scope:** Angular screens, API DTOs, localization, client tests.

**Tasks**

- Upgrade/replace the legacy generated Angular UI to the selected supported Angular line in bounded increments, using Angular compatibility guidance rather than bulk version edits.
- Rebuild workflows around approved roles and the real domain relationships. Replace copied `.original`, `_bkp`, and inactive `pt-br_OFF` artifacts with one maintained implementation.
- Deliver responsive browser-first workflows that work without installation. Add an optional installable PWA shell only after WP-4 approves the client-storage threat model; cache static assets only, never authenticated clinical data.
- Use typed forms and explicit API types; keep user-visible validation aligned with server validation.
- Add CPF check-digit validation and agreed normalization for CPF, phone, and CEP on the server; decide whether formatting is stored normalized or presented only.
- Replace free-form or unit-ambiguous fields with approved structured inputs and translations; preserve accessibility and Brazilian Portuguese as the primary locale.
- Treat all API errors visibly; do not silently replace failed catalog requests with apparent empty success states.

**Acceptance criteria**

- The principal workflow (register gestante, open gestation, add assessment, record birth/newborn) works for each approved role.
- Users can complete supported workflows in the browser without installation; installability is optional and tested on the declared browsers/devices.
- Service-worker and browser storage tests prove authenticated clinical responses and credentials are not persisted in app-managed client caches, including after logout and offline transitions.
- Invalid identifiers/units are rejected server-side and receive actionable localized feedback.
- Component tests cover form boundaries and API error states; no legacy backup copy is part of the production build.

### WP-6 — Add automated quality gates

**Priority:** High | **Depends on:** WP-1; expanded with WP-3 to WP-5

**Scope:** CI, tests, dependency and secret checks, build artifacts.

**Tasks**

- Add backend unit/service tests, PostgreSQL integration tests (prefer Testcontainers when available), Angular component tests, and a small set of browser-level critical-path tests.
- Run formatting, static analysis, dependency vulnerability checks, and secret scanning in CI.
- Build once from a clean commit, publish an immutable artifact, and deploy that exact artifact across environments.
- Add database migration validation and a rule that production deployment cannot skip required tests.
- Keep health checks and operational telemetry useful but free of patient identifiers and sensitive request bodies.

**Acceptance criteria**

- CI blocks merge on failed tests, dependency/security policy violations, leaked secrets, or invalid migrations.
- Critical workflows and authorization-denial scenarios run on every pull request.
- Release artifacts are traceable to a commit and have a documented rollback path.

### WP-7 — Rehearse and execute production cutover

**Priority:** High | **Depends on:** WP-0 through WP-6

**Scope:** Deployment configuration, data migration, operator training, go-live checklist.

**Tasks**

- Choose and document one supported hosting target; configure secrets and PostgreSQL outside source control.
- Run a complete cutover rehearsal, including snapshot, migration, smoke tests, rollback, and restore-time measurement.
- Verify HTTPS, least-privilege operator accounts, backups, monitoring, alert routing, audit retention, and incident contacts.
- Set a freeze window and an explicit go/no-go checklist with the data controller and clinical owner.

**Acceptance criteria**

- The rehearsal meets owner-approved recovery objectives and produces a reconciled row/relationship report.
- A rollback is demonstrated, not only described.
- The go-live checklist is signed off by engineering, operations, and the responsible data/clinical owners.

## Dependency order

```text
WP-0 -> WP-1 -> WP-2 -> WP-3
                 |        |
                 +-> WP-4 +-> WP-6
                 +-> WP-5 ----> WP-6 -> WP-7
```

WP-4 authorization work can begin from the baseline after role definitions are approved, but production cutover depends on all packages. Keep WP-3, WP-4, and WP-5 separate: data-model changes, access policy, and client changes need different reviewers.

## Small-model implementation contract

When assigning an individual package to a coding model:

```text
Read docs/IMPLEMENTATION_REVIEW_AND_MIGRATION.md and the referenced source files.
Implement only the named WP and its acceptance criteria.
Do not run update-project.sh, commit/push, reset/clean the worktree, or use real patient data.
Do not assume undocumented server behavior; inspect the checked-in generated app or report the missing evidence.
Add focused tests for changed behavior and report exact commands/results.
If a clinical, privacy, role, or data-mapping decision is unresolved, stop before encoding it and report the decision needed.
Return: changed files, behavior, tests, remaining risks, and acceptance criteria still unmet.
```

This contract is intended to keep small tasks bounded and prevent a model from treating the whole migration as one broad rewrite.

# QA status — Spring PetClinic (React)

**Audience:** QA managers and test leads  
**Purpose:** Test readiness, coverage gaps, and planned QA work  
**Last updated:** 20 May 2026  
**Source of truth for tasks:** `docs/TASKS.YAML` (7 items tracked)

---

## Executive summary

| Signal | Status |
|--------|--------|
| **Test environment** | Ready — UI and API both respond (verified 20 May 2026) |
| **Formal QA execution** | Not started — `qa-baseline-test-planning` is in **backlog** |
| **Auth (login/logout)** | Delivered — phases 1–3 complete; manual verification available |
| **Auth (API headers)** | **Blocked for full E2E** — phase 4 is **ready** but not started |
| **Automated client tests** | Backlog — minimal scaffolding today |

**Bottom line for QA:** You can run environment smoke checks and login/logout tests now. Hold sign-off on authenticated end-to-end journeys until `simple-auth-api-headers` ships. The primary QA deliverable — baseline test planning — has not been kicked off.

---

## Task snapshot (from `TASKS.YAML`)

| Status | Count | Tasks |
|--------|-------|-------|
| **Done** | 3 | `petclinic-baseline-modernization`, `dev-environment-setup`, `simple-auth-login-logout` |
| **Ready** | 1 | `simple-auth-api-headers` |
| **Backlog** | 3 | `qa-baseline-test-planning`, `frontend-quality-backlog`, `client-side-automated-tests` |

---

## Test environment

| Component | URL | Verified |
|-----------|-----|----------|
| Web UI (webpack dev server) | [http://localhost:3000](http://localhost:3000) | HTTP 200 — 20 May 2026 |
| REST API (example) | [http://localhost:9966/petclinic/api/pettypes](http://localhost:9966/petclinic/api/pettypes) | HTTP 200 — 20 May 2026 |

**Preconditions for every test session**

1. Start **both** servers: UI on port **3000**, API on port **9966**.
2. Use seed credentials: `admin` / `admin` (see `docs/authentication/SIMPLE_AUTH_PRD.md`).
3. Confirm API health before functional runs — a stopped backend causes false failures.

**Setup reference:** `readme.md` and task `dev-environment-setup` (portable Node v24 and JDK 17 under `%LOCALAPPDATA%`).

---

## Work items — QA view

### Complete (available for verification)

| Task ID | Title | QA owner | Test strategy / notes |
|---------|-------|----------|----------------------|
| `petclinic-baseline-modernization` | Modernize application baseline | — | Build and run path stable; unblocks repeatable test runs |
| `dev-environment-setup` | Local dev / demo environment | — | Servers verified; suitable for manual and baseline runs |
| `simple-auth-login-logout` | Login and logout (phases 1–3) | **qa** | Manual verification per `SIMPLE_AUTH_PRD.md`; phases 1–3 marked complete by development |

### Ready (development queued — QA impact)

| Task ID | Title | Priority | QA impact |
|---------|-------|----------|-----------|
| `simple-auth-api-headers` | Authorized API calls on all endpoints (phase 4) | **High** | **Gate:** Do not sign off on post-login E2E flows until this is **done** and re-tested |

### Backlog (QA-owned or QA-collaborative)

| Task ID | Title | Owner | QA owner | Priority | QA impact |
|---------|-------|-------|----------|----------|-----------|
| `qa-baseline-test-planning` | Baseline test plans for core domains | **qa** | **qa** | — | **Primary QA deliverable** — produce plans from template; execute per baseline PRDs |
| `frontend-quality-backlog` | UX and validation improvements | developer | — | Medium | Known product gaps; log as findings unless agreed as release blockers |
| `client-side-automated-tests` | Client automated test suite | developer | **qa** | Medium | Scope TBD with QA; coordinate tooling and coverage goals |

---

## QA decision gates

| Gate | Condition | Current state |
|------|-----------|---------------|
| **G1 — Environment smoke** | UI and API return HTTP 200 | **Pass** |
| **G2 — Auth login/logout** | Phases 1–3 verified manually | **Ready to test** (dev marked done; QA confirmation pending) |
| **G3 — Authenticated E2E** | Phase 4 complete + regression | **Blocked** — `simple-auth-api-headers` not started |
| **G4 — Domain baseline sign-off** | Approved test plan + execution per PRD | **Not started** — `qa-baseline-test-planning` in backlog |
| **G5 — Automated regression** | Client test suite agreed and green | **Not started** — backlog |

---

## What to test now vs. defer

| Area | Test now? | Notes |
|------|-----------|-------|
| Environment smoke (UI loads, API responds) | **Yes** | Both endpoints verified |
| Login form, invalid credentials, logout | **Yes** | Phases 1–3 complete |
| Session persists across refresh | **Yes** | localStorage-based |
| Owners / pets / visits / vets | **Caution** | May behave incorrectly after login until phase 4 ships |
| All screens after login | **Defer** | Phase 4 not implemented |
| Formal baseline sign-off per domain | **No** | No approved test plan in repo yet |
| Automated client regression | **No** | Backlog; minimal existing tests |

---

## Recommended test scope (when baseline work starts)

Use baseline PRDs as requirements and `docs/TEST_PLAN_TEMPLATE.md` for plan structure.

| Domain | Requirements doc | Suggested focus |
|--------|------------------|-----------------|
| Owners | `docs/baseline/OWNERS_BASELINE_PRD.md` | Search, create, edit, view owner details |
| Pets | `docs/baseline/PETS_BASELINE_PRD.md` | Add and edit pets under an owner |
| Visits | `docs/baseline/VISITS_BASELINE_PRD.md` | Record visits, date handling, validation |
| Vets | `docs/baseline/VETS_BASELINE_PRD.md` | Vet list display and data accuracy |
| Authentication | `docs/baseline/AUTHENTICATION_BASELINE_PRD.md` + `docs/authentication/SIMPLE_AUTH_PRD.md` | Login, logout, session; defer full API-auth matrix until phase 4 |

**Authoring:** `docs/TEST_CASE_GUIDE.MD`  
**Delivery workflow:** Development uses TDD per `.cursor/rules/07-tdd-workflow.mdc` — coordinate with dev before marking PRD steps QA-complete.

---

## Risks for test planning

1. **Auth phase 4 gap** — Highest risk to logged-in journeys. Re-test all API-backed screens after `simple-auth-api-headers` delivers.
2. **Two-server dependency** — Missing API server causes false negatives; include environment checks in preconditions.
3. **No approved test plan** — Template exists; no versioned plan in repo yet.
4. **Demo-grade security** — Simplified auth for development only; not a production security sign-off.
5. **Informal engineering backlog** — `TODO.md` items may surface as defects during exploratory testing.

---

## Suggested QA priorities

1. **Start** `qa-baseline-test-planning` — draft test plan from template; map scenarios to baseline PRDs.
2. **Execute** smoke and auth phases 1–3 — confirm login/logout while dev picks up phase 4.
3. **Hold** authenticated E2E sign-off until `simple-auth-api-headers` is **done**.
4. **Agree scope** with development for `client-side-automated-tests` (unit vs integration, tooling).
5. **Record** phase 4 dependency in the test plan risk section and in any external tracker (Jira/Redmine) if used.

---

## Reference documents

| Document | Use for QA |
|----------|------------|
| `docs/TASKS.YAML` | Task status, owners, `qa_owner`, links, `test_strategy` |
| `docs/TEST_PLAN_TEMPLATE.md` | Structure for the baseline test plan |
| `docs/TEST_CASE_GUIDE.MD` | How to write and organize test cases |
| `docs/baseline/*.md` | Domain requirements and expected behaviour |
| `docs/authentication/SIMPLE_AUTH_PRD.md` | Auth phases, test users, phase 4 scope |
| `readme.md` | Install, build, and run instructions |
| `TODO.md` | Informal UX/quality backlog (optional defect sources) |

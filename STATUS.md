# Shoulder status

Update this file at every task boundary. Keep it factual and short.

## Supervisor checkpoint

Durable execution state. A fresh session should read this first, then verify it
against Git and GitHub before editing anything.

| Field | Value |
|---|---|
| Last verified `main` | `6cc7dd6` (PR #86, homepage practice film), checked 2026-12-28 |
| Completed blocks | Tasks 1-5; Block 01 (Tasks 6-7); Block 02 (Tasks 8-10); Block 03 (Tasks 11-13); Block 04 (Tasks 14-16); Block 05 (Task 17); Block 06 (Tasks 18-21); Block 07 (Task 22, #62); Block 08P (#65); Block 09B (#69); Block 10M (#72) |
| Current block | Dependency maintenance on `frontend-redesign-v3`, 2026-12-28: Next.js 16.4.6, overrides for transitive packages under Capacitor 7 and the CSS build, and newer `certifi`, `filelock` and `msgpack`. The same branch carries the README rewrite, page titles and instruction fixes. |
| Current worker / branch | `frontend-redesign-v3`, ahead of `main` |
| Open PRs | #27 (AgentOps bootstrap repair, September) and #88 (Remove the README), checked 2026-12-28 |
| Database revision | Latest migration in the repository: `0022_worker_wake_skip_sweeps` (merged in #83). The revision applied to the hosted database was not re-verified on 2026-12-28; compare it with `0022` before the next deploy. |
| Hosted services | Web and API on Vercel, worker on GitHub Actions, database on Supabase (`Shoulder Dev`). This file does not track their live state: check the Supabase and Vercel dashboards and `gh workflow list --all` before relying on them. |
| Marketplace flag | `NEXT_PUBLIC_MARKETPLACE_ENABLED` (web) and `MARKETPLACE_ENABLED` (API, set by `scripts/deploy-demo.ps1`, #84). This file does not track their live values; check Vercel. |
| Last full verification | 2026-12-28, local, on the dependency update: `pnpm audit --audit-level=low` and `pip-audit` report no known vulnerabilities; format, lint (25 warnings), type checks, 79 Node tests, Ruff, mypy, generated contracts, build, bundle scan and smoke 6/6 (Chromium/Firefox/WebKit) passed. Python: 1,614 run, 443 environment-gated skips. `tests/test_db_engine.py` does not run on this Windows computer. In a clean Linux container with Postgres, MinIO and ffmpeg: 1,616 Python tests, 4 skips; auth, roster, upload and marking 9/9 each and player 15/15 across Chromium/Firefox/WebKit. Not run: the 2 GB upload proof and the 90-minute playback budget. Earlier database runs: Block 10M, 2026-09-25, `check-db` 1,606 OK and `check-player` 15/15; Task 22, 2026-09-21, `scripts/check-db.ps1`, 1,478 tests with 18 media-tool skips. |
| Blockers | Real-data onboarding remains blocked until the owner records the season cutoff, notice, collateral-deletion scope, responsible operator, and verified provider backup maximum of at most 30 days. Task 23 remains blocked by the mandatory real-use gate. |
| Bootstrap blocker | none. Note that **Codex Cloud is NOT connected**: every `@codex` request on PR #32 was answered with "create a Codex account and connect to github". Nothing depends on it - the review gate declines lanes a caller cannot start, so CI picks DeepSeek to review Claude's work and Claude to review Codex's, both independent and both able to run. Reconnect it only to get Codex Cloud reviews specifically. |
| Next action | Merge `frontend-redesign-v3` through a green PR, then deploy web and API; the owner approves each step. Owner: legal review per `docs/design/coach-marketplace.md` comes before real users; Stripe test keys (`STRIPE_SECRET_KEY`, webhook secret) and `scripts/grant_admin.py` to try it. Real-data onboarding stays blocked (retention decisions, real-use gate, consent review for AI feedback, tracking, leaderboards). |
| Player redesign | [ADR 0022](docs/decisions/0022-player-app-shell-and-visual-refresh.md) merged in #68: responsive player shell (tabs/rail/sidebar), Home dashboard, Drills library (12 static drills), Profile with System/Light/Dark, restyled practice, progress, goal, sign-in, and session pages. New deps: `@fontsource-variable/archivo` 5.3.0, `lucide-react` 1.47.0. Frontend only. |
| UI polish (motion) | [ADR 0024](docs/decisions/0024-app-shell-motion-and-streaming.md) merged in #75: collapsible sidebar (cookie) with centred lockup for player and coach shells, tablet rail overlay, animated phone account sheet, View Transitions, skeleton `loading.tsx` per fetching segment, streamed Home (median greeting 1033 to 275 ms, full content 1035 to 564 ms, local prod build). Coach layout now gates above loading boundaries. No new dependency; no backend change. `check-player` 15/15. |
| Outside the task graph | Google OAuth (ADR 0020, merged #63). Block 08P (ADR 0021): the owner waived rule 5 for the player practice lane only; `judgment` authorship, no-scores, and full-match rules are unchanged. |
| Public homepage | 2026-09-26: unauthenticated `/` now shows coach-led soccer marketing; signed-in role redirects remain. Scoped design and motion, one licensed Pexels photograph, no new package or backend change. `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test` (78), `pnpm build`, bundle test (1), and `pnpm smoke` (6 across Chromium/Firefox/WebKit) passed. Desktop/tablet/phone screenshots reviewed. [ADR 0025](docs/decisions/0025-public-marketing-homepage.md). |
| Public homepage expansion | 2026-09-26: retained the original hero and added player practice, movement, drills, sessions, coach plans, privacy, and owner-reported adult coaching pilot sections below it. Team board omitted under the no-comparison rule. Marketing only; no product flag or payment behavior changed. Formatting, lint, typecheck, build, and live desktop/390px review passed. Full smoke was blocked by a stale `.venv` Python launcher and unavailable API dependencies. |
| Movement illustration polish | 2026-09-26: redrew the marketing movement card with a larger, jointed pose diagram, quiet grid and framing marks; checked desktop and 390px layouts in the live preview. Repository-wide format, lint, typecheck, 79 Node tests, build, and `git diff --check` passed. |
| Homepage scan and app motion | 2026-10-03: homepage rebuilt inside the existing brand (pinned Watch/Mark/Say why/Share scan, live hero formation, mask-wipe reveals), pilot section gated by the marketplace flag, sign-in polish with pending states, app route-progress line and scroll-driven reveals. [ADR 0027](docs/decisions/0027-homepage-scan-and-app-motion.md). Format, lint, typecheck, 79 Node tests, build, and smoke 6/6 (Chromium/Firefox/WebKit) passed. |
| Free hosting | 2026-10-03: Fly.io trial ended; API moved to Vercel (`shoulder-api`, https://shoulderapp-api.vercel.app), worker to GitHub Actions (`worker.yml`, `--drain`), woken by a `pg_net` trigger (migration 0021) once the owner stores `worker_dispatch_token` in Supabase Vault. Fly configs removed. [ADR 0028](docs/decisions/0028-free-hosting-vercel-api-actions-worker.md). |
| Access by request | 2026-12-31, branch `request-access`: root README removed (replaces #88), homepage contact section, and demo self-join off by default in the deploy script. Deploying web now needs `-ContactEmail`. 2027-01-01, branch `hide-public-sign-in`: the production homepage shows "Request access" in place of "Sign in"; dev and previews still show sign-in. Not deployed. [ADR 0029](docs/decisions/0029-access-by-request.md). |

### Concurrency and routing, as of 2026-09-19

`max_parallel_writers` is 3 and shared-ledger writes are locked, so three
writable workers are safe. The canonical backlog cannot use them: Tasks 15 to
22 are a strict chain, each waiting on the one before, so the scheduler
correctly runs one writer. Every one of those tasks is either frontend or
carries a security, destructive or migration risk, so all of them route to the
local Codex lane; Claude writes none of the remainder and the whole chain sits
on one subscription window. Tasks 23 and later cannot start at all:
`gates.real_use_gate` is false and only a human sets it.

The rows above are the human narrative. Completion and next-task selection are maintained below by the orchestrator; where the two disagree, the managed block is the one derived from Git.

<!-- agentops:progress:begin -->

### Autonomous progress

- Updated: 2026-09-14T21:08:23+00:00
- Completed tasks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
- Completed blocks: [1, 2, 3]
- Next eligible task: Task 15 - Coach judgments

Maintained by `services/agentops/reconcile.py`. Edit around this
block, not inside it.

<!-- agentops:progress:end -->

### Standing gap: the Docker-backed suites do not run in CI

`scripts/check.ps1`, which is what CI runs, executes the smoke suite only. The
marking, player, roster, upload, auth and playback-budget suites each need the
Supabase CLI stack with a real Auth server plus MinIO, and CI substitutes a
bare `postgres` service. So four of the suites that carry load-bearing
guarantees run on a workstation and nowhere else.

This is not new and Task 16 did not introduce it: every task from 1 to 15
shipped this way, including Task 14, which is the task that created
`tests/marking.spec.mjs`. The worker on Task 16 read
`docs/11-testing-quality.md`, concluded CI must invoke the suite, and stopped
rather than editing `.github/workflows/` to add it -- which was the right call,
because an autonomous branch editing workflow files is exactly what the
governance guard refuses.

It is recorded here rather than treated as a blocker, because the standard the
repository actually holds is a local run of the suite, and that run was made:
9 of 9 in three browsers, on 2026-09-19. Closing the gap means running the
Supabase stack inside Actions, which is its own piece of work and needs an
owner decision.

### Environment limitations on this workstation

- **Smart App Control blocks some binaries here.** `psycopg` does not load, so
  `tests/test_db_engine.py` cannot run on this workstation; CI runs it.
  `pip-audit.exe` is also refused; `uv run --locked python -m pip_audit` works.
- **WebKit was blocked locally, and is not currently.** On 2026-09-20 Windows
  Application Control refused Playwright 1.63.0's `icuuc77.dll` with error 4551.
  On 2026-12-28 the WebKit smoke tests passed. What lifted the block is not
  established. No security policy was disabled, changed, or bypassed.
- **Firefox browser tests were blocked locally, and are not currently.** Windows
  Smart App Control was enforcing (`VerifiedAndReputablePolicyState = 1`) and
  blocked Mozilla's `lgpllibs.dll`: `LoadLibrary` returned 4551, "An Application
  Control policy has blocked this file," which a clean Playwright reinstall did
  not change. On 2026-09-12 Firefox ran and passed locally — the browser smoke
  suite and the full `tests/player.spec.mjs` matrix — so the block is not
  currently in effect. Nothing here changed Windows policy or the Playwright
  install, so what lifted it is not established; left recorded rather than
  deleted in case it returns. No security policy was disabled, changed, or
  bypassed at any point.
- **`Shoulder Dev` is IPv6-only** (`db.gzbwlancwxhtausyokxt.supabase.co` →
  `2600:1f10:4d85:4400::daa0`). This workstation's IPv6 path to it is
  intermittent; Alembic reached it, and minutes later TCP 5432 did not. Remote
  behavioural suites are retryable when the path is up.
- **Not cloud-portable yet.** `scripts/check.ps1` is cross-platform and needs no
  Docker, but the six other check scripts start the Supabase CLI stack and MinIO
  through Docker. The blocker is Docker-in-sandbox for the Supabase Auth server:
  the magic-link browser suites need a real Auth server, and CI only substitutes
  a bare `postgres` service plus `tests/fixtures/ci-auth-schema.sql`, which
  cannot serve magic links.

## Autonomous build system

- **Bootstrap: implemented, not enabled.** Branch `agentops-bootstrap`. Evidence:
  [ADR 0019](docs/decisions/0019-autonomous-build-system.md) and `ops/README.md`.
- GitHub Actions is the control plane: `agentops-coordinator.yml` selects and
  dispatches, `agentops-worker.yml` implements one task on one branch, and
  `agentops-watchdog.yml` recovers stale leases and elapsed provider cooldowns.
  Continuation is event-driven; cron is recovery only.
- Three active lanes, all reached without pay-per-use API billing for the two
  subscription ones: Claude on the Claude subscription, **Codex Cloud on the
  ChatGPT subscription** through the Codex GitHub integration (`@codex` on a
  pull request), and OpenRouter through Claude Code's Anthropic-compatible
  endpoint. Frontend implementation is restricted to the Codex lane and fails
  closed rather than falling back.
- `OPENAI_API_KEY` is **not** a bootstrap credential. `openai/codex-action`
  accepts an API key only and cannot spend the ChatGPT allowance, so it is not
  used as the subscription worker; the optional `codex_api` lane is disabled.
- Owner-required setup is now two secrets (`CLAUDE_CODE_OAUTH_TOKEN`,
  `OPENROUTER_API_KEY`) plus two account-level connections (Claude GitHub App,
  Codex cloud + code review for this repository).
- Routing is by capability class against a live model catalogue, so model names
  are never hard-coded. 349 models discovered on 2026-09-12; every one starts as
  `CANDIDATE` and cannot take real work until it passes the synthetic
  qualification suite.
- Machine-readable state is `ops/state/`; `ops/policy.json` holds every knob.
  `STATUS.md` stays the human summary and the coordinator updates both.
- Kill switch: `gh variable set AUTONOMY_ENABLED --body false`. No commit needed.
- Phase D and later remain unreachable: `allow_phase_d_and_later` is false and
  Task 23 carries the gate flag, so `AGENTS.md` rule 5 is enforced in code.
- **Owner setup is complete except one item.** Both secrets are configured, the
  Claude GitHub App is installed, and Codex Cloud was connected then (see the checkpoint table for its current state). Remaining:
  confirm OpenRouter account-level privacy (see `ops/README.md`), because the
  coding harness cannot send per-request retention fields and this repository
  cannot read the account setting. Until confirmed, the OpenRouter lane is
  refused rather than assumed safe.
- **Proven in the cloud:** the Claude subscription lane authenticated a real
  run; Codex Cloud completed a real `@codex review` round trip on PR #16;
  OpenRouter answered real qualification probes and
  `deepseek/deepseek-v4-flash-0731` passed 5/5; the activity feed received a
  post from the control plane itself.
- Superseded, kept for history:
  1. `gh secret set CLAUDE_CODE_OAUTH_TOKEN` (value from `claude setup-token`).
  2. `gh secret set OPENROUTER_API_KEY`.
  3. Install the Claude GitHub App on this repository.
  4. Connect this repository in Codex cloud and turn on Code review at
     `chatgpt.com/codex/settings/code-review`.
  All four are browser or secure-terminal actions that only the account owner
  can perform. No `OPENAI_API_KEY` is required.
- After those land, the remaining automated steps are: OpenRouter model
  qualification, a real `@codex` round trip to set `lane_qualified` on
  `codex_cloud`, cloud smoke tests per lane, the cloud coordinator dry run,
  merge, and the readiness report.
- Coordinator dry run selects **Task 14 — Manual clip marking** (block-04,
  prerequisites 7 and 13 satisfied), classified `mixed`/`COMPLEX`.
- Independent review ran twice on PR #16 and found twenty-five real defects
  across both rounds, all repaired. The second round mattered most: nothing
  marked a task complete or released its lease after a merge, so the loop never
  advanced; the worker job never received `AUTONOMY_ENABLED` and would have
  refused every run; a lease went stale after fifteen minutes while a harness
  step can run ninety, so the watchdog would have abandoned live workers; and
  branch validation permitted `main` on a job that force-pushes. Reconciliation,
  run-status proof before reclaiming a lease, and a real reviewer workflow were
  added in `ae8afee`.
- The first round found eleven defects, repaired in `2dc4957`. Three were severe: the coordinator's own state commit
  retriggered it in an unbounded loop; the coordinator and watchdog raced on
  `ops/state` pushes; and the worker trusted caller-controlled dispatch inputs,
  so a hand-dispatched run could have paired frontend work with a forbidden
  lane and still received the provider secrets. Two more were claims the tests
  asserted the shape of but nothing enforced: per-lane privacy and the spend
  ceilings. Each repair carries a regression test.
- Open limitation: the `uv` on PATH for this workstation is 0.11.28 while
  `pyproject.toml` pins 0.12.10. `scripts/check.ps1` uses the vendored
  `.tools/uv.exe`, which is 0.12.10, so the gate itself is unaffected; only an
  ad-hoc `uv` invocation from PATH fails.

## Current state

- Current phase: Phase C — the manual product. Tasks 14-22 are merged.
  Real-data onboarding and Task 23 remain blocked by their explicit human gates.
- Task 1 — Repository, CI, and first deployment: **complete for the owner-authorized local scope** under ADR 0012. Later deployed under ADR 0028.
- Repository: configured origin `Kush-nagar/Shoulder`; owner authorized the Task 1 commit, branch push, and pull request. Repository settings remain unchanged.
- Last verified: 2026-09-08; Task 5 local migration cycle, 75 database tests, 6 auth browser tests and full check passed. Hosted isolation was independently verified. All review verification blockers are resolved; see `docs/task-5-verification.md`.
- Task 2 — Local infrastructure: **complete** under its recorded local scope.
- Task 3 — Verified authentication and session identity: **complete for the owner-authorized local scope**; merged as PR #3. Production-domain acceptance is deferred under ADR 0014.
- Task 4 — Core schema, baseline RLS, and role-aware identity: **complete**, merged as PR #5. Evidence: `docs/task-4-verification.md`.
- Task 5 — Extend the RLS isolation harness: **complete**, merged as PR #6 into `main` at `470dc77`. The development project `Shoulder Dev` runs `0003_roster_display` on PostgreSQL 17. Evidence: `docs/task-5-verification.md`.
- Task 1 PR #1 merged into remote `main` as `198dbc25395f6be4e8da60167a7889c3bd62f5da`, including review repair `2c62d05`; quality and Bugbot passed with all review threads addressed.
- Tasks 1 and 2 are merged; Task 3 started from `76486c5822aa426402945f64be41b9b9c353ab32`. No prior Git history changed.
- The Postgres 17 versus 16 prerequisite is **resolved** and merged as PR #4: [ADR 0015](docs/decisions/0015-postgres-major-version-contract.md) contracts Postgres 17 for local and production, with evidence in `docs/task-4-prerequisite-verification.md`.
- Tasks 1–5 are merged into `main`. From Task 6 onward the repository uses the project-block workflow in `CLAUDE.md`; the roadmap is `docs/projects/README.md`.
- Project Block 1 — Roster and development goals (Tasks 6 and 7): **complete**, merged as PR #8 into `main` at `ba3b52e`. Evidence: `docs/projects/project-01-roster-goals-verification.md`. `Shoulder Dev` runs `0004_roster_goals`. Invitation links an existing account only, under [ADR 0017](docs/decisions/0017-invitation-links-existing-accounts.md).
- Project Block 2 — Video ingest and durable work (Tasks 8, 9, 10): **complete**,
  merged as PR #10 into `main` at `465b894`.
  Evidence: `docs/projects/project-02-video-ingest-durable-work-verification.md`.
  Migration `0005_video_ingest` adds `game`, `video`, `video_upload_part`, and
  `processing_job` with RLS, plus the `shoulder_worker` runtime role under
  [ADR 0018](docs/decisions/0018-worker-database-role.md). `Shoulder Dev` now runs
  **`0005_video_ingest`**: 9 tables, 11 `private` functions, 34 policies, forced RLS
  on all 9, zero `anon`/`authenticated`/`PUBLIC` grants, and column grants matching
  the contract. Remote behavioural suites could not run on that pass because the
  project host is IPv6-only and this workstation's IPv6 path to it went down after
  the migration; the gap and its retry procedure are recorded in the verification
  record. The private R2 bucket and its CORS list still need an owner-selected
  production origin before any deployment.
- Project Block 3 — Media processing and coach playback (Tasks 11, 12, 13):
  **complete**, merged as PR #13 into `main` at `dab524f`. Evidence:
  `docs/projects/project-03-media-playback-verification.md`. Migration
  `0006_media_playback` widens the `shoulder_worker` column grant to the probe
  and playback columns only. Notable outcomes:
  - The worker now heartbeats through long media work: chunked storage transfers
    and a polling ffmpeg runner, so a multi-gigabyte transcode cannot lose its
    lease to the sweeper and be run twice.
  - Task 11's full-length budget is met and measured, not assumed: first frame
    1.45 s against 2.5 s and random seek p75 0.29 s against 1.5 s, on a real
    90-minute production-transcoded fixture at 25/5 Mbit/s, 20 ms. Getting there
    needed a real fix — the startup `moov` index was 5.67 MB at 90 minutes and is
    now 2.79 MB (`-bf 0`, `-ar 32000`). At 10 Mbit/s startup is still over budget
    (2.87 s) and that is recorded rather than claimed; closing it would mean an
    ADR 0001 revisit, since ~2.8 MB is near this container's floor.
  - Task 13 has real browser coverage: keyboard transport, signed-URL refresh
    with playhead preservation, the failed-refresh recovery path, and the sprite
    timeline, all passing on Chromium, Firefox, and WebKit.
  - Both MinIO images now come from MinIO's own `quay.io` registry at the same
    releases and digests, because anonymous Docker Hub pulls started failing from
    CI. See the verification record.
  - Still open, recorded there: no single test drives a queued job through the
    real `transcode_job`/`thumbnail_job` handlers end to end against object
    storage, and `Shoulder Dev` has not received `0006`.
- The block was requested as "Task 9 durable job table, Task 10 ffmpeg → HLS". That
  contradicts `docs/06-tasks.md` (Task 9 is the resumable upload UI, Task 10 is the
  durable queue, transcode is Task 11) and HLS is forbidden by `AGENTS.md` rule 8 and
  ADR 0001. The conflict was raised before implementation and the owner chose the
  repository-canonical scope. No ADR was overturned and nothing in the block
  transcodes.

## Task 3 local implementation

- Next.js magic-link request, PKCE callback, neutral signed-in page, proxy refresh,
  sign-out, and same-origin identity BFF. `/v1/me` remains reserved for Task 4.
- Supabase SSR `getClaims()` plus live Auth session checks; no trust in the
  `getSession()` user object, browser IDs, or editable role metadata.
- FastAPI independently validates asymmetric JWKS signatures, issuer, audience,
  expiry, subject/session UUIDs, and live session existence. Copied cookies and
  tokens fail after sign-out; no product permissions are inferred.
- HttpOnly, host-only, SameSite=Lax cookies; Secure for HTTPS; explicit loopback
  HTTP development exception. Fixed redirects, origin/host checks, no-store
  responses, and suppressed development callback query logging.
- Dependencies pinned: SSR 0.12.6, Supabase JS 2.115.0, server-only 0.0.1,
  PyJWT[crypto] 2.13.0. Lockfile changes are limited to their dependency graphs.
- Final `scripts/check-auth.ps1`: all six real Chromium/Firefox/WebKit auth tests
  passed, including expired-token refresh, copied-cookie/token rejection after
  logout, replay, and rate-limited resend survival. No tests skipped or weakened.
- Final `scripts/check.ps1`: Biome, TypeScript, five Node policy/repository tests,
  Ruff, strict mypy, nine Python tests, generated contracts, production build,
  browser-secret bundle scan, and three health-shell browser tests passed.
- Dependency audits and `git diff --check` passed. Final cleanup left zero Auth
  users and no `app` schema; all containers stopped and `docker ps` was empty.
  Docker's recurring stale socket startup issue was repaired without resetting
  data; Desktop 4.90.0 was observed after continuation, not installed by this run.
- Exact commands, repairs, security review, file inventory, and limitations:
  `docs/task-3-verification.md`.
- Deployment, production-domain/callback configuration, and production auth
  verification remain deferred. Task 3 PR handoff is authorized; no merge or Task 4 work.
- PR #3 merge-gate review repaired missing no-store headers on Auth HTTP/network
  outages and missing configuration. Regression tests cover all three paths.
  The BFF field-growth suggestion is deferred: the current FastAPI response model
  already enforces the identity-only contract. Merge is authorized after checks pass.

## Task 2 completed work and verification

- Added local CLI bootstrap, Supabase configuration, digest-pinned MinIO Compose,
  local lifecycle/recovery scripts, and a credential-free root `.env.example`.
- CLI **2.116.0**, official GitHub release Windows amd64 zip, SHA256
  `d88832770615c915e1782af99ba6475afcfdc026f939214940f7eea9aaa2341e`;
  installed only in ignored `.tools/supabase`. Needed to own local Auth/Postgres.
- Docker Desktop **4.89.0**, installed with winget from Docker's official
  `https://desktop.docker.com/win/main/amd64/238018/Docker%20Desktop%20Installer.exe`,
  verified installer SHA256 `854626704af28a160d5af68b96b3e32eacf08ab397ce6c12eb02a04788d73681`.
  Includes Docker CLI/Engine **29.7.2**, Compose **5.5.0**; required for the
  documented Linux containers. No cloud account or resource created.
- WSL **2.7.13.0**, kernel **6.18.33.2-2**, now available after the owner's host
  setup. Microsoft WSL is Docker's Linux container backend; all development
  commands and repository files remain Windows-native in `D:\Shoulder`.
  Source: `https://learn.microsoft.com/en-us/windows/wsl/install`.
- Initial CPU flags suggested disabled virtualization; `HypervisorPresent=True`
  contradicted that interpretation. Docker logs established the actual blocker
  was missing WSL. It is resolved; `docker info` returns **29.7.2**.
- ADR 0013 records the CLI's explicit rejection of Postgres 16 and the local
  Postgres **17.6.1.165** image. ADR 0015 supersedes its production 16 target:
  Supabase has no 16 major, so local and production both contract Postgres 17.
- Bootstrap/checksum, generated TOML parsing via `supabase services`, Compose
  validation, PowerShell parsing, and destructive-check opt-in rejection passed.
- Task 1 check found missing `.mjs` LF policy after branch checkout; added it to
  `.gitattributes` and normalized four files with Biome; no logical application
  changes. The full regression rerun passed.
- `scripts/check-infra.ps1 -DiscardLocalData` passed both in the canonical
  checkout and a fresh local clone with the uncommitted source overlaid, fresh
  CLI installation, and fresh local credentials. Implementation hashes matched.
  Verified idempotent bootstrap/start/migrate, health, pinned images, loopback
  ports, denied anonymous reads, restart persistence, interruption/recovery,
  and empty reset. Final database check returned zero Auth users and no `app` schema.
- `scripts/check.ps1` passed all checks: Biome format/lint, TypeScript, two
  repository/font tests, Ruff format/lint, strict mypy, API unittest, generated
  contract drift, production build, three browser tests, and `git diff --check`.
- `pnpm audit --audit-level=low` and `uv run --locked pip-audit` passed with no
  known vulnerabilities. Full commands and failures/repairs are recorded in
  `docs/task-2-verification.md`.
- Windows initially blocked Ruff 0.16.6. Its executable matched the official
  release checksum. On 2026-09-06 the same executable was allowed under the
  unchanged Windows policy; version, format, lint, and full regression passed.
  No security policy was disabled, changed, or bypassed.
- Docker's stale socket startup error was repaired by preserving its two
  socket-only runtime directories under backup names, then restarting. No
  factory reset occurred. Docker's native localhost-default binding is enabled;
  its previous settings are backed up. Details are in the verification record.
- Local services are stopped; Docker remains available. Ports on start: 54321,
  54322, 54324, 9000, 9001. Start: `scripts/infra.ps1 start`; stop preserves data;
  reset/recovery tests require explicit `-DiscardLocalData` and affect only
  Shoulder local volumes. No external account or approval blocker remains for Task 2.
- Source and diff review found no secrets, product data, widened authorization,
  or unintended source files. Task 3 and all later functionality remain absent.
- No application dependencies, schema, RLS, product routes, or real data added.

## Completed work

- PR #1 review repairs: reusable SVG accessible names no longer depend on fixed
  IDs; Fly's Dockerfile path resolves relative to `infra/fly.toml`. Full local
  quality checks and the config-path assertion passed. Hosted quality and Bugbot
  passed before merge; deployment remains pending approval.

- Documentation reconciliation and font prerequisite update are complete.
- Task 1 has web/API/worker/contracts/infra boundaries, exact dependency pins and lockfiles, environment examples, secret-file exclusions, generated health contracts, and pull-request CI.
- The owner-approved mark and wordmark in `assets/brand/` validate and render as inline currentColor SVG components. No geometry or approved typography was changed.
- `@fontsource-variable/inter-tight` resolved version **5.3.0** is pinned in `apps/web/package.json` and `pnpm-lock.yaml`. WOFF2 assets are self-hosted with `next/font/local`; no runtime Google Fonts request. The included SIL Open Font License is preserved verbatim in `apps/web/public/licenses/inter-tight-OFL.txt`.
- Local web and API `/health` both return HTTP 200 with `{"status":"ok"}`.
- Task 1 added no database, migrations, authentication, RLS implementation, storage, jobs, video, CV, or sample player data. Task 2 adds only the local infrastructure documented above.

## Toolchain decisions

- Existing Windows-native Node **24.11.1**, npm **11.6.2**; no system-wide installation.
- pnpm **11.25.0**, selected explicitly through `npm.cmd exec --yes --package=pnpm@11.25.0 -- pnpm`; not a Codex-only binary.
- uv **0.12.10**, official GitHub Windows archive with verified SHA256, in ignored `.tools/`.
- CPython **3.11.16**, installed by uv into ignored `.tools/python/`; environment in `.venv/`, uv cache in `.cache/uv/`.
- CI uses the same pinned versions; Vercel may use a newer managed Node 24 patch.
- ADR: `docs/decisions/0012-task-1-local-acceptance.md`. Exact dependency versions, rationale, failures, and repairs: `docs/task-1-verification.md`.

## Verification

All of these passed. Exact commands and individual outcomes, including diagnostic
failures and reruns, are recorded in `docs/task-1-verification.md`.

- `.\scripts\bootstrap.ps1`: pinned tooling, `uv sync --locked`, `pnpm install --frozen-lockfile`, and browser install.
- README commands: `npm.cmd exec --yes --package=pnpm@11.25.0 -- pnpm dev:web` and `.\.tools\uv.exe run --locked python -m uvicorn services.api.main:app --host 127.0.0.1 --port 8000`; both `Invoke-RestMethod` health checks returned ok; shell returned 200.
- `.\scripts\check.ps1`: Biome format/lint, TypeScript, two Node repository/font tests, Ruff format/lint, strict mypy, Python API test, deterministic generated-contract drift check, production build, three browser smoke projects, and `git diff --check`.
- `npm.cmd exec --yes --package=pnpm@11.25.0 -- pnpm audit --audit-level=low` and `.\.tools\uv.exe run --locked pip-audit`: no known vulnerabilities.
- `pnpm licenses list --json`: dependency license inventory reviewed; included font license retained.
- Chromium, Firefox, WebKit: health, original SVG paths/viewBoxes, same-origin WOFF2, weights 400/500/600, license response, no page errors, axe checks; 27 screenshots across nine sizes. 320px and 1440px screenshots visually inspected.
- Final source/diff inspection: no secret values, product data, authorization surface, or out-of-scope implementation; secret-bearing local files ignored. No tests skipped or weakened.

## Remaining approval and operational inputs

| Input / work | Needed by | State |
|---|---|---|
| Explicit deployment approval, Vercel/Fly targets, region, accounts/access | Public deployment | Done: web and API on Vercel, worker on GitHub Actions (ADR 0028) |
| Hosted pull-request CI | Final Task 1 evidence | Passed on PR #1, including its review repairs; merged |
| Repository visibility | Before external publication/real-data use | Unverified and unchanged; owner authorized local Task 1 scope |
| Additional approved SVG variants / raster derivatives | Before their placements ship | Two Task 1 sources supplied; other placements deferred |
| Production domains | Before production auth acceptance/deployment | Owner choice outstanding; localhost Task 3 is authorized |
| Coach/organization footage permission and participant notice | Before real footage or minors' data anywhere | Owner confirmation required |
| Season end timestamp, shared-footage erasure policy, responsible deletion/incident operator, actual provider backup expiry at most 30 days | Before real-data onboarding / Task 22 gate | Owner confirmation required under ADR 0009 |

## Known limitations

- Hosted Task 1 CI passed. CI is configured on pull_request and runs the shared local quality script; each later PR must pass its own checks.
- Real-phone checks of the deployed site are not recorded.
- Browser engines on Windows are not evidence of tests on physical iOS/Android devices.
- Task 3 adds neutral authentication controls only; product isolation, drafts, media, and CV load-bearing tests remain later-task work and are not claimed complete.
- Remaining product, retention, privacy, and CV decisions stay governed by `docs/00-decisions.md` and ADRs 0001–0011.

Recommended next local command: `.\scripts\infra.ps1 start`.

## Project Block 2 local implementation

- Task 8: `app.game`, `app.video`, `app.video_upload_part` with forced RLS and
  column-level write grants; `services/api/storage.py` wrapping pinned `boto3` for
  multipart start/sign/list/complete/abort, object existence, and object-specific
  signed GET; nine coach routes in `services/api/video.py`. Object keys are
  `originals/{video_id}/source.{ext}` derived from the generated id and a three-entry
  extension allowlist, never from a submitted filename. Parts are reconciled from
  `ListParts`, never claimed by the client.
- Task 9: `/coach/upload` with match creation, file validation, three concurrent part
  PUTs straight to storage, `localStorage` resume hints, server-authoritative
  reconciliation, reselect-the-same-file recovery, and the exact `docs/05-ui.md`
  tab-closure copy. Five same-origin BFF routes, each naming one fixed upstream path.
- Task 10: `app.processing_job` with idempotency keys, `FOR UPDATE SKIP LOCKED`
  claims, leases, heartbeats, exponential backoff to a five-minute ceiling,
  cooperative cancellation, bounded terminal failure, and a stale-lease sweeper;
  `services/worker/` runs it as a separate process with no HTTP surface. No
  production handler ships in this block, so enqueued rows wait for Tasks 11 and 12
  rather than burning attempts.
- Three review passes (implementer, independent reviewer, and the pull request's
  automated reviewers, across four rounds) produced 21 findings; all are fixed or explicitly
  accepted, with regression tests, in the verification record. The load-bearing ones
  were a rolled-back rejection state, a shutdown that recorded an in-flight job as
  cancelled, a completion race that reported 503 for an upload that succeeded, and a
  botocore exception chain that could have carried an object key into a worker log.
- Proofs: a 2 GB file through the real multipart path in 13 s over 64 parts; two
  workers claiming 100 jobs with no double execution, stable across three runs; a
  browser upload interrupted, reloaded, reselected, and resumed without repeating a
  completed part, on Chromium, Firefox, and WebKit.
- `boto3` 1.43.91 is the one new production dependency; the rationale is recorded in
  `docs/projects/project-02-video-ingest-durable-work.md`.
- No ML, CV, scoring, ranking, comparison, parent surface, or player-facing text was
  added. No existing test was skipped or weakened; `tests/roster.spec.mjs` extended its
  fixture truncation list because `app.game` now references `app.team`.

## Independent Task 4 review

- Fixed revoked-player access, restricted bootstrap to a separate operator role, and removed role/grant artifacts on base downgrade; ADR 0016 records the operator boundary.
- The previous linked-development blocker is resolved by the `Shoulder Dev` deployment, which is the development project for all later work.
- Independent verification: 38 real Supabase DB tests and 38 exact-image CI-fixture tests passed; up/down/up and role cleanup passed; 6 real auth browser tests and the full check passed.
- Final delta review: confirmed Shoulder Dev revision and remote role separation read-only; strengthened the local-version guard regression and corrected superseded deployment-blocked statements.
- Final delta checks: four repository tests, disabled-guard mutation check, full `check.ps1`, and `git diff --check` passed.

---
name: skill-okp
description: End-of-session routine for bugBox. Use only when the user's whole message is "okp".
---

# okp – end of session

If the Skill tool does not know skill-okp, read this file and follow it. Run the steps in order. Stop and report if a step fails and cannot be fixed.

0. **Anything to push?** Run `git fetch origin main`. If `git status --porcelain` is empty and `git rev-list --count origin/main..HEAD` is `0`, write "Do main není co pushnout, smoke nespuštěn." and stop: skip all steps below.
   Other sessions may have pushed to main meanwhile: that is normal. Commit open changes, then merge main into the session branch now, before the smoke test: `git fetch --unshallow origin main` if the clone is shallow, then `git merge --no-edit origin/main`. Resolve conflicts yourself by CLAUDE.md, section Workflow (parallel threads). If main brought new commits and this session changed code, set `GAME_VERSION` = main's version +1 minor.
1. **Smoke test.** Run `node .claude/tool-smoke-test.cjs` from the repo root. It may run only when the user writes okp. On `SMOKE BLOCKED` look at the user's last message:
   - It is not exactly "okp": stop and report.
   - It is exactly "okp": the hook did not load (session started outside the repo). The user allowed this fallback: set the token with `printf '{"prompt":"okp"}' | node .claude/tool-smoke-test.cjs --arm`, rerun the test, go on without asking and add one line about it to the report (step 6).
2. **Errors.** If it prints `SMOKE FAIL`, list each error in one line, fix the code, bump `GAME_VERSION` (core.js line 1, +1 minor) and rerun step 1. Repeat until `SMOKE OK`.
3. **File map.** Write the file and symbol changes collected during the session into `.claude/rules/<file>.md` (section Area or Symbols; also `terms-detail.md`, `ecs-components.md`, `saved-data.md`, `tools.md` when they are affected). A new game file gets its own rule file with a `paths` header and 1 router line (max 120 characters) in CLAUDE.md; a removed file loses both. Change CLAUDE.md only for that, for Terms and for Naming rules; keep it under 14 000 characters.
4. **Commit.** Stage only the files changed in this session (`git add <files>`, never `git add -A`). Message format = CLAUDE.md, section Workflow (first line `vX.Y: <main changes for the player>`, X.Y = current `GAME_VERSION`, blank line, the list of all changes of the session in English).
5. **Main.** Push the session branch, then `git fetch origin main`. If `git rev-list --count HEAD..origin/main` is not `0`, another session was faster: merge main as in step 0 and repeat from step 1. Else push with no merge commit: `git push origin HEAD:main`. A push rejected as non-fast-forward = the same: merge main, repeat from step 1 (max 5 rounds, then report). Never force push.
6. **Report.** Write 1 line in player words about changes merged in from other sessions (skip if none), then `vX.Y` and https://mztcz.github.io/bugBox/ . Nothing else (except the fallback line of step 1): no Pages delay note, no test artifact offer. Do not publish the test artifact.
7. **Session.** Do not delete the session branch (the proxy refuses it). Do not archive this session yourself: the final reply would be lost. Do not tell the user to archive it. Never create a new session; the user creates sessions manually.
Retry `git push` / `git fetch` up to 4 times on network errors (2 s, 4 s, 8 s, 16 s).

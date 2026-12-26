# Token & Efficiency Rules (milad-portfolio)
1. **No Auto Browser:** NEVER open the built-in browser or take screenshots unless explicitly asked.
2. **Zero-Token First:** Run `npm run build` / `npx tsc --noEmit` / linter before spending tokens.
3. **Targeted Scope:** Read only the needed file/line range. Ignore `node_modules/`, `dist/`, lockfiles.
4. **File Size:** Keep components/modules modular (optimal ~250 lines, max 350 lines).
5. **2-Strike Circuit Breaker:** Stop after 2 failed attempts and report in max 3 short Persian lines.
6. **Auto-Inject Stack Tools:** Whenever adding a new feature or tool, auto-configure matching zero-token checks (pre-commit line guard, CI, linters).
7. **Monthly Tech & AI Radar:** Monthly (and on new tasks), check for newer AI/zero-token/DSGVO tools for this stack and backport useful upgrades.

## Control Tower & Proactive Guardrails (Portable — Any Machine/Cloud)
8. **Real-Time Queue Capture:** Whenever a task, follow-up, or idea is raised or deferred in chat, immediately persist it to `asautoengine-skills-hub/state/pending_queue.json` (DSGVO-safe, no PII/secrets) so nothing is lost if the chat is closed or deleted. Never use Google Calendar.
9. **Proactive Blind-Spot Check:** Before proposing or coding any plan, proactively check for portability (multi-PC/cloud paths), data-loss risks, edge cases, and missing project links without waiting for the user to ask.
10. **Latest Project Context:** Read `asautoengine-skills-hub/config/projects_registry.json` (`latest_context_ref` + `subgroup`) first so work always uses the latest state of the active project/subgroup.
11. **3-Line Persian Action Footer:** When tasks are open/pending or executing multi-step work, end replies with 3 separate Markdown bullet lines in pure Persian (no backticks, no English words inside the card to avoid RTL/LTR scrambling):
    - **انجام شد:** (خلاصه یک‌خطی به فارسی ساده)
    - **منتظر دستور:** (فهرست شماره‌دار فارسی یا «موردی نیست»)
    - **اقدام سریع:** ۱) اجرا | ۲) بعداً | ۳) بایگانی
12. **Proof-Before-Done Gate (Zero-Tolerance):** Never report a task or fix as "done" from memory. Before replying, run and verify actual machine proof: `dotnet test`/`node --check`/HTTP `200`, `rg` confirming the exact new handler/code exists in the target file, and UTF-8 BOM on Windows PowerShell `.ps1` files with Persian text.

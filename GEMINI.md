# Machine-First Rules (milad-portfolio)
1. **SSOT = CI:** All enforceable rules (syntax, DSGVO, cache-busting `?v=`, no prose `.md`, UTF-8 BOM) live in `.github/workflows/zero-token-ci.yml`. Every change MUST pass `machine-gate`.
2. **Scope & Size:** Read only needed line ranges; keep code files ≤ 350 lines. Never auto-open browser.
3. **2-Strike Circuit Breaker:** Stop after 2 failed build/test attempts and report in max 3 short Persian lines.
4. **Proof-Before-Done:** Never report done without machine proof (`zero-token-ci.yml` / `dotnet test` / `node --check` / `rg`).
5. **Queue & Footer:** Persist deferred tasks to `asautoengine-skills-hub/state/pending_queue.json`. End multi-step replies with the 3-line Persian Action Footer.
6. **Mandatory GitHub Gate:** Never report code changes as done until `git add`, `git commit`, and `git push` succeed; always show the commit hash in the final reply.

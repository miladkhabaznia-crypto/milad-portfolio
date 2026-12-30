# Machine-First Rules (milad-portfolio)
1. **SSOT = CI:** All enforceable rules (syntax, DSGVO, cache-busting `?v=`, no prose `.md`, UTF-8 BOM, `node --check`) live in `.github/workflows/zero-token-ci.yml`. Every change MUST pass `machine-gate`.
2. **Scope & Size:** Read only needed line ranges; keep code files ≤ 350 lines. Never auto-open browser.
3. **2-Strike Circuit Breaker:** Stop after 2 failed build/test attempts and report in max 3 short Persian lines.
4. **Proof-Before-Done:** Never report done without machine proof (`zero-token-ci.yml` / `node --check` / `rg`).
5. **Queue & Footer:** Persist deferred tasks to `asautoengine-skills-hub/state/pending_queue.json`. End multi-step replies with the 3-line Persian Action Footer.
6. **Mandatory GitHub Gate:** Never report code changes as done until `git add`, `git commit`, and `git push` succeed; always show the commit hash in the final reply.

```json
{
  "repo": "milad-portfolio",
  "rules_schema_version": "2.1.2",
  "stack": "static_web",
  "verify_commands": [
    "node --check (all JS/MJS)",
    "zero-token-ci.yml (DSGVO, JSON, ?v= cache-busting)"
  ],
  "optional_global_tools": [
    "biome"
  ],
  "allowed_md": [
    "GEMINI.md",
    "SKILL.md"
  ],
  "pre_commit_hook_policy": "fail_closed_hub_aware",
  "auto_inject_stack_tools": false,
  "mandatory_github_gate": true
}
```

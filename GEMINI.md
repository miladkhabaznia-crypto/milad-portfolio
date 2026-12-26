# Token & Efficiency Rules (milad-portfolio)
1. **No Auto Browser:** NEVER open the built-in browser or take screenshots unless explicitly asked.
2. **Zero-Token First:** Run `npm run build` / `npx tsc --noEmit` / linter before spending tokens.
3. **Targeted Scope:** Read only the needed file/line range. Ignore `node_modules/`, `dist/`, lockfiles.
4. **File Size:** Keep components/modules modular (optimal ~250 lines, max 350 lines).
5. **2-Strike Circuit Breaker:** Stop after 2 failed attempts and report in max 3 short Persian lines.
6. **Auto-Inject Stack Tools:** Whenever adding a new feature or tool, auto-configure matching zero-token checks (pre-commit line guard, CI, linters).
7. **Monthly Tech & AI Radar:** Monthly (and on new tasks), check for newer AI/zero-token/DSGVO tools for this stack and backport useful upgrades.

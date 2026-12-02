# AI Agent Practical Creation Guide (PWA)

150 hands-on guides for building 2026 AI agents with Hermes, Claude, Lovable and n8n. Works offline and installs as an app.

## Deploy in 5 steps
1. Unzip `aiagentpracticalcreationguide-pwa.zip`.
2. Open your empty GitHub repo `esp046-cyber/aiagentpracticalcreationguide`.
3. Upload every file and folder to the repo root (including `.nojekyll` and `.well-known`), or use `git add . && git commit && git push`.
4. Commit to the `main` branch.
5. Go to Settings → Pages → Deploy from branch → `main` / (root) → Save.

Live at: https://esp046-cyber.github.io/aiagentpracticalcreationguide/

## Notes
- Guides are in `js/guides-data.js` (150 entries, AG-001 to AG-150).
- Verify commands against each tool's current docs before relying on them in production.
- Bump `V` in `sw.js` each time you change files so installed copies update.

# Rollback thresholds and procedure (static deploy)

**Status: proposed, not exercised.** Nothing was deployed. Thresholds need SRE and owner confirmation.

## Thresholds — roll back on any one

| Signal | Threshold (proposed) | Why |
|---|---|---|
| Canonical disclaimer missing from any served HTML page, incl. 404/empty | any occurrence | G3 is a hard release gate |
| Prohibited copy served (medical, dosing, legality claim) | any occurrence | real user harm; content freeze immediately |
| 5xx responses | >1% of requests over 5 min | deploy-induced failure |
| 404s on previously working routes | any route in the manifest | broken links or bad rewrite |
| HTML page count served vs artifact manifest | any mismatch | partial deploy |
| CSS/JS asset non-200 | any | broken layout or filtering |

Pre-deploy checks follow [github.com](https://github.com/Indium-AI-Labs/indium-agentkit/blob/ac340dab4f53ea079c62dbade253ac09fd4bef4b/skills/deployment-safety/SKILL.md). SRE owns interpreting live telemetry after release.

**Unknowns before these bind:** hosting platform, whether traffic splitting exists, the SLO baseline, and who may authorise rollback.

## Procedure

1. **Announce and record** — timestamp, artifact hash of the failing deploy, stage (preview/limited/full).
2. **Redeploy the previous known-good artifact by hash**, not a rebuild. Static rollback is a redeploy; never edit live files.
3. **Purge CDN cache** for HTML and assets; confirm the old hash is served.
4. **Verify** the canonical disclaimer on `/`, `/strains`, a detail page, `/compare`, `/education`, `/404`; asset 200s; compare route renders selected strains.
5. **If there is no prior good artifact** (first release): unpublish to a holding page carrying the disclaimer rather than leaving a broken site up.
6. **Freeze content edits** until the root cause is logged.
7. **Close** by mapping the failing check to G1–G7 and adding a regression test.

Do not roll forward by patching production.

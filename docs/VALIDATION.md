# Final submission polish - December 5, 2026

The existing React/FastAPI/SQLite architecture, scoring weights, data sources, saved drafts, and both example drafts are preserved.

## Audit findings and changes

- The live ADC example returned usable results with OP.GG patch 16.23 excluded from scoring against the pinned 16.21.1 roster. Preserved this safeguard and added prominent fallback/matchup disclosures beside the explanation.
- Load ADC example now restores the initial four-champion ADC demo; the original top example remains separately available.
- Moved saved drafts after the draft editor, bringing the role/pool earlier in the initial flow.
- Moved the selected champion and Why it works above alternative cards; adjusted mobile cards, labels and tab targets. Detail navigation is sticky and precedes long evidence panels.
- Added a numerical #1/#2 comparison from existing factor contributions, with explicit tie behavior and no win-probability claim. This responds to actual feedback reported by the developer.
- Neutral factors are no longer called strengths by the deterministic explanation template. Rankings and numeric scores are unchanged.
- Added loading guidance and a public-facing network-recovery message. Incomplete allied profiles no longer imply a proven composition weakness; empty opportunities headings are omitted.
- Runes/core items precede shopping notes. General advice respects historical-source labels rather than implying every displayed build came from OP.GG.
- README now leads with problem/product/features/limitations, correct deployment status, the ADC demo, three user-reported feedback examples and a timed pitch outline. No adoption counts or survey results are fabricated.

## Verification

- Backend: 83 tests passed, including new provider-outage ADC integration and neutral-evidence explanation checks. One existing dependency deprecation warning remains.
- TypeScript/Vite production build passes; frontend formatting passes.
- Browser suite: 13 scenarios, including desktop 1440px and mobile 390 x 844 ADC flows, builds, scores, return to draft, no horizontal overflow, loading/recovery, persistence, other roles and source disclosures.
- Desktop and mobile screenshots in ignored `.test-artifacts/final-adc-*` were visually reviewed.
- Browser tests use disabled live statistics; provider outage is injected in a backend integration test. Production inspection separately confirmed the actual OP.GG patch-mismatch behavior. Tests do not prove future provider availability.

## Production release

Application commit `8623e4df884071dd1667138b87e1e928cc018949` was deployed to the existing AWS server on December 5, 2026 after [GitHub CI passed](https://github.com/mohidansari124/ai-league-draft-assistant/actions/runs/47579570993), including Docker build and persistence smoke testing. Both public hostname health checks returned HTTP 200 over verified HTTPS. The live browser flow confirmed the ADC example, Ashe/Caitlyn comparison, labeled historical builds/runes, all eleven score factors, and return to draft. No migration or additional resource was needed.

## Intentional limits and recording risks

- No schema change, account system, anonymous feedback endpoint, scraper expansion or new data provider. A feedback form URL was not supplied; the actual feedback examples are documented instead.
- Draft pasting is a future idea, not an implemented feature.
- Data remains pinned to Riot 16.21.1. A patch refresh would change demo inputs and requires separate validation. Historical 14.24 builds remain explicitly labeled, not represented as current recommendations. Some champions have kit/research links rather than verified builds.
- Live statistics can change rankings or take up to the existing 18-second collection budget (plus optional explanation time if enabled). Production uses template explanations. Rehearse once before recording and keep fallback/source labels visible.
- GitHub reports the repository as public, so the submission link is accessible without collaborator access. Video capture/submission and permission-safe attribution of feedback remain the student's tasks.
- Release uses the existing manual AWS procedure in DEPLOYMENT.md; no additional cloud resource or migration is required. CI is verification, not automatic deployment.

---

## Earlier validation history

# Full-roster and real-statistics validation

Verified on Windows with Python 3.12.14 and Node.js 24.19.0.

- **47 passing backend tests**: existing scoring/API checks plus all 173 champions, actual influence of statistical inputs on ranking, low-sample shrinkage, wrong/unknown patches, selected-champion counter perspective, safe compact-response parsing, identity aliases, cache hit/expiry, failures, and unreviewed trait neutrality.
- **6 passing browser scenarios**: original draft/results flows, all roles, partial drafts, pool/search/editing, failures, keyboard focus, mobile overflow, and adding champions outside the original sample roster.
- **Production build passes** with TypeScript and Vite.
- **Real provider smoke checks** succeeded for the four demonstration top champions, Kai'Sa, Nunu & Willump, Akali and Locke. These are real OP.GG responses, separate from mocked unit tests.
- A browser smoke check against the live-enabled local servers confirmed OP.GG mode, patch 16.18, real sample counts, observed core builds/runes for all three recommendations, no browser runtime errors, and no horizontal overflow at 390px.
- Desktop and mobile screenshots under ignored `.test-artifacts/` were visually reviewed.
- No paid AI inference was used. Explanations remain deterministic by default.

The source does not expose every matchup or a region filter. Composition traits remain heuristic, with unreviewed champions handled neutrally. See DATA_SOURCES.md and SCORING.md for precise scope.


## Focused ADC notebook validation — 2026-09-17

- 60 backend tests pass, including all four focused champions, all 36 non-mirror combinations of their plans with ten opponent notes, source links, absent coverage, role gating and already-picked exclusions.
- Seven browser scenarios pass. The new scenario checks the default pool, four recommendations, source attribution, enemy threats, build scope labels and 390px overflow. It was rerun after final four-card desktop styling.
- Production TypeScript/Vite build passes. Mobile notebook screenshot reviewed.
- Live API smoke check returned OP.GG patch 16.18 builds and four advice notes for each of Draven, Twitch, Caitlyn and Ashe against the Jhin/Nautilus example. Frontend HTTP 200 verified and preview restored.
- Guide summaries are qualitative and do not change numeric scores. No scraper or Reddit integration is enabled.

# Change log / 技术变更记录

All changes below are AI-assisted engineering work on the independent candidate, not contest application text. The original repository and imported music are not modified or copied.

## Current iteration

| Commit | Actual improvement | Verification |
|---|---|---|
| 9ad4581 | Lock catalog while a song duel is active; explicit cancel clears the pending turn before editing. | Added MoonBit lock/cancel test; 8/8 tests; page and LAN checks. |
| f6b8f65 | Trim metadata, reject case-equivalent duplicate titles and enforce field limits in MoonBit, not merely HTML. | 9/9 MoonBit tests plus page/LAN checks. |
| 0e0720a | Audio preparation watchdog, late-start cancellation and hidden-page protection; retry on stalled decoding. | Actual packaged module with mock Audio pending/reject scenarios. |
| 7d4cf3c | Export validated local metadata-only JSON; import into rebind templates without audio/filenames/paths. | Manifest format/rejection tests and packaged UI tests. |
| a14abcd | Search library by title/artist/genre/category, separate sort options, visible count/MB. | Packaged UI search and sorting checks. |
| 1b019ff | Alternate the starting player when friends choose replay, while keeping equal turn counts. | 10/10 MoonBit tests and packaged page/replay and LAN tests. |
| ec332b3 | Host-only end-room, rotate PIN, invalidate old credentials and make fresh seats for another group. | Local HTTP server, two independent page-script clients plus reconnection and room-rotation regression. |
| 8057fca | Move keyboard focus through play/answers/reveal/results and add semantic labels and non-color answer cues. | Exact final page with simulated DOM focus assertions. |

The CI pipeline now also runs the independent manifest test and checks the actual built HTML for exact embedded modules, offline security policies and absence of packaged audio or external assets.

## Verification boundaries
- Official MoonBit compiler installed in the independent cloud workspace; actual check, build and test run (11/11 passed). Offline DOM and player File/Audio mocks run the actual compiled logic.
- LAN networking exercised through real local HTTP with two independent browser-shaped VM clients.
- Actual desktop/mobile browser and real user audio remain untested in this iteration. Official Playwright Chromium download was denied with HTTP 403; no attempt was made to evade access restrictions.
- User audio is neither bundled nor published. No protected song files were fetched or reproduced.

- LAN text duel now follows the same correct-answer-count victory rule as song mode. Four late correct answers beat three fast correct answers; equal correct counts tie. Tests cover both outcomes in MoonBit and winner/score consistency in the actual HTTP room. Legacy standalone text-mode.html remains explicitly labeled as historical.

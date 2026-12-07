# Midrash Exploration Portal — phase A (beta)

*Hebrew summary at the bottom · תקציר בעברית בסוף המסמך*

A static, dependency-free landing site that gathers the small tools built in the lab for examining a midrashic text **along its whole length** (clusters, change points, style, sources, text reuse). **Phase A involves no new tool development**: tools are packaged as they are, or linked. Everything is marked as a **preliminary beta for first feedback**.

It is also meant as the seed of a later exploratory VRE for midrash research: `tools.js` is a registry of tools (id, group, mode, entry points, credit, caveat) from which the pages are generated.

## Run locally
```
python serve.py        # http://localhost:8800   (PORT=xxxx to change)
```
Use an HTTP server, not a double-click on `index.html`: the three Yalkut dashboards `fetch()` JSON files and show a drop-zone page under `file://`. (The landing page itself works from `file://`.)

## Deploy (GitHub Pages)
No build step and no server code: push the folder contents as the root of a repository (e.g. in the `elijah-DHLab` organization), enable Pages on the main branch. All paths are relative, so it also works from a sub-path. Total size ~21 MB (the largest file is `tools/yalkut/data/yalkut_chunks.json`, 14.8 MB).

## Structure
```
index.html          bilingual (he/en) landing page; cards generated from tools.js
viewer.html         in-portal viewer: tool inside an iframe, with a tab per entry point, language switch and beta strip
tools.js            THE manifest (JSON inside `window.PORTAL = {...}`): site texts, groups, tools
assets/             portal.css, portal.js (shared helpers), beta-ribbon.js (badge injected into every embedded tool), thumbs/
tools/<id>/         embedded tools (copies, see below)
build/make_portal.py  rebuilds tools/ from the source folders in MyVibeCoding (only works inside that tree)
serve.py            local test server
```
**Adding a tool:** add an object to `tools` in `tools.js`. `mode: "embed"` → files under `tools/<id>/`, opened in `viewer.html` (a button for each item in `entries`). `mode: "link"` → opens the external address in a new tab. Texts are `{he, en}` pairs. `feedback_url` in `site` is empty on purpose: **fill it in** (form or mail) and a feedback button appears in the footer.

**The beta ribbon:** `make_portal.py` injects one line, `<!-- portal-beta-ribbon --><script src="../../assets/beta-ribbon.js"></script>`, before `</body>` of each embedded HTML page. This is the only change made to the tool files.

## What is in the portal

| Card (id) | Mode | What it is | Files / data | Origin (lab folder) |
|---|---|---|---|---|
| Textual variation (`textual-variation`) | embed, 3 pages | chunk strip, cluster profile, variation test; 139 works, 64,838 chunks of 50 words, 7 clusters | 3 HTML + `stats.js` + `data.js` (2.7 MB) + `data_dictionary.md` (v1, not final) | `textual-variation-dashboard/`; algorithm: Adi Cholev |
| Cluster analysis, Rabbah (`rabbah-clusters`) | embed, 3 pages | Exodus Rabbah v5 (1,882 chunks, 15 clusters, 52 parashot), Deuteronomy Rabbah v1 (701 chunks), Exodus Rabbah split test v1 | single self-contained HTML files, data embedded | `shmot-rabbah-dashboard/`, `devarim-rabbah-dashboard/`, `shmot-rabbah-split-test/` |
| Stable change points (`changepoints`) | embed | PELT change-point stability in the five Rabbah books (2,720 runs per book) | single HTML, data embedded (1.1 MB) | `midrash-changepoints/`; run data: Adi Cholev (read-only Drive folder; the source xlsx files are NOT included) |
| Yalkut Shimoni (`yalkut`) | embed, 3 pages | style classifier (6 styles) + best-parallel source for every ~50-word chunk | 3 HTML + `data/` (needs HTTP) | `packages/yalkut-source-style-dashboards/` |
| Oppenheim 128 overview map (`oppenheim128-map`) | embed | prototype of two display modes for ACT matches of the anthology manuscript | single HTML + `data/overview_map_data.json` | `oppenheim128-overview-map-handoff/` (canonical copy); its README is included |
| Midrashic Cluster Explorer (`cluster-explorer`) | link | Adi Cholev's automatic-clustering interface | https://hamatate.labgen.info/midrash/ (the old `mce.labgen.info` address redirects here) | lab server |
| Text-reuse explorer, Oppenheim 128 (`kashi-explorer`) | link, 2 items | Noam Kashi's app and report | https://kashi-noam.github.io/Oppenheimer-manuscript-text-reuse-analysis/ (`app/#matches`, `report/`) | GitHub Pages |
| The borrowing line in midrash (`borrowing-line`) | link | Adi Cholev's 4-word-sequence text-reuse view of 35 works | https://claude.ai/artifact/V8DHAJUsJNtxbzVHqsEfAX | currently a Claude artifact |

Per-tool documentation that already exists: `tools/yalkut/README.md` / `README.he.md`, `tools/oppenheim128-map/README.md`, `tools/textual-variation/data_dictionary.md`.

**Deliberately excluded:** the unfinished unified Yalkut site (`packages/yalkut-unified-dashboard`, stage 1 of 7), older versions of the Rabbah dashboards (v1–v4), raw working data (`raw.pkl`, the Rabbah/PELT xlsx files that belong to Adi's Drive folder, `chunks.csv`), the ACT browser and the Rabbot Banot dashboard (not located / not verified), poster files.

## Known limits and decisions for the lab
1. **Permissions.** Not yet confirmed with: Adi Cholev (listing her explorer and the borrowing-line artifact; publishing the data derived from her runs and clustering), Noam Kashi (listing his app). Credits in `tools.js` are drafts to be confirmed by the PI.
2. **Third-party links.** The three external sites answer with HTTP 200 and no `X-Frame-Options` header, but they were **not tested inside an iframe**; they are set to open in a new tab. Claude artifact pages are probably not embeddable. Ask Adi for the HTML file if an embedded copy is wanted (it is self-contained, 1.3 MB, apart from a Google Fonts stylesheet).
3. **Language.** The portal is bilingual; **the tools themselves are Hebrew-only** (RTL). An English layer for the tools is a later phase.
4. **Phones.** The dashboards are designed for large screens and were not tested on a phone. The portal offers "open in its own tab" for each tool.
5. **Status of results.** Several results are unconfirmed (see each card's caveat): the meaning of "block" in the PELT runs and the null model; the Exodus Rabbah split test not yet reviewed; the Deuteronomy Rabbah tests not yet reconciled. Keep the beta labels until the PI removes them.
6. **Data licence.** `yalkut_chunks.json` contains the text of Yalkut Shimoni with computed labels; the licence/permission for publishing the text and the classifier outputs was not checked. There is deliberately no LICENSE file.
7. **External dependency.** Pages load a Google Fonts stylesheet (Heebo). Everything else is local.
8. **Terminology.** Use "stable change points" (never "stable points").

## Phase-B pointers (not part of this package)
Merge the Yalkut dashboards into one site (a unified-dashboard skeleton exists, stage 1 of 7); add the Rabbot Banot / parallels dashboard; an English layer; shared manifest-driven navigation between tools; a common data layer for the VRE.

---

## תקציר בעברית
אתר סטטי ללא תלויות, בגרסת **בטא פרה-לימינארית לפידבק ראשוני**, שמרכז את הכלים שבנינו לבחינת טקסט מדרשי לכל אורכו. אין בו פיתוח חדש של כלים: חלקם מוטמעים כפי שהם (`tools/`), וחלקם קישורים לכלים של חוקרים אחרים במעבדה (עדי חולב, נועם קאשי). דף הנחיתה דו-לשוני (עברית/אנגלית); הכלים עצמם בעברית בלבד.

- הרצה מקומית: `python serve.py` (הכלים של הילקוט דורשים שרת HTTP).
- פריסה: להעלות את תוכן התיקייה לשורש ריפו ב-GitHub ולהפעיל Pages; אין שלב בנייה.
- הוספת כלי: אובייקט חדש ב-`tools.js` (`embed` = בתיקיית `tools/`, `link` = קישור חיצוני).
- לפני פרסום: למלא `feedback_url` ב-`tools.js`; לאשר קרדיטים והסכמות (עדי, נועם); לבדוק תצוגה בטלפון; לבדוק רישיון הטקסט של הילקוט.
- ההסתייגויות לכל כלי מופיעות בכרטיס שלו. אין להסיר את סימוני הבטא ללא אישור משה לביא.

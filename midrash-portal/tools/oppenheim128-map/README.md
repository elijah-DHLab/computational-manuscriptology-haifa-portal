# Oppenheim 128 – overview map (prototype for integration)

**תקציר בעברית:** אב-טיפוס לשני מצבי תצוגה של "מפת-על" להתאמות ACT של כתב יד אופנהיימר 128 (אנתולוגיה מדרשית לא מוכרת). נבנה על ידי משה לביא כדי לגבש את מצבי התצוגה הנדרשים; המטרה היא שהמתכנת ישלב אותם במערכת הרחבה. המסמך הזה (באנגלית) מסביר מה יש בחבילה, מודל הנתונים, ההתנהגות הנדרשת של כל מצב, החלטות ההנחה, ומה עדיין חסר.

---

## 1. What this is

A single-file, dependency-free HTML page that visualises the text-reuse matches (ACT output) found between the manuscript **Oppenheimer 128** and 55 other works. It exists to **settle which display modes are needed**; it is a reference implementation of the *behaviour*, not production code. The intent is that the main interface integrates these modes (and the ones the researcher will specify later).

Two modes are implemented:

| | Mode 1 – "works × segments" | Mode 2 – "one work's sections × segments" |
|---|---|---|
| X axis | manuscript segments, in manuscript order | same |
| Y axis | works (חיבורים), ordered from most to least popular | the *sections* of one chosen work that have at least one match, in the work's own order |
| Cell | the strongest match (max S) of that work in that segment | the strongest match (max S) of that section in that segment |
| Interactions | switch works on/off (checkbox list, quick buttons, per-type chips); sort by #segments or #matches | choose the work; choose granularity ("depth") of a section |
| Reading | which sources "cover" which part of the manuscript | a presence/heat-map of one work inside the anthology (e.g. Pesikta d-Rav Kahana appears as a clean diagonal staircase) |

Shared options: colour by S (strength) or presence only; hide segments with no match in the displayed rows; column width slider; hover tooltip listing every match in the cell; light/dark theme follows the OS.

## 2. Package contents

```
README.md                                   this file
oppenheim128_overview_map.html              the built tool – open in any modern browser (no server, no internet)
requirements.txt                            pandas, openpyxl (build step only)
src/template.html                           the source: HTML + CSS + JS in one file; the data placeholder is /*DATA*/null
src/build.py                                reads the Excel, validates, writes the JSON and the final HTML
data/oppenheim128_sources_above_threshold.xlsx   the source Excel (ACT export, researcher's file)
data/overview_map_data.json                 the clean data model extracted from the Excel (see §4)
```

Rebuild after editing the template or replacing the Excel:

```bash
pip install -r requirements.txt
python src/build.py            # or: python src/build.py path/to/other.xlsx
```

`build.py` asserts that segment names are unique, that segments are in folio order, and that per-work match counts agree between the sheets. If the Excel layout changes these assertions will tell you.

## 3. The source Excel

Produced by the researcher's ACT pipeline (`tr_report_288c1011`). Sheets:

| Sheet | Used? | Content |
|---|---|---|
| `הסבר` | no (read it) | Explanation of the threshold and its meaning – see §3.1 |
| `לפי חיבור` | **yes** | 55 works: type, #segments, #matches, median S, max S. **Already sorted by popularity** (#segments desc, then #matches) |
| `לפי קטע` | **yes** | all **494** manuscript segments **in manuscript order**, incl. 72 with zero matches above threshold |
| `כל ההתאמות` | **yes** | the 1,272 matches above threshold (the data of the map) |
| `קרובים לסף` | no | 78 near-threshold matches (p between 0.2 and 0.8) – planned for a later stage |

Columns of `כל ההתאמות` that matter: `קטע` (segment), `חיבור` (work), `מראה מקום` (locator inside the work), `S` (the combined score), `rank` (rank of the candidate in ACT's own list for that segment, 0 = best), `תיוג ידני` (manual tag, mostly empty: 187 "אותו טקסט", 21 "אותו טקסט · חלקי", 3 "נוסח מקביל", 1 "אותו חיבור · קטע אחר"). Other columns (p, N, C, Cp, score, align, source/elastic ids) are not used yet.

### 3.1 What a match means (important for labels and tooltips)

- Threshold: **S ≥ 21.14**, S = 1.975·ln(1+N) + 5.676·C + 3.248·Cp + 1.085·ln(1+score) + 6.459·align − 2.29·[Tanakh]; equivalent to p ≥ 0.8.
- On 487 manually tagged pairs: 98 % of what is above the threshold is "the same text"; 86 % of identical texts pass it.
- **"Above threshold" means the work contains the same text as the manuscript segment. It does NOT mean it is the editor's direct source** – the same text usually survives in several witnesses (e.g. a Pesikta + a Yalkut + Midrash HaGadol). Do not label it "source" in the UI without that caveat; "match" / "parallel" is safer.
- Cell = max S is a visual convenience, not a verdict on which witness is the source.

## 4. Data model (`data/overview_map_data.json`, also embedded in the HTML as `const DATA`)

```jsonc
{
  "segs":    [ [name, segmentId, nMatches], ... ],           // 494, manuscript order. index = segment index
  "works":   [ [name, type, nSegments, nMatches, medianS, maxS], ... ],  // 55, popularity order. index = work index
  "matches": [ [segIdx, workIdx, locator, S, rank, manualTag], ... ],    // 1272
  "sMin": 21.14, "sMax": 32.75                                // colour-scale domain
}
```

- Segment names look like `fol 12r 1` (folio, side, segment-on-page) plus one `כריכה עליונה 1` (upper cover) at the start. Segment id example: `Oppenheimer_128_fol_12r_1`. Folio numbers skip (e.g. 14 → 16); that is the manuscript, not a bug.
- Work types (5): `מדרש`, `ילקוטים ואוספים מאוחרים`, `מסכתות קטנות`, `בבלי`, `ירושלמי`.
- Several matches can share the same (segment, work): 182 cases of 2, 10 of 3, 2 of 4–5. The map shows max S; the tooltip lists all.
- Babylonian Talmud tractates are separate "works" (e.g. `בבלי שבת`), as are `ילקוט שמעוני תורה` / `נ"ך`.
- Arrays (not objects) are used on purpose to keep the embedded data small (74 KB). Convert to objects if that suits your stack.

## 5. Code map (`src/template.html`, ~470 lines, no libraries)

State is one object `st` (mode, colour mode, hideEmpty, cellW, enabled works, selected work, depth). Rendering is a pure function of `st` + `DATA`:

| Function | Role |
|---|---|
| `model1()` | Mode 1 rows: enabled works, sorted. Returns `[{label, count, band, cells: Map(segIdx -> matches[]), work}]` |
| `model2()` | Mode 2 rows: groups the chosen work's matches by section key at the chosen depth, sorted by `cmpUnits`. Same row shape |
| `render()` | Builds columns (all segments, or only those with data if hideEmpty), paints the grid canvas, builds the label column, status line, legend |
| `drawHeader()` | Rotated folio labels on the X axis; label step adapts to the column width |
| `buildSide()` / `refreshSide()` | Side panel: work checkboxes + type chips (mode 1) or work picker (mode 2) |
| `parseLoc`, `workStructure`, `cmpUnit(s)`, `rankPrefix`, `nat` | Locator parsing and ordering – **the part most likely to need your attention, see §6** |
| hover handler on `#gridbox` | cell → tooltip + highlight; uses `cur` (the last rendered model) |

**Porting hints**
- `model1`/`model2` return a rendering-agnostic structure (rows × `Map<segIdx, matches[]>`); you can feed it to any renderer (SVG, WebGL, a charting library). The prototype uses one `<canvas>` for the grid (494 × ~280 cells in the largest case) and DOM for labels; sticky header/labels are done with CSS grid + `position: sticky`.
- Canvas is DPR-aware. Colours come from CSS variables (`--h0` weak → `--h1` strong, linear RGB interpolation over S ∈ [sMin, sMax]); dark mode redefines them. Palette matches the researcher's existing `ACT_Intertextuality_browser` (`#f6f4ef` background, `#1f5c7a` accent, 16 px base font), which he likes – keep that look when integrating.
- The page is RTL (Hebrew UI) but the plot container is forced `direction: ltr` so that the sticky label column and scroll origin behave; only the label text is RTL in mode 1. X runs left-to-right in manuscript order.
- Interactions are plain DOM events; nothing is persisted.

## 6. Locator parsing and section ordering (mode 2) – read this

The `מראה מקום` column is **not uniform across works**. Examples:

| Work | Locator | Meaning (inferred) |
|---|---|---|
| פסיקתא דרב כהנא | `28 Ot 1 6` | pisqa 28, "Ot" literal, then sub-levels `1`, `6` |
| ילקוט שמעוני תורה / נ"ך | `Remez 92 1 1` | remez 92, then sub-levels (`Remez` is constant) |
| תנחומא, מדרש הגדול, תנחומא בובר | `Chukat 13 1 1`, `Bamidbar Chukat 19 1 1`, `Hakdamah 5` | parasha (optionally with book), then numbers |
| איכה רבה | `3 10 1` and `Petichta 2 5` | mixed: numbered chapters and petichtot |
| פסיקתא רבתי | `16 1 2 3`, `Supplement A 4 2 1` | 3–6 numeric levels; a supplement block |
| עין יעקב | `Sanhedrin 11 87 1` | tractate, then numbers |
| אוצר המדרשים | `Baraita of The 32 Midot of Aggadah 1 3 1`, `Midrash on the Ten Commandments 1 37 1` | a *sub-work title* (can contain digits!), then numbers |
| רבות (בראשית/ויקרא/…) | `11 7 8` | numbers only |

What the prototype does (`parseLoc` + `workStructure`):

1. **Split** the locator into a text *prefix* and the **trailing run of integers** (`"28 Ot 1 6"` → prefix `"28 Ot"`, nums `[1, 6]`; `"Remez 92 1 1"` → prefix `"Remez"`, nums `[92, 1, 1]`).
2. If the prefix is the **same for every match of the work** (e.g. `Remez`) it is dropped from the hierarchy and only shown as a label head. Otherwise the prefix becomes **level 1** and the integers follow as levels 2…n.
3. **Depth selector** = how many levels to keep; rows with the same first-*d* units are merged (cell = max S of the merged matches). Default = full depth (every distinct locator is a row, e.g. 284 rows for Pesikta d-Rav Kahana). Depth 1 gives the coarse view (24 pisqa-rows for the same work).
4. **Order** (`cmpUnits`): numbers numerically; text prefixes naturally (`7 Ot` < `28 Ot`); **canonical order** where the prefix is a parasha name (Torah order, with or without a leading book name, "Parashat" stripped) or a Talmudic tractate (Bavli order); text prefixes that are unknown (`Hakdamah`, `Petichta`, `Introduction`) come **before** ranked ones and before numbers; `Supplement…`/`Addendum…` come **last**.

**Known weaknesses / things to decide with the researcher**
- The meaning of each level is *inferred* from the pattern; the Excel does not describe the structure of each work. E.g. is the second number in a Pesikta locator the "ot" or a paragraph? The researcher should confirm the hierarchy for the works he cares about; per-work configuration (level names, canonical order) is probably the right long-term solution, preferably from the corpus metadata rather than from string-parsing.
- אוצר המדרשים sub-works are ordered alphabetically (no canonical order known); a digit inside a title (`The 32 Midot`) is handled only because the integer run is taken from the *end*.
- Some works have mixed locator shapes (3 vs 4 integers); rows with fewer units are simply shorter keys.
- **Compound prefixes with embedded numbers**: in שיר השירים רבה and קהלת רבה locators look like `2 16 Midrash 2 1` / `11 9 Midrash 4 1`; the prototype takes `2 16 Midrash` as level 1 (it is really chapter 2, verse 16, then a literal "Midrash"). Ordering is correct (natural sort), but depth 1 yields verse-level rows, not chapter-level. The same pattern is why פסיקתא דרב כהנא's level 1 is `28 Ot`. A per-work level definition would fix this cleanly.
- The unranked-prefix diagnostic at the bottom of the template (`console.info`, currently only written when the list is non-empty – it will list those compound/numeric prefixes and the sub-work titles of אוצר המדרשים) is informational: those prefixes fall back to natural-string order. It is not an error.
- The row order of mode 2 is *not* a manuscript order but the **order inside the cited work**. That is deliberate: the interesting pattern is how the editor moves through the source (diagonal = he follows the work's order; scattered = he picks).

## 7. Decisions already made with the researcher (6.11.2026) and assumptions

Decided by him:
- X axis = **all 494 segments**, including the 72 with no match (shown as grey columns); an option hides empty ones.
- Mode 2 section granularity = **selectable level, default fully detailed**.
- Cell colour = **S (strength)** with a toggle to **presence only**; multiple matches in a cell → max S, all listed in the tooltip.

Assumed by the prototype author (not confirmed – change freely):
- "Popularity" = number of distinct segments (the sheet order); alternative by #matches is provided.
- Sort/canonical orders of §6.
- Bavli tractates stay separate works, as in the Excel.
- Double-clicking a work label in mode 1 opens its matrix (mode 2) – a convenience.
- No threshold slider (the file is already thresholded at S ≥ 21.14).

## 8. Not implemented (planned / likely requests)

- More and more complex display modes – the researcher will specify them after trying these two. Integration should therefore keep **mode as a pluggable concept** (a model function returning rows × cells + a renderer).
- Near-threshold matches (`קרובים לסף` sheet) as a lower-confidence layer.
- Using the manual tags (`תיוג ידני`) for filtering/colouring (shown in the tooltip only).
- Manual re-ordering of rows/sections; saving/exporting views (PNG/SVG/CSV).
- Showing the actual text of segment and match (not in this Excel; comes from the ACT JSON via the existing `ACT_Intertextuality_browser`).
- Linking a cell to the full alignment view of that match.
- Keyboard accessibility and a11y of the canvas (hover only now).
- Large-scale robustness: written for 494 × ~300 cells; much larger manuscripts will want virtualised rendering.

## 9. Testing notes

Verified manually in the Chromium-based Browser pane: mode 1 with 55 rows × 494 columns; mode 2 for Pesikta d-Rav Kahana at depth 1 and full depth; orders for Tanhuma (Torah order), Midrash HaGadol (Torah order, `Hakdamah` first), Ein Yaakov (Talmud order), Eicha Rabbah (Petichta first), Pesikta Rabbati (`Supplement A` last); hover tooltip; no console errors. There are no automated tests. Not tested: Safari/Firefox, very narrow screens beyond the stacked layout (<900 px), printing.

## 10. Contact / ownership

Researcher and product owner: Moshe Lavee (moshe.lavee@googlemail.com). The Excel is his research data; confirm with him before publishing the Excel or the HTML outside the lab.

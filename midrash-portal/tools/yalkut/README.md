# Yalkut Shimoni — style & source dashboards

*Hebrew version: [README.he.md](README.he.md) · A plain-language summary for humanities researchers (Hebrew, Word): [for-researchers/researcher_summary_he.docx](for-researchers/researcher_summary_he.docx)*

Three self-contained, dependency-free browser dashboards (vanilla JS + SVG/Canvas) that visualise a "distant reading" of **Yalkut Shimoni** (Torah and Nach), built on two independent algorithmic signals computed for every ~50-word chunk of the text:

| Signal | What it says | Fields in the data |
|---|---|---|
| **Style classifier** | which of six rabbinic styles the chunk reads like: `MT` Mishnah/Tosefta, `MH` halakhic midrash, `PT` Yerushalmi, `BT` Bavli, `MA` amoraic aggadic midrash, `TYL` Tanhuma-Yelammedenu | `p` (six probabilities, per-mille), `pred` (argmax) |
| **RWFS best parallel** (text-reuse detection) | which passage of a reference library is the most similar one | `doc` (composition + passage id, e.g. `Bereishit_Rabbah.044`), `score` (0–100), `cls` (style of that parallel via a work→style key; `-1` = work not in the key, `-2` = score very low) |

Method background: *"Pragmatic Digital Philology"* (Lavee, Tannor, Dershowitz, **JSIJ 26, 2026**; the classifier and RWFS are described there). The dashboards are the visual layer of the research question *"how is Yalkut Shimoni composed — which styles, which sources, in what blocks, and how does Torah differ from Nach?"*

> **Status:** research prototype, working end to end. Stages 1–2 of the third dashboard are done; see [Roadmap](#8-roadmap--open-items). No license is included on purpose — see [Rights](#10-rights-and-data-notes).

![source map](docs/img/source_map_matrix.jpg)

---

## 1. Quick start

Requirements: Python ≥ 3.9 (only to serve files; the dashboards themselves need just a modern browser).

```bash
python serve.py            # serves this folder on http://localhost:8765 and opens index.html
```

Opening an HTML file by double-click (`file://`) does **not** load the data automatically (browsers block `fetch` for local files). In that case each dashboard shows a drop zone: drag the data files onto it (`yalkut_chunks.json` for `style_*`; **both** `source_runs.json` and `yalkut_chunks.json` for `source_map.html`).

| Dashboard | File | Purpose |
|---|---|---|
| Style ribbon (v1) | `style_ribbon.html` | Two panels side by side; pick any unit (parasha / book / chapters) and compare the style ribbon, composition bar and style-switch rate. Preset: Mishpatim ↔ Joshua. |
| Style matrix (v2) | `style_matrix.html` | All 71 units in a matrix, a Tanakh strip, and a scatter (law-share × switch rate); detail card per unit. |
| **Source map (v3)** | `source_map.html` | Source *runs* (continuous identified sources) per unit; dominant sources under every unit; raw / cleaned / +island modes; real-length view with row-splitting; zoom window; boundary types. |

Every UI element has a **(?)** button with a plain-language explanation (and, where relevant, "how it is computed"). Help strings are in the `HELP` object near the top of each file.

---

## 2. Repository layout

```
index.html                  landing page linking the three dashboards
serve.py                    tiny static server (no-cache, correct MIME)
style_ribbon.html           dashboard v1   (standalone)
style_matrix.html           dashboard v2   (standalone)
source_map.html             dashboard v3   (standalone)
data/
  yalkut_chunks.json        14.8 MB  unified chunk table (Torah "T", Nach "N") + embedded Sefaria index
  source_runs.json          1 MB     precomputed source runs + metrics, 3 cleaning versions
  index.json                Sefaria-derived unit index (parashot/books/chapters) — also embedded above
  excluded_rows.csv         log of 241 source rows hidden because their remez id was out of sequence
  source/sefaria_index_*.json   raw Sefaria API responses (kept so builds are offline-reproducible)
build_data.py               xlsx (RWFS + classifier output)  ->  data/yalkut_chunks.json, index.json, excluded_rows.csv
build_source_runs.py        yalkut_chunks.json              ->  data/source_runs.json
analysis/                   exploratory statistics, probes and their saved outputs (see §7)
docs/img/                   screenshots used in the docs
for-researchers/            Hebrew Word summary for humanities scholars
requirements.txt            for the build scripts only (pandas, numpy, openpyxl)
```

The **original workbooks are not included** (they are the lab's working files). `build_data.py` documents the expected columns; `data/` already contains the build output, so the dashboards run without them.

---

## 3. Data model

### 3.1 `data/yalkut_chunks.json`

```jsonc
{
  "meta":  { "styles": ["MT","MH","PT","BT","MA","TYL"], "p": "per-mille ...", "cls": "...", "sources": {...}, ... },
  "index": { /* same as index.json */ },
  "T": { "n": 18207, "xr": [...], "remez": [...], "len": [...], "cls": [...], "pred": [...], "p": [[..6 ints..], ...], "score": [...], "doc": [...], "text": [...] },
  "N": { ... same keys, n = 11195 ... }
}
```

Columnar arrays, all of length `n`, in **text order** after dropping out-of-sequence rows.

| key | meaning |
|---|---|
| `xr` | row number in the source workbook (1 = header), for traceability |
| `remez` | Yalkut "remez" number (the printed section id; the unit of the Sefaria index) |
| `len` | words in the chunk (5–74, median 50) |
| `cls` | style class (0–5, same order as `meta.styles`) of the best RWFS parallel via the work→style key; `-1` work not in the key; `-2` score ≤ 9 |
| `pred` | argmax of `p` (computed for Nach, which has no such column in the workbook; identical to the workbook's `pred` for Torah) |
| `p` | six classifier probabilities × 1000 (sum ≈ 1000) |
| `score` | RWFS similarity of the best parallel, 0–100 (the article treats < 30 as "no reliable parallel") |
| `doc` | id of the best parallel: `Composition[.InternalName].Number` (see §4.1) |
| `text` | the chunk's Hebrew text |

### 3.2 `data/index.json`

`{ "T": {"sections":[...], "chapters":[...]}, "N": {...} }` — from the Sefaria API (`/api/v2/raw/index/Yalkut_Shimoni_on_Torah|Nach`). Each unit: `name`, `from`/`to` = `[remez, paragraph]`, `shared_start`/`shared_end` (true if the first/last remez is **shared** with a neighbouring unit, i.e. the unit begins/ends mid-remez). `sections` = 54 parashot (T) / 34 books (N); `chapters` carries `book` and `chapter`.

The remez ids in the workbooks are the print numbering (1…1085 for Nach, up to ≈966 for Torah in Sefaria; a handful of rows carry larger bogus ids and are hidden).

### 3.3 `data/source_runs.json`

```jsonc
{
 "meta":  { "versions": ["raw","clean","island"], "rules": {...}, "boundary_types": {"0":"unit start","1":"same composition, jump/step back", ...}, ... },
 "units": [ { "id":0, "corpus":"T", "name":"בראשית", "parts":["בראשית"], "group":"תורה · בראשית",
              "s":0, "e":701,                     // global chunk index range [s,e) into yalkut_chunks.json[corpus]
              "v": { "raw":   { "runs": {"s":[],"e":[],"c":[],"w":[],"n":[],"sc":[],"bt":[]}, "m": {...metrics...}, "removed": 0 },
                     "clean": {...}, "island": {...} } } ],
 "comps": [ { "name":"Bereishit_Rabbah", "family":"rabbah", "style":4, "merged":false } ],
 "pooled": { "T-all": {"raw": {...}, "clean": {...}, "island": {...}}, "תורה · שמות": {...}, ... }
}
```

* `runs` is **columnar**: for run *i*: `s[i]`,`e[i]` = first/last **global chunk index (inclusive)**, `c[i]` = index into `comps` (**`-1` = removed-as-noise segment**), `w` = words of the kept chunks, `n` = kept chunks, `sc` = mean RWFS score, `bt` = boundary type *before* this run (codes in `meta.boundary_types`; `-1` for removed segments). Runs of one version tile the unit exactly (`validate_source_runs.py` asserts it).
* `m` metrics: `rate` = boundaries per 1000 words with 95 % interval `lo`/`hi` (cluster bootstrap over remazim, 300 resamples); `shuf`/`shuf_rate`/`ratio` = shuffled-order baseline (mean of 15 permutations) and `rate ÷ shuffled` ("observed ÷ expected": 1 = no order, 0.4 = runs far longer than chance); `med_run_words`, `mean_run_chunks`, `long_share` (share of words in runs ≥ 7 chunks); `dom` = top-3 compositions by words; `fam` = words per family; `bt` = counts of boundary types.
* Style of a composition (`comps[].style`) is the modal `cls` of its chunks (0–5), or `-1` if the work is not in the style key (e.g. Midrash Tehillim).

---

## 4. How the numbers are made

### 4.1 Source runs (the central idea of `source_map.html`)

A chunk's source is its RWFS best-parallel id `doc`. Parsed as `(composition, internal_name, number)`: split on `.`; the trailing digits of the last token are the passage number (so `Sifra.Acharei_Mot.Chapter_13` → `("Sifra","Acharei_Mot.Chapter",13)`).

**Continuation** of chunk *i* → *i+1* (the researcher's rules, 27.11.2026):

1. identical `doc` id → continuation (a 50-word chunk usually stays inside one passage);
2. same composition and same internal name, passage number **same or +1** → continuation;
3. same composition, internal name changed and the new number is **1** (e.g. `Eichah_Rabbah.Petichta.024` → `Eichah_Rabbah.001`) → continuation;
4. anything else (other composition, skip forward, step back) → **source switch**.

A **run** is a maximal sequence of continuing chunks; **boundaries per 1000 words** = (#runs − 1) / words × 1000, computed inside each unit (never across a unit border).

### 4.2 Cleaning versions (`build_source_runs.py`)

| version | what is applied |
|---|---|
| `raw` | rules above only |
| `clean` (default) | **A** chunks identified to `Midrash_Lekach_Tov*` (also *on Ruth/Esther/…*) or `Midrash_Sekhel_Tov` are always noise → removed from the source sequence (kept visible as hatched); **B** `Midrash_Tanchuma` (printed) and `Midrash_Tanchuma_Buber` are merged **where they alternate** (≥ 3 consecutive runs of the pair), a lone switch between them is kept; **C** same for `Mekhilta_d'Rabbi_Yishmael` / `Mekhilta_DeRabbi_Shimon_Bar_Yochai` (⚠ the second member was inferred from a typo in the instruction — confirm) |
| `island` (optional) | `clean` + a generic island heuristic: ≤ 2 chunks of another source between two consistent runs (≥ 2 chunks each, same composition/name, passage gap 0–2) are merged into the host run |

Why these: a planted-noise experiment (`analysis/source_runs2.py`) shows the island rule with L = 2–3, M = 2–3 restores 89–96 % of artificially noised long runs at 5–10 % noise, while M = 4 fails. The researcher stopped hand-labelling islands (small effect on the picture) and kept only the three certain rules. A reusable, more general version of the island logic — abstract input, top-k candidates, calibration — is the **companion package `source-continuity-heuristic`**.

### 4.3 Metrics

* **Switch rate** = boundaries / words × 1000 with a 95 % **cluster bootstrap** (resample whole remazim, so adjacent chunks' dependence is respected).
* **Observed ÷ expected** = boundaries ÷ mean boundaries after shuffling the unit's chunks (15 permutations, then the same cleaning pipeline) — controls for composition (a unit with many different sources has more boundaries by chance).
* **Style switch rate** (`style_*` dashboards) = adjacent chunks with different `pred`, per 1000 words; its "expected" is closed-form: pairs × (1 − Σ n_k(n_k−1)/(m(m−1))).
* **Style "confidence"** = the max probability; ribbons use opacity 0.5 + 0.5·confidence. See `analysis/confound_check.py`: ≈ half of the Nach-vs-Torah *style* switching gap disappears when conditioning on confidence; the *source* gap does not (see `analysis/source_probe*.py`).

---

## 5. The dashboards — implementation notes

All three are single files with inline CSS/JS, one global state object `G`, helpers `h()` (DOM) / `sv()` (SVG), a theme system (CSS variables, light/dark via `prefers-color-scheme` **and** `data-theme`), a shared help-popover pattern, and a shared tooltip. Colours: the six style classes use six fixed categorical slots (validated with the dataviz palette script for adjacent separation; the all-pairs gate fails for six classes by construction — mitigated with hatching, legend and tooltips). Boundary types use separate violet/grey variables so they are never confused with styles.

* **`style_ribbon.html`** — functions `makePanel`, `fillSelectors`, `select`, `analyse`, `render`, `renderStats`, `showTip`. Selection = (corpus, parasha/book | book + chapter range, start offset, N chunks, "omit shared boundary remazim"). Ribbon width ∝ words, opacity ∝ confidence, second thin track = `cls`.
* **`style_matrix.html`** — `buildUnits` (merges small units in JS: `MERGES`), `metrics` (cluster bootstrap in the browser), `renderMatrix` (canvas column-stacks), `renderStrip`, `renderScatter`, `renderDetail`.
* **`source_map.html`** — loads `source_runs.json` (+ `yalkut_chunks.json` for ids/text). `drawRuns(canvas, unit, off0, off1, wpx, H, opts)` paints runs of a unit inside a word-offset window; colour = style of the source via the key, zebra (alpha 1 / 0.6) between neighbouring runs, hatched = noise. Row layout supports **normalized** or **real** length and **row splitting** (`ROWMAX`). The detail card has a whole-unit canvas, a draggable window (`G.zpos`, `G.zwin`), a zoom canvas with run labels, a `pred` strip underneath, and a boundary-type bar.

---

## 6. Rebuilding the data

```bash
pip install -r requirements.txt
python build_data.py --xlsx-dir <folder with the two workbooks>      # -> data/yalkut_chunks.json (+ index.json, excluded_rows.csv)
python build_source_runs.py                                          # -> data/source_runs.json
python analysis/validate_source_runs.py                              # integrity + headline numbers
```

`build_data.py` expects: Torah workbook `shimoni_quotes_preds_limit_221031.xlsx` (17 columns incl. `text, cls, doc, score, shimoni_paragraph, MT…TYL, pred, len`), Nach workbook `shimoni_nach_quotes_preds_limit_230131.xlsx` (no `pred`, extra `score_0…5`). Out-of-sequence rows are found with a longest non-decreasing subsequence over remez ids and logged. `build_source_runs.py` is deterministic (seeded) and takes ≈ 4 s.

**Expected headline numbers** (`analysis/validate_source_runs_results.txt`): boundaries per 1000 words — Torah 9.0 / 8.3 / 7.2 and Nach 12.3 / 11.9 / 11.2 (raw / clean / island); Mishpatim 7.5 / 7.1 / 6.1; Joshua 11.3 / 10.9 / 10.8; observed ÷ shuffled 0.44 (Torah) vs 0.57 (Nach).

---

## 7. `analysis/` — what is there

Exploratory scripts (read-only over `data/`) with their printed outputs next to them (`*_results.txt`); they document how each decision was reached.

| script | question |
|---|---|
| `analyze.py` → `report_v1.md`, `unit_metrics.csv` | per-unit style composition and switching; Torah vs Nach; clusters; transitions |
| `confound_check.py` | is the style gap an artefact of classifier confidence? |
| `strategy_probe.py` → `strategy_v1.md` | feasibility of a "smart layer": HMM smoothing validated against the second witness; source continuity; unmapped works |
| `source_probe.py`, `source_probe2.py` | source switching from RWFS only; low-score stretches; weak signal inside them |
| `source_lib.py`, `source_runs.py`, `source_runs2.py` | strict runs, island heuristic, planted-noise test, shuffle baseline, run lengths by composition |
| `source_rules.py` | the three certain rules and their effect |
| `build_island_sheet.py` → `island_candidates.xlsx` | review sheet (island-prone compositions / pairs / 60 examples) for manual labelling — **unused** (the researcher decided the detail would not change the picture); kept as a template for ground-truth collection |
| `validate_source_runs.py` | integrity of `source_runs.json` |

---

## 8. Roadmap / open items

**Dashboard 3 (source map) — remaining stages**
3. Run-length distributions (Torah vs Nach vs selected unit vs the shuffled baseline) and a "how each composition is used" panel (e.g. Bereishit Rabbah: mean run 4.1 chunks in Torah vs 1.6 in Nach).
4. Boundary-type panel and a family→family transition matrix (separates *source* change from *style* change; ≈ 20 % of boundaries are "another work of the same family", e.g. tractate → tractate).
5. An **insights "blog"** inside the site: short narrated sections, each with a live preset view; poster export (PNG/SVG of Mishpatim-vs-Joshua source ribbons).

**Research items (see `analysis/strategy_v1.md`):** HMM over the two witnesses with calibrated confusion matrices; evidence table (RWFS score × style agreement); extension of the work→style key (Midrash Tehillim = 42 % of Nach chunks with `cls = -1`; Yerushalmi absent from the key); request RWFS **top-k** candidates to detect ties between parallel works.

### Turning the three files into one GitHub-hosted site

Suggested path (each step independent):

1. **Repo & hosting:** static site on GitHub Pages (all paths are relative). Put `data/` under **Git LFS** or attach it as a **Release asset** and fetch it from there; 14.8 MB is acceptable but slow on mobile.
2. **Data diet:** split `text` out of `yalkut_chunks.json` into per-unit shards loaded lazily on hover/zoom; gzip/brotli (the server does it on Pages); store `p` as bytes. Target < 3 MB for first paint.
3. **Extract shared code** now duplicated across the three files: theme + CSS variables, help popover, tooltip, DOM helpers, bootstrap/metrics, `drawRuns`. A small ES-module layout (`/src/common/*.js`) bundled with Vite/esbuild works; plain `<script type="module">` also works on Pages.
4. **One shell:** shared header/nav, URL state (`#view=source&unit=משפטים&ver=clean&zoom=1200`) so that every state is linkable — also the prerequisite for the insights blog (each paragraph links to a preset state).
5. **Single source of truth for units:** merges of small units are currently defined twice (`MERGES` in `style_matrix.html` and in `build_source_runs.py`); move them to `data/units.json`.
6. **i18n & a11y:** Hebrew strings are inline; extract to `i18n/he.json` (+ `en.json`); keyboard access for ribbons (arrow keys = chunk), `aria-live` for tooltips, a table view per chart.
7. **Tests/CI:** Playwright smoke test (each page loads with no console errors; headline numbers appear); Python unit tests for `build_source_runs.py`; `validate_source_runs.py` in CI; pin dependencies.
8. **Rights decision** before making the repo public (§10).

### Known limitations / gotchas

* `file://` cannot `fetch` (use `serve.py` or drop files).
* Dense rows (Psalms, ≈ 1,200 runs) alias at 600 px: use *real length + row splitting*.
* Passage-number adjacency (`+1`) is an assumption validated at 95 % (same-work neighbours with |Δ| ≤ 2); numbering differs between recensions, hence rules B/C.
* All style-vs-source cross-checks use `cls` as a *second noisy witness*, not ground truth.
* "No parallel" (`score < 30`, `cls = -1/-2`) is **not** interpreted as lost material anywhere: the researcher suspects library/key coverage bias, and chose not to draw conclusions from it.

---

## 9. Decisions log (researcher's, binding for the code)

* Primary metric: raw switch rate per 1000 words; observed ÷ expected as a toggle. PT is kept as a class. New versions never overwrite working ones.
* Shared boundary remazim are omitted; out-of-sequence rows are hidden and logged.
* Colour coding of source runs: hue = style class of the source via the key, zebra light/dark per run; default view = *clean*; the island heuristic is optional.
* Insights blog + zoom to a segment + real-length view with row splitting + 1–3 dominant sources under each unit + with/without-cleaning mode are requirements for the unified site.

## 10. Rights and data notes

No `LICENSE` file is included deliberately. `yalkut_chunks.json` contains the Yalkut Shimoni text (a medieval text; the digitisation/edition rights must be checked), outputs of the lab's classifier and RWFS tool, and Sefaria index metadata (Sefaria's licensing differs by text and by metadata — check the terms for what is reused here). Decide on data and code licenses before publishing.

## 11. Credits

Research design, rules and decisions: the researcher (Elijah DH lab workflow). Method and algorithms: *Pragmatic Digital Philology* (Lavee, Tannor, Dershowitz, JSIJ 26, 2026); RWFS: Schor, Raziel-Kretzmer, Lavee, Kuflik (*Classics@* 18, 2021); style classifier: Tannor, Dershowitz, Lavee (*JDMDH*, 2023). Unit index: Sefaria.

#!/usr/bin/env python3
"""Assemble midrash-portal/ from the existing tool folders in MyVibeCoding.

Copies the latest version of each tool into tools/<id>/ and injects ONE line
(a beta ribbon script tag, marked <!-- portal-beta-ribbon -->) before </body>
of each copied HTML page. No other change is made to any tool.
Source folders are only read, never modified.

Run:  python build/make_portal.py        (from the midrash-portal folder, or anywhere)
"""
import shutil, sys, re
from pathlib import Path

PORTAL = Path(__file__).resolve().parent.parent
SRC = PORTAL.parent  # MyVibeCoding

# (destination folder in tools/, [(source path relative to MyVibeCoding, destination name)])
TOOLS = {
    "textual-variation": [
        ("textual-variation-dashboard/index.html", "index.html"),
        ("textual-variation-dashboard/cluster_profile.html", "cluster_profile.html"),
        ("textual-variation-dashboard/variation.html", "variation.html"),
        ("textual-variation-dashboard/stats.js", "stats.js"),
        ("textual-variation-dashboard/data.js", "data.js"),
        ("textual-variation-dashboard/data_dictionary.md", "data_dictionary.md"),
    ],
    "rabbah-clusters": [
        ("shmot-rabbah-dashboard/shmot_rabbah_clusters_v5.html", "shmot_rabbah_clusters_v5.html"),
        ("devarim-rabbah-dashboard/devarim_rabbah_clusters_v1.html", "devarim_rabbah_clusters_v1.html"),
        ("shmot-rabbah-split-test/shmot_rabbah_split_test_v1.html", "shmot_rabbah_split_test_v1.html"),
    ],
    "changepoints": [
        ("midrash-changepoints/midrash_changepoints_dashboard.html", "index.html"),
    ],
    "yalkut": [
        ("packages/yalkut-source-style-dashboards/index.html", "index.html"),
        ("packages/yalkut-source-style-dashboards/style_ribbon.html", "style_ribbon.html"),
        ("packages/yalkut-source-style-dashboards/style_matrix.html", "style_matrix.html"),
        ("packages/yalkut-source-style-dashboards/source_map.html", "source_map.html"),
        ("packages/yalkut-source-style-dashboards/data/yalkut_chunks.json", "data/yalkut_chunks.json"),
        ("packages/yalkut-source-style-dashboards/data/source_runs.json", "data/source_runs.json"),
        ("packages/yalkut-source-style-dashboards/data/index.json", "data/index.json"),
        ("packages/yalkut-source-style-dashboards/data/excluded_rows.csv", "data/excluded_rows.csv"),
        ("packages/yalkut-source-style-dashboards/data/source/sefaria_index_torah.json", "data/source/sefaria_index_torah.json"),
        ("packages/yalkut-source-style-dashboards/data/source/sefaria_index_nach.json", "data/source/sefaria_index_nach.json"),
        ("packages/yalkut-source-style-dashboards/README.md", "README.md"),
        ("packages/yalkut-source-style-dashboards/README.he.md", "README.he.md"),
        ("packages/yalkut-source-style-dashboards/docs/img/source_map_matrix.jpg", "docs/img/source_map_matrix.jpg"),
        ("packages/yalkut-source-style-dashboards/docs/img/style_matrix_strip.jpg", "docs/img/style_matrix_strip.jpg"),
        ("packages/yalkut-source-style-dashboards/docs/img/style_ribbon_two_panels.jpg", "docs/img/style_ribbon_two_panels.jpg"),
    ],
    "oppenheim128-map": [
        ("oppenheim128-overview-map-handoff/oppenheim128_overview_map.html", "index.html"),
        ("oppenheim128-overview-map-handoff/data/overview_map_data.json", "data/overview_map_data.json"),
        ("oppenheim128-overview-map-handoff/README.md", "README.md"),
    ],
}

# thumbnails for cards (poster figures; the Yalkut card uses its own screenshot)
THUMBS = {
    "changepoints.png": "poster-assets/compact/fig3_1_deuteronomy_compact_v3.png",
    "rabbah-clusters.png": "poster-assets/compact/fig2_1_devarim_compact_v3.png",
}

# an independent copy of the third-party artifact, for the developer to embed if its author agrees
EXTRAS = {}

RIBBON_TAG = '<!-- portal-beta-ribbon --><script src="%sassets/beta-ribbon.js"></script>'


def inject(html_path: Path, depth: int):
    t = html_path.read_text(encoding="utf-8")
    if "portal-beta-ribbon" in t:
        return
    tag = RIBBON_TAG % ("../" * depth)
    m = list(re.finditer(r"</body>", t, flags=re.I))
    if not m:
        print("  ! no </body> in", html_path)
        return
    i = m[-1].start()
    html_path.write_text(t[:i] + tag + "\n" + t[i:], encoding="utf-8")


def main():
    tools_dir = PORTAL / "tools"
    if tools_dir.exists():
        shutil.rmtree(tools_dir)
    for tid, files in TOOLS.items():
        for rel, dest in files:
            s = SRC / rel
            d = tools_dir / tid / dest
            if not s.exists():
                sys.exit(f"missing source: {s}")
            d.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(s, d)
            if d.suffix == ".html":
                inject(d, depth=2 + dest.count("/"))
    th = PORTAL / "assets" / "thumbs"
    th.mkdir(parents=True, exist_ok=True)
    for name, rel in THUMBS.items():
        shutil.copy2(SRC / rel, th / name)
    shutil.copy2(SRC / "packages/yalkut-source-style-dashboards/docs/img/style_ribbon_two_panels.jpg", th / "yalkut.jpg")
    print("done:", sum(len(v) for v in TOOLS.values()), "files in tools/")


if __name__ == "__main__":
    main()

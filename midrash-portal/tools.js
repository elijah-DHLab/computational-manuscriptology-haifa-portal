/* Portal manifest: THE single place that defines the portal content.
   Written as JSON inside a JS assignment so the pages also work from file:// (no fetch needed).
   To add a tool: add an object to "tools" (mode "embed" = lives in tools/<id>/ and opens in the in-portal viewer;
   mode "link" = opens the external address in a new tab). Later this can become the registry of a VRE. */
window.PORTAL = {
  "site": {
    "title": { "he": "פורטל חקר המדרש", "en": "Midrash Exploration Portal" },
    "subtitle": {
      "he": "כלים לבחינת טקסט מדרשי לכל אורכו: סגנון, מקורות ונקודות שינוי",
      "en": "Tools for examining a midrashic text along its whole length: style, sources and change points"
    },
    "beta": {
      "he": "גרסה פרה-לימינארית ראשונית (בטא) לפידבק ראשוני. הכלים בפיתוח, חלק מהממצאים טרם אושרו, ואין להסיק מהם מסקנות על תהליכי התהוות של החיבורים.",
      "en": "Preliminary beta version for first feedback. The tools are under development, some findings are not yet confirmed, and nothing here supports conclusions about how the works were formed."
    },
    "mobile": {
      "he": "הכלים מתוכננים למסך גדול. בטלפון מומלץ לפתוח בלשונית נפרדת ולסובב את המכשיר לרוחב.",
      "en": "The tools are designed for large screens. On a phone, open a tool in its own tab and rotate the device."
    },
    "feedback_url": "",
    "feedback_label": { "he": "שליחת פידבק", "en": "Send feedback" },
    "footer": {
      "he": "מעבדת Elijah DH, אוניברסיטת חיפה · פרויקט ERC MiDRASH",
      "en": "Elijah DH Lab, University of Haifa · ERC MiDRASH project"
    }
  },
  "groups": [
    {
      "id": "character",
      "title": { "he": "היכן משתנה אופי הטקסט?", "en": "Where does the character of the text change?" },
      "intro": {
        "he": "פרופיל קלאסטרים (אישכול לא מונחה) וזיהוי נקודות שינוי לאורך חיבורי המדרש.",
        "en": "Cluster profiles (unsupervised clustering) and change-point detection along midrashic works."
      }
    },
    {
      "id": "composition",
      "title": { "he": "ממה מורכב הטקסט?", "en": "What is the text made of?" },
      "intro": {
        "he": "סיווג סגנון, זיהוי מקורות והדמיית שימוש חוזר בניסוח (text reuse) בחיבורים אנתולוגיים.",
        "en": "Style classification, source identification and text-reuse views of anthological works."
      }
    }
  ],
  "tools": [
    {
      "id": "textual-variation", "group": "character", "mode": "embed", "status": "beta",
      "title": { "he": "שונות טקסטואלית", "en": "Textual variation" },
      "desc": {
        "he": "139 חיבורים, 64,838 מקטעים של 50 מילים, 7 קלאסטרים. רצועת מקטעים, אפיון כל קלאסטר, ובדיקת מובהקות לכל יחידה מול שאר החיבור.",
        "en": "139 works, 64,838 chunks of 50 words, 7 clusters. A chunk strip, a profile of each cluster, and a significance test of each unit against the rest of the work."
      },
      "credit": { "he": "בנייה: משה לביא · אלגוריתם האישכול: עדי חולב", "en": "Built by Moshe Lavee · clustering algorithm: Adi Cholev" },
      "caveat": { "he": "מילון הנתונים טרם סופי; שאלות פתוחות לעדי חולב.", "en": "The data dictionary is not final; open questions to Adi Cholev." },
      "entries": [
        { "path": "tools/textual-variation/index.html", "label": { "he": "רצועת מקטעים", "en": "Chunk strip" } },
        { "path": "tools/textual-variation/cluster_profile.html", "label": { "he": "אפיון קלאסטר", "en": "Cluster profile" } },
        { "path": "tools/textual-variation/variation.html", "label": { "he": "בדיקת שונות", "en": "Variation test" } }
      ]
    },
    {
      "id": "rabbah-clusters", "group": "character", "mode": "embed", "status": "beta",
      "title": { "he": "ניתוח קלאסטרים: שמות רבה ודברים רבה", "en": "Cluster analysis: Exodus Rabbah and Deuteronomy Rabbah" },
      "desc": {
        "he": "פרופילי קלאסטרים לפי יחידות ולפי חלוקות, מדדי שונות והשוואת קבוצות; ובדיקה האם שני חלקי שמות רבה נבדלים זה מזה בפרופיל.",
        "en": "Cluster profiles by unit and by division, variation measures and group comparison; plus a test of whether the two parts of Exodus Rabbah differ in profile."
      },
      "credit": { "he": "בנייה: משה לביא · אלגוריתם האישכול: עדי חולב", "en": "Built by Moshe Lavee · clustering algorithm: Adi Cholev" },
      "caveat": { "he": "שמות רבה מבוסס על נתונים ישנים וגסים יותר; בדיקת החלוקה טרם נסקרה.", "en": "Exodus Rabbah uses older, coarser data; the split test has not yet been reviewed." },
      "thumb": "assets/thumbs/rabbah-clusters.png",
      "entries": [
        { "path": "tools/rabbah-clusters/shmot_rabbah_clusters_v5.html", "label": { "he": "שמות רבה", "en": "Exodus Rabbah" } },
        { "path": "tools/rabbah-clusters/devarim_rabbah_clusters_v1.html", "label": { "he": "דברים רבה", "en": "Deuteronomy Rabbah" } },
        { "path": "tools/rabbah-clusters/shmot_rabbah_split_test_v1.html", "label": { "he": "מבחן החלוקה (שמות רבה)", "en": "Split test (Exodus Rabbah)" } }
      ]
    },
    {
      "id": "changepoints", "group": "character", "mode": "embed", "status": "beta",
      "title": { "he": "נקודות שינוי יציבות בחמשת ספרי רבה", "en": "Stable change points in the five Rabbah books" },
      "desc": {
        "he": "2,720 ריצות PELT לכל ספר, בקונפיגורציות שונות. היכן נקודת שינוי חוזרת בכל ההגדרות, ואיך הספרים נבדלים.",
        "en": "2,720 PELT runs per book across configurations: where a change point recurs under every setting, and how the books differ."
      },
      "credit": { "he": "בנייה: משה לביא · נתוני הריצות: עדי חולב", "en": "Built by Moshe Lavee · run data: Adi Cholev" },
      "caveat": { "he": "משמעות \"בלוק\" והשוואה מול טקסט מעורבב טרם אושרו מול עדי; המבחן מול אפס הוא הזזה מעגלית בלבד.", "en": "The meaning of \"block\" and a comparison against shuffled text are not yet confirmed with Adi; the null model is a circular shift only." },
      "thumb": "assets/thumbs/changepoints.png",
      "entries": [
        { "path": "tools/changepoints/index.html", "label": { "he": "דאשבורד נקודות שינוי", "en": "Change-points dashboard" } }
      ]
    },
    {
      "id": "cluster-explorer", "group": "character", "mode": "link", "status": "beta",
      "title": { "he": "סייר הקלאסטרים המדרשי", "en": "Midrashic Cluster Explorer" },
      "desc": {
        "he": "ממשק האישכול האוטומטי של פרויקט MiDRASH, לעיון בקלאסטרים על פני הקורפוס המדרשי.",
        "en": "The automatic-clustering interface of the MiDRASH project, for browsing clusters across the midrashic corpus."
      },
      "credit": { "he": "פיתוח: עדי חולב (אתר המעבדה)", "en": "Developed by Adi Cholev (lab site)" },
      "entries": [
        { "path": "https://hamatate.labgen.info/midrash/", "label": { "he": "פתיחת הסייר", "en": "Open the explorer" } }
      ]
    },
    {
      "id": "yalkut", "group": "composition", "mode": "embed", "status": "beta",
      "title": { "he": "ילקוט שמעוני: סגנון ומקורות", "en": "Yalkut Shimoni: style and sources" },
      "desc": {
        "he": "קריאה רחוקה של ילקוט שמעוני (תורה ונ\"ך): סיווג סגנון (שישה סגנונות) וזיהוי המקור הדומה ביותר לכל מקטע של כ-50 מילים.",
        "en": "Distant reading of Yalkut Shimoni (Torah and Nach): a six-way style classifier and the most similar source for every ~50-word chunk."
      },
      "credit": { "he": "בנייה: משה לביא · מסווג הסגנון וזיהוי המקבילות: מחקר מעבדת Elijah", "en": "Built by Moshe Lavee · style classifier and parallel detection: Elijah Lab research" },
      "caveat": { "he": "תיאורי בלבד: אין מסקנה על תהליכי התהוות; \"אין מקבילה\" אינו מפורש.", "en": "Descriptive only: no conclusion about formation processes; \"no parallel\" is not interpretable." },
      "thumb": "assets/thumbs/yalkut.jpg",
      "needs_http": true,
      "entries": [
        { "path": "tools/yalkut/source_map.html", "label": { "he": "מפת המקורות", "en": "Source map" } },
        { "path": "tools/yalkut/style_matrix.html", "label": { "he": "מטריצת הסגנון", "en": "Style matrix" } },
        { "path": "tools/yalkut/style_ribbon.html", "label": { "he": "רצועת סגנון", "en": "Style ribbon" } }
      ]
    },
    {
      "id": "oppenheim128-map", "group": "composition", "mode": "embed", "status": "beta",
      "title": { "he": "מפת-על: כתב יד אופנהיימר 128 (אב-טיפוס)", "en": "Overview map: MS Oppenheim 128 (prototype)" },
      "desc": {
        "he": "494 מקטעים של אנתולוגיה מדרשית וההתאמות שלהם לחיבורים אחרים (ACT): מפה כוללת, ומטריצה של חיבור אחד.",
        "en": "494 segments of a midrashic anthology and their matches to other works (ACT): a global map and a one-work matrix."
      },
      "credit": { "he": "אב-טיפוס: משה לביא · נתוני ההתאמות: צוות ACT של המעבדה", "en": "Prototype: Moshe Lavee · match data: the lab's ACT team" },
      "caveat": { "he": "אב-טיפוס לגיבוש מצבי תצוגה; היררכיית המיקום הוסקה ולא אושרה.", "en": "A prototype for settling display modes; the locator hierarchy was inferred, not confirmed." },
      "entries": [
        { "path": "tools/oppenheim128-map/index.html", "label": { "he": "מפת-על", "en": "Overview map" } }
      ]
    },
    {
      "id": "kashi-explorer", "group": "composition", "mode": "link", "status": "beta",
      "title": { "he": "סוקר שימוש חוזר בטקסט: אופנהיימר 128", "en": "Text-reuse explorer: MS Oppenheim 128" },
      "desc": {
        "he": "האפליקציה האינטראקטיבית והדו\"ח של נועם קאשי על התאמות הטקסט בכתב היד.",
        "en": "Noam Kashi's interactive app and report on the text matches of the manuscript."
      },
      "credit": { "he": "פיתוח: נועם קאשי", "en": "Developed by Noam Kashi" },
      "entries": [
        { "path": "https://kashi-noam.github.io/Oppenheimer-manuscript-text-reuse-analysis/app/#matches", "label": { "he": "האפליקציה", "en": "Interactive app" } },
        { "path": "https://kashi-noam.github.io/Oppenheimer-manuscript-text-reuse-analysis/report/", "label": { "he": "הדו\"ח", "en": "Report" } }
      ]
    },
    {
      "id": "borrowing-line", "group": "composition", "mode": "link", "status": "beta",
      "title": { "he": "קו השאילה במדרש", "en": "The borrowing line in midrash" },
      "desc": {
        "he": "כמה מהניסוח של כל מקטע של 50 מילים משותף לחיבור מדרשי אחר (רצפים של ארבע מילים, ללא ציטוטי מקרא), ב-35 חיבורי מדרש.",
        "en": "How much of each 50-word segment's phrasing is shared with another midrashic work (four-word sequences, biblical quotations excluded), across 35 works."
      },
      "credit": { "he": "פיתוח: עדי חולב", "en": "Developed by Adi Cholev" },
      "caveat": { "he": "ניסוח משותף אינו מכריע מי שאל ממי. כרגע מתפרסם כארטיפקט של קלוד.", "en": "Shared phrasing does not establish who borrowed from whom. Currently hosted as a Claude artifact." },
      "entries": [
        { "path": "https://claude.ai/artifact/V8DHAJUsJNtxbzVHqsEfAX", "label": { "he": "פתיחה", "en": "Open" } }
      ]
    }
  ]
};

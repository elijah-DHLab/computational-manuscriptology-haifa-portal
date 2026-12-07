/* Single source of truth for the poster gallery.
   Step boxes are fractions of the poster: [x, y, width, height].
   For the live (HTML) poster, boxes are re-measured from the poster's own DOM
   via data-step attributes when the browser allows it; the fractions are the fallback. */
window.LAB = {
  url: "https://elijahlab.haifa.ac.il/?lang=en",
  email: "Elijah-Lab@univ.haifa.ac.il"
};

window.CONFERENCE = {
  name: "Wonders of Computational Manuscriptology",
  url: "https://tau-ch.github.io/Wonders_of_Computational_Manuscriptology/",
  program: "https://tau-ch.github.io/Wonders_of_Computational_Manuscriptology/program.html",
  committee: "https://tau-ch.github.io/Wonders_of_Computational_Manuscriptology/committee.html",
  contact: "https://tau-ch.github.io/Wonders_of_Computational_Manuscriptology/contact.html",
  register: "https://docs.google.com/forms/d/e/1FAIpQLScYyeaCHEGKt56zqb3ukqpSvNmLmnojdu75tX7rxsCt-8B78g/viewform",
  midrash: "https://www.midrash.eu/"
};

window.POSTERS = [
  {
    id: "distant-reading",
    num: "01",
    title: "Digital Distant Reading",
    subtitle: "An MTM (Multi-Text Manuscript) Approach to Midrashic Literature",
    authors: ["Moshe Lavee", "Adi Cholev", "Liat Bonen", "Eliezer Baumgarten"],
    tags: ["Distant reading", "Style classification", "Change-point detection"],
    summary: "A midrashic anthology is an ensemble of works that has a meaning of its own. The poster proposes a typology of Multi-Text Manuscripts, then tests three computational approaches on Yalkut Shimoni and the Rabbah books: text reuse with supervised style classification, change-point detection, and unsupervised style clusters.",
    kind: "image",
    src: "posters/moshe-distant-reading.webp",
    thumb: "assets/img/moshe-distant-reading-thumb.webp",
    w: 4800, h: 6799,
    alt: "Poster: Digital Distant Reading, an MTM approach to midrashic literature",
    system: {
      name: "Midrash Exploration Portal",
      status: "Phase A · preliminary beta",
      url: "midrash-portal/index.html",
      external: false,
      cta: "Open the portal",
      desc: "The lab's small tools for examining a midrashic text along its whole length: textual variation across 139 works, cluster analyses of the Rabbah books, stable change points, Yalkut Shimoni style and source dashboards, and an overview map of Oppenheim 128. The portal is bilingual; the tools themselves are in Hebrew."
    },
    steps: [
      { short: "Title", title: "Digital Distant Reading", box: [0, 0, 1, 0.178],
        text: "An MTM — Multi-Text Manuscript — approach to midrashic literature, by Moshe Lavee, Adi Cholev, Liat Bonen and Eliezer Baumgarten." },
      { short: "Framework", title: "Framework: four ideas", box: [0.03, 0.168, 0.94, 0.07],
        text: "A Multi-Text Manuscript gathers works, sections or excerpts into an ensemble with a cultural meaning of its own. A typology describes anthologies and compositions and the relations between them, computational methods examine them, and anthological character becomes a variable: a continuum between a systematic work and an anthology." },
      { short: "MTM characteristics", title: "Six characteristics, many combinations", box: [0.03, 0.238, 0.94, 0.225],
        text: "Unit scale, organising principle, diversity, reworking, segmentation and boundary marking, and awareness of composite character describe any MTM. Each midrashic work — Yalkut Shimoni, Pesikta Rabbati, Parma MS 3122, Deuteronomy Rabbah — combines them differently." },
      { short: "Text reuse & style", title: "Text reuse & supervised style classification", box: [0.03, 0.465, 0.31, 0.40],
        text: "Verbal parallels with known rabbinic texts, plus a trained classifier that assigns each paragraph a style. In Yalkut Shimoni the Torah books switch sources less often (8.3 against 11.9 shifts per 1,000 words), and the predicted styles show the same gap." },
      { short: "Change points", title: "Change-point detection", box: [0.345, 0.465, 0.30, 0.365],
        text: "Locates where a text's linguistic profile shifts and how sharply. How often it shifts gauges anthological character, and the strongest shifts flag possibly extraneous passages — shown here for Deuteronomy, Numbers and Exodus Rabbah." },
      { short: "Style clusters", title: "Unsupervised style clusters", box: [0.65, 0.465, 0.33, 0.385],
        text: "Groups paragraphs by stylistic similarity, with no predefined categories; the spread within and across texts shows continuity, diversity and local variation. Block 14 of Deuteronomy Rabbah lies far outside the range expected by chance." },
      { short: "The foreign body", title: "Both methods reveal the foreign body", box: [0.345, 0.52, 0.63, 0.16],
        text: "At the end of Deuteronomy Rabbah, change-point detection and clustering independently identify an embedded foreign unit: Midrash Petirat Moshe." },
      { short: "Exodus Rabbah", title: "Exodus Rabbah: no strong split", box: [0.345, 0.675, 0.63, 0.215],
        text: "Neither approach reveals a strong difference between the two parts of Exodus Rabbah at the presumed compositional boundary: there is a strong change point there, but no apparent difference in how often changes occur." },
      { short: "Conclusions", title: "Conclusions", box: [0.03, 0.88, 0.94, 0.09],
        text: "Variation makes MTM characteristics visible, but what it means remains a philological question. Distant patterns direct close reading to specific passages, and anthological character, as a variable, implies a distinct history of formation for each text and manuscript." }
    ]
  },
  {
    id: "midrash-atlas",
    num: "02",
    title: "Building the MiDRASH Atlas",
    subtitle: "From Data Modelling to Interactive Visualization",
    authors: ["Mia Joskowicz", "Liat Bonen", "Daniel Caine", "Eliezer Baumgarten", "Moshe Lavee"],
    tags: ["Data modelling", "Atlas", "Interactive visualization"],
    summary: "The Atlas is a digital research environment that treats Hebrew manuscripts as both material and textual entities. It integrates bibliographic data, transcriptions and scholarly outputs, and offers maps, chronologies, relational tables and entity pages — with provenance and uncertainty kept visible.",
    kind: "image",
    src: "posters/mia-atlas.webp",
    thumb: "assets/img/mia-atlas-thumb.webp",
    w: 4800, h: 6787,
    alt: "Poster: Building the MiDRASH Atlas, from data modelling to interactive visualization",
    system: {
      name: "The MiDRASH Atlas",
      status: "Live system",
      url: "https://elijah-dhlab.github.io/atlas/",
      external: true,
      cta: "Open the Atlas",
      desc: "The interface behind the poster: explore the corpus through maps and chronological distributions, browse and pivot between witnesses, works and places, and open individual entity pages with their scholarly assertions, facsimiles and transcriptions."
    },
    steps: [
      { short: "Title", title: "Building the MiDRASH Atlas", box: [0, 0, 1, 0.098],
        text: "From data modelling to interactive visualization — Mia Joskowicz, Liat Bonen, Daniel Caine, Eliezer Baumgarten and Moshe Lavee." },
      { short: "The vision", title: "The vision", box: [0.03, 0.098, 0.94, 0.075],
        text: "A digital research environment for studying Hebrew manuscripts as both material and textual entities. It integrates bibliographic data, transcriptions and scholarly research outputs, and lets scholars explore Jewish textual traditions across geographical, chronological and other dimensions." },
      { short: "Challenges", title: "Challenges and objectives", box: [0.03, 0.163, 0.94, 0.155],
        text: "Five goals: synthesize heterogeneous sources, contextualize space and time, integrate with the National Library of Israel, make complex knowledge explorable, and stay extensible, flexible and preservable." },
      { short: "Integration", title: "Integration and exchange", box: [0.03, 0.322, 0.30, 0.26],
        text: "A shared data infrastructure joins NLI bibliographic data, MiDRASH research outputs and external sources such as gazetteers in one integrated knowledge model, which feeds an independent publication and a research interface." },
      { short: "Data model", title: "Modeling interconnected knowledge", box: [0.35, 0.322, 0.30, 0.26],
        text: "Physical witnesses and literary works are linked through occurrences — attestations of a work in a witness — alongside events, texts and scholarly assertions, always carrying evidence, provenance, attribution and uncertainty." },
      { short: "Assertions", title: "Representing scholarly assertions", box: [0.665, 0.322, 0.305, 0.26],
        text: "Each assertion keeps its provenance: who attributed it, the source, the textual and material evidence, and an assessment — so different, even conflicting, descriptions can coexist." },
      { short: "Corpus-level view", title: "Corpus-level exploration", box: [0.03, 0.606, 0.30, 0.295],
        text: "Maps of places of writing and publication, and distributions of manuscripts and printed editions by century, refined with filters and drilled down to the records and sources underneath." },
      { short: "Relational view", title: "Relational exploration", box: [0.35, 0.606, 0.30, 0.295],
        text: "Browse by entity type, filter, group and pivot between related entities — for example, group witnesses by the works they contain." },
      { short: "Entity pages", title: "Individual entity pages", box: [0.665, 0.606, 0.305, 0.295],
        text: "Dedicated pages for witnesses, works, occurrences and places, with metadata, scholarly assertions, related entities, and facsimiles and transcriptions where available." },
      { short: "Evolving infrastructure", title: "An evolving research infrastructure", box: [0.03, 0.9, 0.94, 0.085],
        text: "The current implementation integrates a selected corpus of manuscripts and printed editions with metadata, facsimiles, transcriptions and historical gazetteers. Scholarly requirements, modelling and interface design inform one another; the QR code leads to the Atlas." }
    ]
  },
  {
    id: "connecting-knowledge",
    num: "03",
    title: "Connecting Scholarly Knowledge",
    subtitle: "Adopting and extending BIBFRAME for midrash",
    authors: ["Noam Kashi", "Moshe Lavee", "Daniel Caine", "Eliezer Baumgarten", "Natan Tzidkani"],
    tags: ["Ontology", "BIBFRAME", "Linked open data"],
    summary: "Eight inventories of rabbinic literature describe the same midrashic compositions — and disagree about what counts as one composition, what it is called, and what sits inside what. The poster extends BIBFRAME so that this disagreement is documented, not resolved.",
    kind: "live",
    src: "posters/noam-connecting-knowledge.html",
    thumb: null,
    w: 3175, h: 4498,
    alt: "Poster: Connecting Scholarly Knowledge, adopting and extending BIBFRAME for midrash",
    system: {
      name: "Midrash RDF portal",
      status: "Live system",
      url: "https://kashi-noam.github.io/midrash-rdf-v5",
      external: true,
      cta: "Open the portal",
      desc: "The corpus redrawn as each inventory has it: choose an inventory and the nesting changes. A record for every composition with its eight inventory entries, a matrix of all eight inventories, ready-made queries and paths between items, in Hebrew and English."
    },
    steps: [
      { short: "Title", title: "Connecting Scholarly Knowledge", dom: "title", box: [0, 0, 1, 0.16],
        text: "Adopting and extending BIBFRAME for midrash — Noam Kashi, with Moshe Lavee, Daniel Caine, Eliezer Baumgarten and Natan Tzidkani." },
      { short: "The problem", title: "Juxtaposing divergent inventories' perspectives", dom: "problem", box: [0.035, 0.177, 0.93, 0.088],
        text: "Eight inventories describe the same midrashic compositions but disagree about what counts as one composition, what it is called, and what sits inside what. The aim is an ontology that represents these multiple pictures of knowledge." },
      { short: "Figure 1 · Exodus Rabbah", title: "Exodus Rabbah, nested in opposite directions", dom: "fig1", box: [0.035, 0.314, 0.454, 0.195],
        text: "Encyclopaedia Judaica and Wikipedia place Exodus Rabbah inside Part 1; Strack–Stemberger, Reizel and the Responsa Project place Parts 1 and 2 inside Exodus Rabbah." },
      { short: "Figure 2 · Genesis Rabbah", title: "Genesis Rabbah – Vayehi: eight entries, eight placements", dom: "fig2", box: [0.512, 0.314, 0.454, 0.195],
        text: "One composition has its own entry in one inventory, sits inside Genesis Rabbah in five, inside Midrash Rabbah on the Torah in one, and is absent from one." },
      { short: "The approach", title: "The model: BIBFRAME, extended", dom: "approach", box: [0.035, 0.558, 0.283, 0.209],
        text: "A composition is a bf:Work and a family of compositions a bf:Hub. The project adds an entry for every composition in every inventory, recording how that inventory treats it. There is no single \u201cpart of\u201d statement: disagreement is documented, not resolved." },
      { short: "Figure 3 · The model", title: "The model", dom: "fig3", box: [0.341, 0.558, 0.625, 0.252],
        text: "BIBFRAME's core (navy) and the project's extension (copper): compositions, families, inventory entries and how they are listed, referenced texts, and National Library IDs." },
      { short: "Explore the data", title: "Explore the data", dom: "explore", box: [0.035, 0.858, 0.93, 0.126],
        text: "159 compositions, 8 inventories, 1,247 inventory entries and 9,584 RDF statements, as open Turtle and CSV. The portal redraws the corpus as each inventory has it; the QR code leads to the portal." }
    ]
  }
];

window.PEOPLE = [
  { name: "Moshe Lavee", posters: ["01", "02", "03"] },
  { name: "Liat Bonen", posters: ["01", "02"] },
  { name: "Eliezer Baumgarten", posters: ["01", "02", "03"] },
  { name: "Daniel Caine", posters: ["02", "03"] },
  { name: "Adi Cholev", posters: ["01"] },
  { name: "Mia Joskowicz", posters: ["02"] },
  { name: "Noam Kashi", posters: ["03"] },
  { name: "Natan Tzidkani", posters: ["03"] }
];

"""Book 1, Storm Theory: sigma, Coherence, and the End of Singularities -> reading room.

Assembles the full 787-page volume in reading order from:
  - front_matter.docx (copyright & publication details)
  - notation_table.docx (Notation Table / Key of Symbol Usage)
  - book1_full.docx (Preface, Introduction, Parts I-IV, Appendices A-N,
    Epilogue, Scale Ladder, Derivations — byte-identical to EPICAC's master .docx)
  - index.docx (A-Z Index)

Output uses the shared engine in read/reader.css and read/reader.js.
"""
import html, os, re, zipfile
from lxml import etree

from build_reader import (W, M, q, lname, esc, ptext, slugify, math_span, SITE,
                          toc_html, PAGE)

BODY_DOCX = "/workspace/einstein/appendices/book1_full.docx"
COMPANION_DIR = "/workspace/book1_reader_src"

ST_CONFIG = {
    "title": "Storm Theory: σ, Coherence, and the End of Singularities",
    "subtitle": "A New Foundation for Physics",
    "author": "Kyle R. Hudson",
    "pdf": "../../Storm-Theory.pdf",
    "pages": 787,
    "cover": "../../Cover.jpg",
    "kicker": "Book One",
    "taxonomy": {
        "notation": ["glossary", "fw-7a-1"],
        "preface": ["root", "domain-determinism", "domain-indeterminism"],
        "introduction": ["kingdom-7", "phylum-7a"],
        "part-1-chapter-0": ["phylum-7a", "fw-7a-1", "domain-indeterminism"],
        "part-1-chapter-1": ["fw-7a-1", "domain-indeterminism"],
        "part-1-chapter-2": ["phylum-7a", "fw-7a-2"],
        "part-1-chapter-6": ["phylum-7b", "fw-7b-2"],
        "part-1-chapter-7": ["phylum-7b", "fw-7b-1"],
        "part-1-chapter-14": ["fw-1a-2", "fw-7b-1"],
        "appendix-b": ["kingdom-7", "fw-7a-1"],
        "appendix-l": ["glossary"],
        "appendix-m": ["phylum-7b", "fw-7b-1"],
        "part-2-chapter-1": ["fw-1a-2", "phylum-7b"],
        "part-2-chapter-2": ["fw-7a-1", "phylum-7a"],
        "part-2-chapter-3": ["fw-1a-2", "fw-7b-1"],
        "part-2-chapter-4": ["fw-7b-1", "phylum-7b"],
        "part-2-chapter-6": ["fw-7b-1", "phylum-7b"],
        "part-2-chapter-7": ["phylum-7b", "fw-7b-2"],
        "coherence-lagrangian": ["kingdom-7", "fw-7a-2"],
        "part-3-chapter-1": ["fw-7a-2", "phylum-7a"],
        "part-3-chapter-4": ["fw-7b-2", "phylum-7b"],
        "end-of-continuity": ["phylum-7b", "fw-7b-2"],
        "part-4-chapter-1": ["kingdom-5", "phylum-7a"],
        "part-4-chapter-7": ["kingdom-6", "phylum-6a"],
        "epilogue": ["kingdom-7", "domain-indeterminism", "phylum-7b"],
        "scale-ladder": ["kingdom-7", "glossary"],
        "derivations": ["fw-7a-1", "fw-7b-1", "fw-7b-2"],
        "appendix-n": ["fw-7b-1", "phylum-7b"],
    },
}

# Exact section start definitions in book1_full.docx (body child index -> metadata).
# Verified directly against book1_full.docx and the 787-page Storm-Theory.pdf.
# Tuple: (body_idx, slug, part_header, eyebrow, title, toc_label, skip_next_title_para)
BODY_SECTIONS = [
    (0,    "preface",              "", "", "Preface", "Preface", False),
    (69,   "introduction",         "", "", "Introduction", "Introduction", False),

    # Part I
    (82,   "part-1-chapter-0",     "Part I — Storm Theory", "Chapter 0", "The Storm Equation", "Ch. 0 — The Storm Equation", False),
    (141,  "part-1-chapter-1",     "Part I — Storm Theory", "Chapter 1", "σ-Being/Indeterminacy", "Ch. 1 — σ-Being/Indeterminacy", True),
    (178,  "part-1-chapter-2",     "Part I — Storm Theory", "Chapter 2", "Coherence (C) and Internal Degrees of Freedom (Ω)", "Ch. 2 — Coherence (C) and Ω", False),
    (234,  "part-1-chapter-3",     "Part I — Storm Theory", "Chapter 3", "Scale (S) and the Illusion of Stability", "Ch. 3 — Scale (S) and Stability", True),
    (300,  "part-1-chapter-4",     "Part I — Storm Theory", "Chapter 4", "Persistence as Active Self-Repair", "Ch. 4 — Persistence as Self-Repair", True),
    (351,  "part-1-chapter-5",     "Part I — Storm Theory", "Chapter 5", "Boundaries, Identity, and the Maintenance of the Self", "Ch. 5 — Boundaries & Identity", True),
    (400,  "part-1-chapter-6",     "Part I — Storm Theory", "Chapter 6", "Gravitation as Coherence Gradient Dynamics", "Ch. 6 — Gravitation as Gradient Dynamics", True),
    (500,  "part-1-chapter-7",     "Part I — Storm Theory", "Chapter 7", "Singularity and the Maximum-Symmetry State", "Ch. 7 — Singularity & Max Symmetry", True),
    (668,  "part-1-chapter-8",     "Part I — Storm Theory", "Chapter 8", "Time as Local Coherence Rhythm", "Ch. 8 — Time as Coherence Rhythm", False),
    (730,  "part-1-chapter-9",     "Part I — Storm Theory", "Chapter 9", "Mind as Coherence Allocation", "Ch. 9 — Mind as Coherence Allocation", True),
    (801,  "part-1-chapter-10",    "Part I — Storm Theory", "Chapter 10", "Thermal Phenomena Without Entropy", "Ch. 10 — Thermal Phenomena", False),
    (862,  "part-1-chapter-11",    "Part I — Storm Theory", "Chapter 11", "Causality as Coherence Memory", "Ch. 11 — Causality as Memory", True),
    (999,  "part-1-chapter-12",    "Part I — Storm Theory", "Chapter 12", "Coherent Entities and Persons", "Ch. 12 — Coherent Entities & Persons", False),
    (1150, "part-1-chapter-13",    "Part I — Storm Theory", "Chapter 13", "Epistemology in the Storm", "Ch. 13 — Epistemology in the Storm", True),
    (1236, "part-1-chapter-14",    "Part I — Storm Theory", "Chapter 14", "Storm Theory and Relativity", "Ch. 14 — Storm Theory and Relativity", True),
    (1341, "part-1-chapter-15",    "Part I — Storm Theory", "Chapter 15", "Non-Local Reconfiguration", "Ch. 15 — Non-Local Reconfiguration", True),
    (1427, "part-1-chapter-16",    "Part I — Storm Theory", "Chapter 16", "The Conditions for Non-Local Jump", "Ch. 16 — Conditions for Non-Local Jump", True),
    (1537, "part-1-chapter-17",    "Part I — Storm Theory", "Chapter 17", "The Real and the Possible", "Ch. 17 — The Real and the Possible", False),
    (1632, "part-1-chapter-18",    "Part I — Storm Theory", "Chapter 18", "Time as Persistence Within σ", "Ch. 18 — Time as Persistence Within σ", False),
    (1741, "part-1-chapter-19",    "Part I — Storm Theory", "Chapter 19", "Measurement, Observation, and the Illusion of Objectivity", "Ch. 19 — Measurement & Observation", False),

    # Part I Appendices A-M
    (1868, "appendix-a",           "Appendices", "Appendix A", "Glossary of Core Terms", "Appendix A — Glossary of Core Terms", False),
    (1946, "appendix-b",           "Appendices", "Appendix B", "The 7 Axioms of Storm Theory", "Appendix B — The 7 Axioms", False),
    (1980, "appendix-c",           "Appendices", "Appendix C", "Comparative Framework of Physical Paradigms", "Appendix C — Comparative Framework", False),
    (2002, "appendix-d",           "Appendices", "Appendix D", "The Non-Fusion Principle", "Appendix D — The Non-Fusion Principle", False),
    (2096, "appendix-e",           "Appendices", "Appendix E", "Formal Proofs", "Appendix E — Formal Proofs", False),
    (2180, "appendix-f",           "Appendices", "Appendix F", "The τ-Functional and the Ontology of Personhood", "Appendix F — The τ-Functional", False),
    (2226, "appendix-g",           "Appendices", "Appendix G", "Emergence of Personhood in Storm Theory", "Appendix G — Emergence of Personhood", False),
    (2267, "appendix-h",           "Appendices", "Appendix H", "Regarding the Limitations of Deterministic Mathematics", "Appendix H — Deterministic Math Limits", False),
    (2344, "appendix-i",           "Appendices", "Appendix I", "Coherence Shelters: Large C Objects as Coherence Wells", "Appendix I — Coherence Shelters", False),
    (2462, "appendix-j",           "Appendices", "Appendix J", "Operational Measurement of Coherence and Its Gradients", "Appendix J — Operational Measurement", False),
    (2548, "appendix-k",           "Appendices", "Appendix K", "Measuring Coherence and the Coherence Potential Field (Equations)", "Appendix K — Coherence Potential Field", False),
    (2620, "appendix-l",           "Appendices", "Appendix L", "Comprehensive Glossary & Symbol Guide", "Appendix L — Comprehensive Glossary", False),
    (2680, "appendix-m",           "Appendices", "Appendix M", "Scale-Relative Geometry & Coordinate Frames in Storm Theory", "Appendix M — Scale-Relative Geometry", False),

    # Part II
    (2851, "part-2-chapter-1",     "Part II — The Collapse of Metric Ontology", "Part II · Chapter 1", "The Classical Problem of Singularities", "Ch. 1 — Classical Singularities", False),
    (3115, "part-2-chapter-2",     "Part II — The Collapse of Metric Ontology", "Part II · Chapter 2", "σ as the Fundamental Ground", "Ch. 2 — σ as Fundamental Ground", False),
    (3426, "part-2-chapter-3",     "Part II — The Collapse of Metric Ontology", "Part II · Chapter 3", "Einstein Field Equations and Curvature Divergence", "Ch. 3 — Einstein Field Equations", False),
    (3721, "part-2-chapter-4",     "Part II — The Collapse of Metric Ontology", "Part II · Chapter 4", "The σ-Dependent Metric Tensor", "Ch. 4 — The σ-Dependent Metric", False),
    (3945, "part-2-chapter-5",     "Part II — The Collapse of Metric Ontology", "Part II · Chapter 5", "Collapse, Not Singularity: The σ-Dominant Region", "Ch. 5 — Collapse, Not Singularity", False),
    (3998, "part-2-chapter-6",     "Part II — The Collapse of Metric Ontology", "Part II · Chapter 6", "The σ-Metric Regularity Theorem", "Ch. 6 — σ-Metric Regularity Theorem", False),
    (4271, "part-2-chapter-7",     "Part II — The Collapse of Metric Ontology", "Part II · Chapter 7", "Collapse Regions", "Ch. 7 — Collapse Regions", False),
    (4492, "part-2-chapter-8",     "Part II — The Collapse of Metric Ontology", "Part II · Chapter 8", "Photon-Coherence Dissipation Signatures (An Unambiguous Storm Theory Prediction)", "Ch. 8 — Photon-Coherence Dissipation", False),

    # Part III
    (4844, "coherence-lagrangian", "Part III — Coherence Networks", "Part III", "The Coherence Lagrangian", "The Coherence Lagrangian", False),
    (4950, "part-3-chapter-1",     "Part III — Coherence Networks", "Part III · Chapter 1", "Coherence Networks: The Hidden Architecture Beneath Every Scale", "Ch. 1 — Coherence Networks", True),
    (5543, "part-3-chapter-2",     "Part III — Coherence Networks", "Part III · Chapter 2", "Filament Dynamics: Growth, Decay, and Reinforcement", "Ch. 2 — Filament Dynamics", False),
    (6059, "part-3-chapter-3",     "Part III — Coherence Networks", "Part III · Chapter 3", "Corrections to Contemporary Physics: Why the Old Foundations Fail", "Ch. 3 — Corrections to Physics", False),
    (6339, "part-3-chapter-4",     "Part III — Coherence Networks", "Part III · Chapter 4", "The Four Fundamental Forces in Filament Ontology", "Ch. 4 — Four Fundamental Forces", False),
    (6498, "part-3-chapter-5",     "Part III — Coherence Networks", "Part III · Chapter 5", "σ → ∞ as the Collapse of Particularity", "Ch. 5 — Collapse of Particularity", False),
    (6924, "part-3-chapter-6",     "Part III — Coherence Networks", "Part III · Chapter 6", "Reconstructing the Early Universe Without Singularities", "Ch. 6 — Early Universe Without Singularities", False),
    (7420, "part-3-chapter-7",     "Part III — Coherence Networks", "Part III · Chapter 7", "Why “Particles” Disappear in a Filament Universe", "Ch. 7 — Why “Particles” Disappear", False),

    # Part IV
    (7745, "end-of-continuity",    "Part IV — The Collapse of Fundamentalism", "Part IV", "The End of Continuity: Coherence, Collapse, and the Death of Λ", "The End of Continuity & Death of Λ", False),
    (7959, "part-4-chapter-1",     "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 1", "Fourth-Order Fallacies: QM and QFT Under Storm Theory", "Ch. 1 — Fourth-Order Fallacies", False),
    (8280, "part-4-chapter-2",     "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 2", "QFT’s Renormalization Is a Confession", "Ch. 2 — Renormalization Is a Confession", False),
    (8350, "part-4-chapter-3",     "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 3", "Vacuum Energy and the Λ Catastrophe", "Ch. 3 — Vacuum Energy & Λ Catastrophe", False),
    (8433, "part-4-chapter-4",     "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 4", "Decoherence, Classicality, and the Illusion of Collapse", "Ch. 4 — Decoherence & Classicality", False),
    (8478, "part-4-chapter-5",     "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 5", "Quantum Entanglement, Nonlocality, and Coherence Filaments", "Ch. 5 — Entanglement & Filaments", False),
    (8517, "part-4-chapter-6",     "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 6", "Quantum Field Modes, Vacuum Fluctuations, and Coherence Boundaries", "Ch. 6 — Quantum Field Modes", False),
    (8580, "part-4-chapter-7",     "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 7", "The Failure of Strings: Coherence, Collapse, and the End of Fundamental Objects", "Ch. 7 — The Failure of Strings", False),
    (8631, "part-4-chapter-8",     "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 8", "Extra Dimensions: Mathematical Convenience, Not Ontology", "Ch. 8 — Extra Dimensions", False),
    (8718, "part-4-chapter-9",     "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 9", "Vacuum Selection, the Landscape, and the Multiverse", "Ch. 9 — Landscape & Multiverse", False),
    (8823, "part-4-chapter-10",    "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 10", "Dualities and the Illusion of Universal Consistency", "Ch. 10 — Dualities & Consistency", False),
    (8930, "part-4-chapter-11",    "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 11", "String Theory as a Coherence-Dependent Effective Field Theory", "Ch. 11 — String Theory as EFT", False),
    (9034, "part-4-chapter-12",    "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 12", "Landscape of Failure Modes", "Ch. 12 — Landscape of Failure Modes", False),
    (9130, "part-4-chapter-13",    "Part IV — The Collapse of Fundamentalism", "Part IV · Chapter 13", "Storm Theory’s Replacement for Strings", "Ch. 13 — Replacement for Strings", False),

    # Back Matter
    (9243, "epilogue",             "Back Matter", "", "Epilogue", "Epilogue", False),
    (9260, "scale-ladder",         "Back Matter", "", "Scale Ladder", "Scale Ladder", False),
    (9413, "derivations",          "Back Matter", "", "Derivations", "Derivations", False),
    (9979, "appendix-n",           "Back Matter", "Appendix N", "Explicit Metric Construction from Coherence and a Toy Model Derivation", "Appendix N — Explicit Metric Construction", False),
]

# Part divider paragraphs in body to skip (already represented as TOC/section part headers)
SKIP_PART_INDICES = {
    80, 81,       # Part I / Storm Theory
    2842, 2843,   # Part II / The Collapse of Metric Ontology...
    4830, 4831, 4832,  # Part III / Coherence Networks: / A New Ontology of Structure
    7735, 7736, 7737,  # Part IV / The Collapse of Fundamentalism: / The End of Geometry as Ontology
    9259,         # Scale Ladder JPEG paragraph
}

# Subheading patterns
RE_NUM_H2 = re.compile(r"^(?:\d+\.\d+(?:\.\d+)?|[A-N]\.\d+(?:[a-z])?|Step\s+\d+|Deliverable\s+[IVX]+|Part\s+[IVX]+\.|\d+\.)\s*[–—-]?\s+\S")
RE_CH_SUMMARY = re.compile(r"^Chapter\s+\d+\s+Summary\b", re.I)


def load(path):
    with zipfile.ZipFile(path) as z:
        return etree.fromstring(z.read("word/document.xml"))


def numbering_formats(path):
    with zipfile.ZipFile(path) as z:
        if "word/numbering.xml" not in z.namelist():
            return {}
        num = etree.fromstring(z.read("word/numbering.xml"))
    absfmt = {}
    for a in num.findall(q("abstractNum")):
        for lvl in a.findall(q("lvl")):
            if lvl.get(q("ilvl")) == "0":
                f = lvl.find(q("numFmt"))
                absfmt[a.get(q("abstractNumId"))] = f.get(q("val")) if f is not None else "bullet"
    out = {}
    for n in num.findall(q("num")):
        aid = n.find(q("abstractNumId")).get(q("val"))
        fmt = absfmt.get(aid, "bullet")
        ov = n.find(q("lvlOverride") + "/" + q("lvl") + "/" + q("numFmt"))
        if ov is not None:
            fmt = ov.get(q("val"))
        out[n.get(q("numId"))] = "decimal" if fmt in ("decimal", "lowerLetter", "upperLetter", "lowerRoman", "upperRoman") else "bullet"
    return out


def run_pieces(r, ctx):
    rp = r.find(q("rPr"))
    bold = ital = False
    va = None
    if rp is not None:
        b = rp.find(q("b"))
        bold = b is not None and b.get(q("val")) not in ("0", "false")
        if b is None:
            rs = rp.find(q("rStyle"))
            bold = rs is not None and rs.get(q("val")) == "Strong"
        it = rp.find(q("i"))
        ital = it is not None and it.get(q("val")) not in ("0", "false")
        v = rp.find(q("vertAlign"))
        va = v.get(q("val")) if v is not None else None

    pieces = []
    buf = []

    def flush():
        if buf:
            s = "".join(buf)
            buf.clear()
            if va == "subscript":
                s = "<sub>" + s + "</sub>"
            elif va == "superscript":
                s = "<sup>" + s + "</sup>"
            if ital:
                s = "<em>" + s + "</em>"
            if bold:
                s = "<strong>" + s + "</strong>"
            pieces.append(("html", s))

    for k in r:
        n = lname(k)
        if n == "t":
            buf.append(esc(k.text or ""))
        elif n == "br":
            if k.get(q("type")) != "page":
                flush()
                pieces.append(("br", None))
        elif n == "tab":
            buf.append(" ")
        elif n == "noBreakHyphen":
            buf.append("‑")
    flush()
    return pieces


def para_blocks(p, ctx):
    """Split a Word paragraph into ('p', html, plain, all_bold) or ('eq', html, '', False).

    Double line breaks (br_run >= 2) split into separate paragraphs.
    Single line breaks inside a paragraph are preserved as <br> (Kyle uses them
    throughout Book 1 for intentional rhythmic/stanza line breaks).
    Leading and trailing line breaks (used for Word vertical spacing) are stripped.
    """
    blocks = []
    cur = []  # (html, plain, boldflag or None)
    br_run = 0
    seen_content = False

    def flush_p():
        if not cur:
            return
        h = "".join(c[0] for c in cur)
        plain = "".join(c[1] for c in cur)
        textful = [c for c in cur if c[1].strip() and c[2] is not None]
        allb = bool(textful) and all(c[2] for c in textful)
        cur.clear()
        # strip leading/trailing <br>
        h = re.sub(r"^(?:\s*<br>\s*)+", "", h)
        h = re.sub(r"(?:\s*<br>\s*)+$", "", h)
        if plain.strip() or re.sub(r"<[^>]+>", "", h).strip() or "math-inline" in h:
            blocks.append(("p", h, plain.strip(), allb))

    for k in p:
        n = lname(k)
        if n == "r":
            rp = k.find(q("rPr"))
            b = rp is not None and rp.find(q("b")) is not None and rp.find(q("b")).get(q("val")) not in ("0", "false")
            if rp is not None and rp.find(q("b")) is None:
                rs = rp.find(q("rStyle"))
                b = rs is not None and rs.get(q("val")) == "Strong"
            for kind, s in run_pieces(k, ctx):
                if kind == "br":
                    br_run += 1
                    continue
                plain = html.unescape(re.sub(r"<[^>]+>", "", s))
                if br_run and seen_content and plain.strip():
                    if br_run >= 2:
                        flush_p()
                    else:
                        cur.append(("<br>", "\n", None))
                if plain.strip():
                    br_run = 0
                    seen_content = True
                cur.append((s, plain, b))
        elif n == "hyperlink":
            for r in k.findall(q("r")):
                rp = r.find(q("rPr"))
                b = rp is not None and rp.find(q("b")) is not None
                for kind, s in run_pieces(r, ctx):
                    if kind == "br":
                        br_run += 1
                    else:
                        plain = html.unescape(re.sub(r"<[^>]+>", "", s))
                        if br_run and seen_content and plain.strip():
                            if br_run >= 2:
                                flush_p()
                            else:
                                cur.append(("<br>", "\n", None))
                        if plain.strip():
                            br_run = 0
                            seen_content = True
                        cur.append((s, plain, b))
        elif n == "oMath":
            if br_run >= 2 and seen_content:
                flush_p()
            elif br_run and seen_content:
                cur.append(("<br>", "\n", None))
            br_run = 0
            seen_content = True
            raw_mt = "".join(t.text or "" for t in k.iter(M + "t"))
            trail_sp = " " if (raw_mt and raw_mt[-1].isspace()) else ""
            lead_sp = " " if (raw_mt and raw_mt[0].isspace() and cur and not cur[-1][0].endswith(" ")) else ""
            cur.append((lead_sp + math_span(k, False, ctx) + trail_sp, raw_mt, None))
        elif n == "oMathPara":
            flush_p()
            br_run = 0
            inner = "".join(math_span(om, True, ctx) for om in k.findall(M + "oMath"))
            blocks.append(("eq", '<div class="equation">' + inner + "</div>", "", False))
    flush_p()

    out = []
    for blk in blocks:
        if blk[0] == "p":
            h = blk[1].strip()
            h = re.sub(r"[ \t]+", " ", h)
            h = re.sub(r"\s*<br>\s*", "<br>", h)
            if not h:
                continue
            out.append(("p", h, blk[2], blk[3]))
        else:
            out.append(blk)
    return out


def para_meta(p, numfmts):
    ppr = p.find(q("pPr"))
    jc = ppr.find(q("jc")).get(q("val")) if (ppr is not None and ppr.find(q("jc")) is not None) else None
    num = None
    if ppr is not None:
        np = ppr.find(q("numPr"))
        if np is not None:
            nid = np.find(q("numId"))
            if nid is not None and nid.get(q("val")) != "0":
                num = numfmts.get(nid.get(q("val")), "bullet")
    szs = []
    for r in p.findall(q("r")):
        t = "".join(x.text or "" for x in r.findall(q("t"))).strip()
        if not t:
            continue
        rp = r.find(q("rPr"))
        if rp is not None:
            s = rp.find(q("sz"))
            if s is not None:
                szs.append(int(s.get(q("val"))))
    maxsz = max(szs) if szs else 0
    return jc == "center", num, maxsz


class STBuilder:
    def __init__(self, ctx_cls):
        self.ctx = ctx_cls()
        self.sections = []
        self.stats = {"tables": 0, "taxonomy_links": 0}
        self._used_ids = set()

    def unique_id(self, base):
        cid = base
        n = 2
        while cid in self._used_ids:
            cid = f"{base}-{n}"
            n += 1
        self._used_ids.add(cid)
        return cid

    def front_matter(self):
        doc = load(os.path.join(COMPANION_DIR, "front_matter.docx"))
        body = doc.find(q("body"))
        ps = [ptext(p).strip() for p in body.findall(q("p"))]
        copy_lines = []
        for t in ps:
            if not t:
                continue
            if t.startswith("Table of Contents") or t == "Storm Theory:":
                break
            copy_lines.append(t)

        h = ['<section class="front" id="front-matter" aria-label="Front matter">']
        h.append('<div class="title-page">')
        h.append('<p class="book-subtitle">Storm Theory:</p>')
        h.append('<h1 class="book-title">σ, Coherence, and the End of Singularities</h1>')
        h.append('<p class="book-subtitle">A New Foundation for Physics</p>')
        h.append('<p class="book-author">by Kyle R. Hudson</p>')
        h.append("</div>")
        h.append('<div class="copyright">')
        for i, t in enumerate(copy_lines):
            if "First Edition" in t and "Storm Theory" in t:
                t = t.replace(" First Edition", "")
                h.append('<p class="cp-title">' + esc(t) + "</p>")
                h.append('<p class="cp">First Edition</p>')
            elif "Kyle R. Hudson Publishing" in t:
                h.append('<p class="cp">Published by Kyle R. Hudson Publishing</p>')
                h.append('<p class="cp">Stow, Ohio</p>')
            elif "kylerhudson@gmail.com" in t:
                h.append('<p class="cp">For permissions or inquiries, contact: <a class="src" href="mailto:kylerhudson@gmail.com">kylerhudson@gmail.com</a></p>')
            else:
                h.append('<p class="cp">' + esc(t) + "</p>")
        h.append("</div>")
        h.append("</section>")
        return "\n".join(h)

    def render_table(self, tbl):
        h = ['<div class="table-wrap"><table class="book-table">']
        rows = tbl.findall(q("tr"))
        for ri, tr in enumerate(rows):
            header = (ri == 0)
            tag = "th" if header else "td"
            h.append("<tr>")
            for tc in tr.findall(q("tc")):
                cell = []
                for p in tc.findall(q("p")):
                    for blk in para_blocks(p, self.ctx):
                        if blk[0] == "eq":
                            cell.append(blk[1])
                        else:
                            c = blk[1]
                            if header:
                                c = re.sub(r"</?strong>", "", c)
                            cell.append(c)
                h.append("<" + tag + (' scope="col"' if header else "") + ">" + "<br>".join(cell) + "</" + tag + ">")
            h.append("</tr>")
        h.append("</table></div>")
        self.stats["tables"] += 1
        return "".join(h)

    def _collect_doc_blocks(self, path, start_idx=0, end_idx=None):
        doc = load(path)
        numfmts = numbering_formats(path)
        body = doc.find(q("body"))
        children = list(body)
        if end_idx is None:
            end_idx = len(children)
        blocks = []
        for idx in range(start_idx, end_idx):
            el = children[idx]
            n = lname(el)
            if n == "p":
                center, num, maxsz = para_meta(el, numfmts)
                blocks.append(dict(kind="p", el=el, idx=idx, center=center, num=num, maxsz=maxsz, text=ptext(el).strip()))
            elif n == "tbl":
                blocks.append(dict(kind="tbl", el=el, idx=idx))
        return blocks

    def render_section(self, sec):
        slug = sec["slug"]
        kind = sec["kind"]
        self._used_ids.add(slug)
        out = [f'<section class="chapter" id="{slug}" data-slug="{slug}">']
        if sec.get("part_banner"):
            out.append(f'<p class="part-label">{esc(sec["part_banner"])}</p>')
        out.append('<header class="chapter-head">')
        if sec["eyebrow"]:
            out.append(f'<p class="chapter-eyebrow">{esc(sec["eyebrow"])}</p>')
        out.append(f'<h1 class="chapter-title">{esc(sec["title"])}</h1>')
        out.append("</header>")

        # Stable extra anchors for Part II Ch 6 (the σ-Metric Regularity Theorem, PDF p. 350)
        if slug == "part-2-chapter-6":
            out.append('<span id="sigma-metric-regularity" aria-hidden="true"></span><span id="s-6-1" aria-hidden="true"></span>')

        list_tag = None
        headings = []

        def close_list():
            nonlocal list_tag
            if list_tag:
                out.append(f"</{list_tag}>")
                list_tag = None

        for b in sec["blocks"]:
            if b["kind"] == "tbl":
                close_list()
                out.append(self.render_table(b["el"]))
                continue

            if kind == "index":
                t = b["text"]
                if not t or t == "Index":
                    continue
                if re.fullmatch(r"[A-ZΛΣΩσ]", t):
                    hid = self.unique_id(f"index-{slugify(t) or 'sym'}")
                    out.append(f'<h2 class="index-letter" id="{hid}">{esc(t)}</h2>')
                else:
                    out.append(f'<p class="index-entry">{esc(t)}</p>')
                continue

            p_blks = para_blocks(b["el"], self.ctx)
            if not p_blks:
                continue

            for blk in p_blks:
                if blk[0] == "eq":
                    close_list()
                    out.append(blk[1])
                    continue

                h_html, plain, allb = blk[1], blk[2], blk[3]
                if not plain.strip() and "math-inline" not in h_html:
                    continue

                # Skip exact duplicate of section title if it slipped into first block
                if b["num"] is not None:
                    want = "ol" if b["num"] == "decimal" else "ul"
                    if list_tag != want:
                        close_list()
                        out.append(f'<{want} class="book-list">')
                        list_tag = want
                    out.append(f"<li>{h_html}</li>")
                    continue

                close_list()

                # Detect subheadings (h2 / h3)
                is_single_line = ("<br>" not in h_html)
                clean_plain = plain.replace("\n", " ").strip()
                is_h2 = False
                is_h3 = False

                if kind == "notation":
                    if is_single_line and len(clean_plain) < 95 and (allb or b["maxsz"] >= 24) and not clean_plain.startswith("This table"):
                        is_h2 = True
                elif is_single_line and len(clean_plain) < 135:
                    if b["maxsz"] >= 28 and allb and not b["center"]:
                        # Check if 3-level numbering like 1.1.1 -> h3, else h2
                        if re.match(r"^\d+\.\d+\.\d+\b", clean_plain):
                            is_h3 = True
                        else:
                            is_h2 = True
                    elif allb and not b["center"] and (RE_NUM_H2.match(clean_plain) or RE_CH_SUMMARY.match(clean_plain)):
                        if re.match(r"^\d+\.\d+\.\d+\b", clean_plain):
                            is_h3 = True
                        elif len(clean_plain) < 110 and not clean_plain.endswith("."):
                            is_h2 = True

                if is_h2:
                    hid = self.unique_id(f"{slug}-{slugify(clean_plain)[:48] or 'sec'}")
                    inner = re.sub(r"</?strong>", "", h_html)
                    out.append(f'<h2 id="{hid}">{inner}</h2>')
                    headings.append((hid, clean_plain))
                elif is_h3:
                    hid = self.unique_id(f"{slug}-{slugify(clean_plain)[:48] or 'sub'}")
                    inner = re.sub(r"</?strong>", "", h_html)
                    out.append(f'<h3 id="{hid}">{inner}</h3>')
                elif b["center"] or clean_plain == "Structure persists where exclusion is incomplete.":
                    out.append(f'<p class="centered">{h_html}</p>')
                else:
                    out.append(f"<p>{h_html}</p>")

        close_list()

        # Taxonomy links aside
        tax = ST_CONFIG["taxonomy"].get(slug, [])
        links = []
        for node in tax:
            path = os.path.join(SITE, "ontology", node, "index.html")
            if not os.path.isfile(path):
                continue
            m = re.search(r"<title>([^<]*)", open(path, encoding="utf-8").read())
            if not m:
                continue
            tt = html.unescape(m.group(1)).split(" • ")[0].strip()
            links.append((node, tt))
        if links:
            out.append('<aside class="taxonomy" aria-label="Explore in the Taxonomy"><p class="taxonomy-label">Explore in the Taxonomy</p><ul>')
            for node, tt in links:
                out.append(f'<li><a href="../../ontology/{node}/">{esc(tt)} <span aria-hidden="true">→</span></a></li>')
                self.stats["taxonomy_links"] += 1
            out.append("</ul></aside>")

        out.append('<nav class="pager" aria-label="Section navigation"></nav>')
        out.append("</section>")

        sec["headings"] = headings
        sec["footnotes"] = []
        return "\n".join(out)

    def build(self):
        front = self.front_matter()
        secs = []

        # 1. Notation Table
        nb = self._collect_doc_blocks(os.path.join(COMPANION_DIR, "notation_table.docx"))
        nb = [b for b in nb if not (b["kind"] == "p" and b["text"] == "Notation Table / Key of Symbol Usage")]
        secs.append(dict(
            slug="notation", part="", part_banner="", eyebrow="",
            title="Notation Table / Key of Symbol Usage", toc="Notation Table",
            blocks=nb, kind="notation",
        ))

        # 2. Body sections from book1_full.docx
        doc = load(BODY_DOCX)
        numfmts = numbering_formats(BODY_DOCX)
        body = doc.find(q("body"))
        children = list(body)
        total_children = len(children)

        seen_parts = set()
        for si, (start_idx, slug, part, eyebrow, title, toc_label, skip_next) in enumerate(BODY_SECTIONS):
            end_idx = BODY_SECTIONS[si + 1][0] if si + 1 < len(BODY_SECTIONS) else total_children

            # Determine content start (skip the heading paragraph itself, and optional subtitle line)
            content_start = start_idx + 1
            if skip_next:
                content_start = start_idx + 2
            elif slug in ("scale-ladder", "derivations"):
                # In scale-ladder (9260) and derivations (9413), the heading was a JPEG
                # and start_idx is ALREADY the first content paragraph (A.1 / 1. The τ-Limit)!
                content_start = start_idx
            elif slug == "part-4-chapter-6":
                # Paragraph 8517 has "Chapter 6 - ... <BR><BR> 6.1 QFT's Core Assumption..."
                # Keep it so 6.1 isn't lost, and we'll strip the "Chapter 6 - ..." block below!
                content_start = start_idx

            part_banner = ""
            if part and part not in seen_parts:
                seen_parts.add(part)
                part_banner = part

            blocks = []
            for idx in range(content_start, end_idx):
                if idx in SKIP_PART_INDICES:
                    continue
                el = children[idx]
                n = lname(el)
                if n == "p":
                    center, num, maxsz = para_meta(el, numfmts)
                    t = ptext(el).strip()
                    # Special case for part-4-chapter-6 paragraph 8517: remove the leading "Chapter 6 - ..." text before 6.1
                    if idx == 8517 and slug == "part-4-chapter-6":
                        # Clone paragraph and drop runs before "6.1"
                        el_copy = etree.fromstring(etree.tostring(el))
                        found_61 = False
                        for child in list(el_copy):
                            if not found_61:
                                ct = "".join(x.text or "" for x in child.iter(q("t")))
                                if "6.1" in ct:
                                    found_61 = True
                                else:
                                    el_copy.remove(child)
                        el = el_copy
                        t = ptext(el).strip()
                    blocks.append(dict(kind="p", el=el, idx=idx, center=center, num=num, maxsz=maxsz, text=t))
                elif n == "tbl":
                    blocks.append(dict(kind="tbl", el=el, idx=idx))

            secs.append(dict(
                slug=slug, part=part, part_banner=part_banner, eyebrow=eyebrow,
                title=title, toc=toc_label, blocks=blocks, kind="body",
            ))

        # 3. Index
        ib = self._collect_doc_blocks(os.path.join(COMPANION_DIR, "index.docx"))
        secs.append(dict(
            slug="index", part="Back Matter", part_banner="", eyebrow="",
            title="Index", toc="Index", blocks=ib, kind="index",
        ))

        self.sections = secs
        rendered = [self.render_section(s) for s in secs]
        return front, rendered


def build_st(book="storm-theory"):
    from build_reader import Ctx
    b = STBuilder(Ctx)
    front, secs = b.build()
    cfg = ST_CONFIG
    outdir = os.path.join(SITE, "read", book)
    os.makedirs(outdir, exist_ok=True)
    page = PAGE.format(
        title=esc(cfg["title"]),
        subtitle=esc(cfg["subtitle"]),
        author=esc(cfg["author"]),
        pages=cfg["pages"],
        pdf=cfg["pdf"],
        kicker=esc(cfg["kicker"]),
        toc=toc_html(b.sections),
        front=front,
        sections="\n".join(secs),
    )
    page = page.replace(
        "free, with interactive footnotes and links into the Taxonomy",
        "free, with typeset equations and links into the Taxonomy",
    )
    path = os.path.join(outdir, "index.html")
    with open(path, "w", encoding="utf-8") as f:
        f.write(page)
    return b, path

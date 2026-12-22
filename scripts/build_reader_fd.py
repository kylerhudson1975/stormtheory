"""Book 2, Storm Theory: sigma, Further Derivations -> reading room.

The volume has no single master .docx: it is assembled, in reading order, from the
latest source files (front matter, notation table, acknowledgements, Body.docx for
Chapters 1-13 + Epilogue, Appendices A-D, and the Index). Output uses the shared
engine in read/reader.css and read/reader.js.
"""
import html, os, re, zipfile
from lxml import etree

from build_reader import (W, M, q, lname, esc, ptext, slugify, math_span, SITE,
                          toc_html, PAGE)

SRC = "/workspace/further_derivations_src"

FD_SOURCES = [
    ("copyright", "Copyright and Titlepage.docx"),
    ("notation", "parts/notation table 0001.docx"),
    ("acknowledgements", "Acknowledgements.docx"),
    ("body", "Body.docx"),
    ("appendix-a", "parts/Appendix A - Key Equations.docx"),
    ("appendix-b", "parts/Appendix B - Full Variational Derivation of the σ-Dependent Einstein Field Equation.docx"),
    ("appendix-c", "parts/Appendix C - Well-Posedness of the Stochastic Einstein–Storm System.docx"),
    ("appendix-d", "parts/Appendix D - Derivation and Uniqueness of the Suppression Factor Phi.docx"),
    ("index", "parts/index 0001.docx"),
]

FD_CONFIG = {
    "title": "Storm Theory: σ, Further Derivations",
    "subtitle": "Coherence-Based Gravitation and Emergent Geometry",
    "author": "Kyle R. Hudson",
    "pdf": "../../Storm-Theory-Further-Derivations.pdf",
    "pages": 197,
    "cover": "../../further-derivations-cover.jpg",
    "kicker": "Book Two",
    "taxonomy": {
        "notation": ["glossary", "fw-7a-1"],
        "acknowledgements": ["kingdom-7"],
        "chapter-1": ["kingdom-7", "fw-7a-1", "phylum-7a"],
        "chapter-2": ["phylum-7a", "fw-7a-2", "fw-5a-1"],
        "chapter-3": ["fw-7b-1", "fw-2b-1", "phylum-2b"],
        "chapter-4": ["fw-7b-1", "phylum-7b", "glossary"],
        "chapter-5": ["fw-7b-2", "phylum-7b"],
        "chapter-6": ["fw-2b-1", "fw-7b-2", "phylum-2b"],
        "chapter-7": ["phylum-7b", "fw-7b-1", "fw-2b-2"],
        "chapter-8": ["phylum-7b", "fw-7b-1"],
        "chapter-9": ["fw-7b-2", "fw-2b-2"],
        "chapter-10": ["fw-7a-2", "fw-7b-2"],
        "chapter-11": ["fw-6b-1", "phylum-6b", "fw-7a-2"],
        "chapter-12": ["kingdom-7", "fw-7a-1", "fw-7a-2"],
        "chapter-13": ["fw-7b-2", "phylum-7b", "fw-7b-1"],
        "epilogue": ["kingdom-7", "domain-indeterminism", "phylum-7b"],
        "appendix-a": ["glossary", "fw-7b-1", "fw-7b-2"],
        "appendix-b": ["fw-7b-1", "fw-1a-2", "fw-5a-1"],
        "appendix-c": ["fw-5a-1", "fw-5a-2", "fw-7b-1"],
        "appendix-d": ["fw-7b-1", "fw-5a-2", "glossary"],
        "index": [],
    },
}

PARTS = {
    "I": "Part I — Foundations & The Einstein-to-Storm Reduction",
    "II": "Part II — Emergent Geometry and Coherence-Gradient Dynamics",
    "III": "Part III — Collapse, Black Holes, and Soft Cores",
    "IV": "Part IV — Cosmology and the Large-Scale Storm",
    "V": "Part V — Quantization, Non-Locality, and Open Frontiers",
}
PART_OF_CHAPTER = {1: "I", 4: "II", 7: "III", 9: "IV", 11: "V"}
CH11_TITLE = "The First Steps Toward Quantizing the Coherence Field"  # from the book's own TOC


def load(path):
    z = zipfile.ZipFile(path)
    return etree.fromstring(z.read("word/document.xml"))


def numbering_formats(path):
    """numId -> 'bullet' | 'decimal' (level 0)."""
    z = zipfile.ZipFile(path)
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


# ------------------------------------------------------------ inline pieces
def run_pieces(r, ctx):
    """Return list of pieces: ('html', s) or ('br', None)."""
    rp = r.find(q("rPr"))
    bold = ital = False
    va = None
    if rp is not None:
        b = rp.find(q("b"))
        bold = b is not None and b.get(q("val")) not in ("0", "false")
        if b is None:
            rs = rp.find(q("rStyle"))
            bold = rs is not None and rs.get(q("val")) == "Strong"
        i = rp.find(q("i"))
        ital = i is not None and i.get(q("val")) not in ("0", "false")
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
    """Split a paragraph into blocks.

    Returns list of ('p', html, plain, all_bold) or ('eq', html).
    Line breaks inside the paragraph separate blocks (Word uses them as
    paragraph/heading separators throughout Body.docx).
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
        if plain.strip() or re.sub(r"<[^>]+>", "", h).strip() or "math-inline" in h:
            blocks.append(("p", h, plain, allb))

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
                    elif cur and not cur[-1][0].endswith(" ") and not s.startswith(" "):
                        # a lone line break is a soft wrap inside a sentence
                        cur.append((" ", " ", None))
                if plain.strip():
                    br_run = 0
                    seen_content = True
                elif br_run and not plain.strip():
                    pass
                cur.append((s, plain, b))
        elif n == "hyperlink":
            for r in k.findall(q("r")):
                rp = r.find(q("rPr"))
                b = rp is not None and rp.find(q("b")) is not None
                for kind, s in run_pieces(r, ctx):
                    if kind == "br":
                        flush_p()
                    else:
                        cur.append((s, html.unescape(re.sub(r"<[^>]+>", "", s)), b))
        elif n == "oMath":
            if br_run >= 2 and seen_content:
                flush_p()
            elif br_run and seen_content and cur and not cur[-1][0].endswith(" "):
                cur.append((" ", " ", None))
            br_run = 0
            seen_content = True
            cur.append((math_span(k, False, ctx), "".join(t.text or "" for t in k.iter(M + "t")), None))
        elif n == "oMathPara":
            flush_p()
            inner = "".join(math_span(om, True, ctx) for om in k.findall(M + "oMath"))
            blocks.append(("eq", '<div class="equation">' + inner + "</div>", "", False))
    flush_p()
    # tidy: spaces around <br>-split edges
    out = []
    for blk in blocks:
        if blk[0] == "p":
            h = blk[1].strip()
            h = re.sub(r"\s+", " ", h)
            out.append(("p", h, blk[2].strip(), blk[3]))
        else:
            out.append(blk)
    return out


GLUE = re.compile(r"^(<strong>(?:(?!</strong>).){3,90}?</strong>)(?=[A-Z“\u0022(])(.*)$", re.S)


def split_glued(blocks):
    """A bold heading run immediately followed by body text, with no break between."""
    out = []
    for blk in blocks:
        if blk[0] == "p" and not blk[3]:
            m = GLUE.match(blk[1])
            if m and plain_of(m.group(2)):
                head = m.group(1)
                rest = m.group(2).strip()
                out.append(("p", head, plain_of(head), True))
                out.append(("p", rest, plain_of(rest), False))
                continue
        out.append(blk)
    return out


def plain_of(h):
    return html.unescape(re.sub(r"<[^>]+>", "", h)).strip()


# ------------------------------------------------------------ classification
RE_CHAP = re.compile(r"^Chapter\s+(\d+)\s*[–—-]\s*(.+)$")
RE_EPI = re.compile(r"^Epilogue\s*[–—-]\s*(.+)$")
RE_SEC = re.compile(r"^(\d+)\.(\d+)\s+\S")
RE_SUB = re.compile(r"^(\d+)\.(\d+)\.(\d+)\s+\S")
RE_APPSEC = re.compile(r"^(?:[A-D]\.)?\d+\.\s+\S")
RE_PART = re.compile(r"^Part\s+(I|II|III|IV|V)\b")


class FDBuilder:
    def __init__(self, ctx_cls):
        self.ctx = ctx_cls()
        self.sections = []
        self.stats = {}
        self.docs = {}
        self.nums = {}
        for key, rel in FD_SOURCES:
            path = os.path.join(SRC, rel)
            self.docs[key] = list(load(path).find(q("body")))
            self.nums[key] = numbering_formats(path)

    # ------------------------------------------------ front matter
    def front_matter(self):
        h = ['<section class="front" id="front-matter" aria-label="Front matter">']
        h.append('<div class="title-page">')
        h.append('<p class="book-subtitle">Storm Theory:</p>')
        h.append('<h1 class="book-title">σ, Further Derivations</h1>')
        h.append('<p class="book-subtitle">Coherence-Based Gravitation and Emergent Geometry</p>')
        h.append('<p class="book-author">by Kyle R. Hudson</p>')
        h.append("</div>")
        cp = self.docs["copyright"]
        h.append('<div class="copyright">')
        for i in range(0, 6):
            t = ptext(cp[i]).strip()
            if not t:
                continue
            if i == 2:
                t = t.replace(" Emergent Geometry First Edition", " Emergent Geometry")
                h.append('<p class="cp-title">' + esc(t) + "</p>")
                h.append('<p class="cp">First Edition</p>')
            elif i == 3:
                h.append('<p class="cp">Published by Kyle R. Hudson Publishing</p>')
                h.append('<p class="cp">Stow, Ohio</p>')
            elif i == 5:
                h.append('<p class="cp">For permissions or inquiries, contact: <a class="src" href="mailto:kylerhudson@gmail.com">kylerhudson@gmail.com</a></p>')
            else:
                h.append('<p class="cp">' + esc(t) + "</p>")
        h.append("</div>")
        h.append("</section>")
        return "".join(h)

    # ------------------------------------------------ block streams
    def blocks_of(self, key, skip_first_title=True):
        """Linear list of blocks for a source: dicts with kind."""
        out = []
        body = self.docs[key]
        nums = self.nums[key]
        for el in body:
            n = lname(el)
            if n == "tbl":
                out.append({"kind": "tbl", "el": el})
                continue
            if n != "p":
                continue
            numpr = el.find(q("pPr") + "/" + q("numPr"))
            lst = None
            if numpr is not None:
                nid = numpr.find(q("numId"))
                nid = nid.get(q("val")) if nid is not None else None
                lst = nums.get(nid, "bullet")
            centered = (el.find(q("pPr") + "/" + q("jc")) is not None and
                        el.find(q("pPr") + "/" + q("jc")).get(q("val")) == "center")
            ind = el.find(q("pPr") + "/" + q("ind"))
            left = ind.get(q("left")) if ind is not None else None
            raw_lead = "".join(x.text or "" for x in el.iter() if x.tag in (q("t"), M + "t"))
            for blk in split_glued(para_blocks(el, self.ctx)):
                if blk[0] == "eq":
                    out.append({"kind": "eq", "html": blk[1]})
                else:
                    out.append({"kind": "p", "html": blk[1], "text": blk[2], "bold": blk[3],
                                "list": lst, "center": centered, "left": left, "sub": raw_lead.startswith(" ")})
        return out

    # ------------------------------------------------ rendering helpers
    def table(self, el, force_header=False):
        rows = el.findall(q("tr"))
        grid = [int(g.get(q("w"))) for g in el.findall(q("tblGrid") + "/" + q("gridCol"))]
        total = sum(grid) or 1
        h = ['<div class="table-wrap" tabindex="0" role="region" aria-label="Table"><table>']
        if grid:
            h.append("<colgroup>" + "".join('<col style="width:%.2f%%">' % (100.0 * g / total) for g in grid) + "</colgroup>")
        for ri, tr in enumerate(rows):
            header = ri == 0 and (force_header or tr.find(q("trPr") + "/" + q("tblHeader")) is not None
                                  or self._row_bold(tr))
            tag = "th" if header else "td"
            h.append("<tr>")
            for tc in tr.findall(q("tc")):
                cell = []
                for p in tc.findall(q("p")):
                    for blk in para_blocks(p, self.ctx):
                        if blk[0] == "eq":
                            cell.append(blk[1])
                        elif blk[1].strip():
                            c = blk[1]
                            if header:
                                c = re.sub(r"</?strong>", "", c)
                            cell.append(c)
                h.append("<" + tag + (" scope=\"col\"" if header else "") + ">" + "<br>".join(cell) + "</" + tag + ">")
            h.append("</tr>")
        h.append("</table></div>")
        self.stats["tables"] = self.stats.get("tables", 0) + 1
        return "".join(h)

    @staticmethod
    def _row_bold(tr):
        runs = [r for r in tr.iter(q("r")) if "".join(t.text or "" for t in r.findall(q("t"))).strip()]
        return bool(runs) and all(r.find(q("rPr") + "/" + q("b")) is not None for r in runs)

    # ------------------------------------------------ main assembly
    def build(self):
        front = self.front_matter()
        secs = []  # dict(slug, title, eyebrow, part, toc, blocks, kind)

        # notation
        nb = self.blocks_of("notation")
        secs.append(dict(slug="notation", title="Notation Table / Key of Symbol Usage", eyebrow="", part="",
                         toc="Notation Table", blocks=[b for b in nb if not (b["kind"] == "p" and b["text"] == "Notation Table / Key of Symbol Usage")],
                         kind="notation"))
        # acknowledgements
        ab = self.blocks_of("acknowledgements")
        secs.append(dict(slug="acknowledgements", title="Acknowledgements", eyebrow="", part="",
                         toc="Acknowledgements", blocks=[b for b in ab if not (b["kind"] == "p" and b["text"] == "Acknowledgements")],
                         kind="ack"))

        # body: chapters
        bb = self.blocks_of("body")
        cur = None
        pending_part = None
        i = 0
        inserted_ch11 = False
        while i < len(bb):
            b = bb[i]
            if b["kind"] == "p":
                t = b["text"]
                if b["center"] and RE_PART.match(t):
                    roman = RE_PART.match(t).group(1)
                    pending_part = PARTS[roman]
                    # skip following centered title lines
                    i += 1
                    while i < len(bb) and bb[i]["kind"] == "p" and bb[i]["center"]:
                        i += 1
                    continue
                m = RE_CHAP.match(t)
                e = RE_EPI.match(t)
                if m and len(t) < 140:
                    n = int(m.group(1))
                    cur = dict(slug="chapter-%d" % n, title=m.group(2).strip(), eyebrow="Chapter %d" % n,
                               part=pending_part or "", toc="Chapter %d — %s" % (n, m.group(2).strip()),
                               blocks=[], kind="chapter", num=n)
                    pending_part = None
                    secs.append(cur)
                    i += 1
                    continue
                if e:
                    cur = dict(slug="epilogue", title=e.group(1).strip(), eyebrow="Epilogue", part="",
                               toc="Epilogue — " + e.group(1).strip(), blocks=[], kind="chapter")
                    secs.append(cur)
                    i += 1
                    continue
                if t == "11.1 Why Quantize Coherence?" and not inserted_ch11:
                    inserted_ch11 = True
                    cur = dict(slug="chapter-11", title=CH11_TITLE, eyebrow="Chapter 11",
                               part=pending_part or "", toc="Chapter 11 — " + CH11_TITLE,
                               blocks=[], kind="chapter", num=11)
                    pending_part = None
                    secs.append(cur)
            if cur is None:
                raise RuntimeError("content before chapter 1: %r" % b)
            cur["blocks"].append(b)
            i += 1

        # chapter 1 gets Part I (its divider page is not in Body.docx)
        for s in secs:
            if s["slug"] == "chapter-1":
                s["part"] = PARTS["I"]

        # appendices
        for letter in "ABCD":
            key = "appendix-" + letter.lower()
            bl = self.blocks_of(key)
            first = next(b for b in bl if b["kind"] == "p")
            title_html = first["html"]
            t = first["text"]
            m = re.match(r"^Appendix\s+([A-D])\s*[–—:-]\s*(.+)$", t)
            title = m.group(2).strip()
            sub = ""
            if letter == "B":
                mm = re.match(r"^(.*?)\s*(\(Including Itô/Stratonovich Handling\))$", title)
                if mm:
                    title, sub = mm.group(1).strip(), mm.group(2)
            rest = bl[bl.index(first) + 1:]
            secs.append(dict(slug=key, title=title, subtitle=sub, eyebrow="Appendix " + letter, part="",
                             toc="Appendix %s — %s" % (letter, title), blocks=rest, kind="appendix", letter=letter))

        # index
        ib = self.blocks_of("index")
        secs.append(dict(slug="index", title="Index", eyebrow="", part="", toc="Index",
                         blocks=[b for b in ib if not (b["kind"] == "p" and b["text"] == "Index")], kind="index"))

        self.sections = secs
        rendered = [self.render(s) for s in secs]
        return front, rendered

    def heading(self, sec, level, b):
        t = b["text"]
        base = sec["slug"] + "--" + slugify(t)
        hid = base
        k = 2
        while hid in self._ids:
            hid = base + "-" + str(k)
            k += 1
        self._ids.add(hid)
        if level == 2:
            sec["headings"].append((hid, t))
        return '<h%d id="%s">%s</h%d>' % (level, hid, b["html"], level)

    def render(self, sec):
        slug = sec["slug"]
        sec["headings"] = []
        self._ids = set()
        out = ['<section class="chapter" id="' + slug + '" data-slug="' + slug + '" aria-labelledby="' + slug + '-title">']
        if sec["part"] and sec["part"] != getattr(self, "_last_part", None):
            self._last_part = sec["part"]
            out.append('<p class="part-label">' + esc(sec["part"]) + "</p>")
        out.append('<header class="chapter-head">')
        if sec["eyebrow"]:
            out.append('<p class="chapter-eyebrow">' + esc(sec["eyebrow"]) + "</p>")
        out.append('<h1 class="chapter-title" id="' + slug + '-title">' + esc(sec["title"]) + "</h1>")
        if sec.get("subtitle"):
            out.append('<p class="chapter-subtitle"><em>' + esc(sec["subtitle"]) + "</em></p>")
        out.append("</header>")

        pending = None

        def close_list():
            nonlocal pending
            if pending:
                out.append("</" + pending + ">")
                pending = None

        blocks = sec["blocks"]
        kind = sec["kind"]
        for b in blocks:
            if b["kind"] == "tbl":
                close_list()
                out.append(self.table(b["el"], force_header=(kind == "notation")))
                continue
            if b["kind"] == "eq":
                close_list()
                out.append(b["html"])
                continue
            t = b["text"]
            if kind == "index":
                close_list()
                if b["bold"] and len(t) <= 2:
                    out.append('<h2 class="index-letter" id="index-' + esc(t.lower()) + '">' + esc(t) + "</h2>")
                elif b.get("sub"):
                    out.append('<p class="index-entry index-sub">' + b["html"].lstrip("  ") + "</p>")
                else:
                    out.append('<p class="index-entry">' + b["html"] + "</p>")
                continue
            if kind == "notation":
                close_list()
                out.append('<h2 id="' + slug + "--" + slugify(t) + '">' + re.sub(r"</?strong>", "", b["html"]) + "</h2>")
                sec["headings"].append((slug + "--" + slugify(t), t))
                continue
            # lists
            if b["list"]:
                lk = "ol" if b["list"] == "decimal" else "ul"
                if pending != lk:
                    close_list()
                    out.append("<" + lk + ">")
                    pending = lk
                out.append("<li>" + b["html"] + "</li>")
                continue
            close_list()
            # headings
            if kind == "chapter":
                if RE_SUB.match(t) and b["bold"]:
                    out.append(self.heading(sec, 3, b))
                    continue
                if RE_SEC.match(t) and len(t) < 110:
                    out.append(self.heading(sec, 2, b))
                    continue
                if RE_PART.match(t) and b["bold"] and ":" in t:
                    # in-chapter outline labels in Chapter 1 ("Part II: The Necessity ...")
                    out.append('<h3 class="outline-part">' + b["html"] + "</h3>")
                    continue
                if t.startswith("Part III: The Necessity"):
                    out.append('<h3 class="outline-part">' + b["html"] + "</h3>")
                    continue
                if b["bold"] and len(t) < 100 and not t.endswith((".", ":", ",")) or (b["bold"] and len(t) < 100 and t.endswith(":")):
                    out.append(self.heading(sec, 3, b))
                    continue
            if kind == "appendix":
                if b["bold"] and len(t) < 120:
                    letter = sec["letter"]
                    if re.match(r"^" + letter + r"\.\d+", t) or (letter == "A" and re.match(r"^\d+\.\s", t)):
                        out.append(self.heading(sec, 2, b))
                    else:
                        out.append(self.heading(sec, 3, b))
                    continue
            if kind == "ack" and t.startswith("Kyle R. Hudson") and "August 2026" in t:
                out.append('<p class="sig">Kyle R. Hudson<br>Stow, Ohio<br>August 2026</p>')
                continue
            if False:
                out.append('<p class="sig">' + b["html"] + "</p>")
                continue
            cls = ' class="centered"' if b["center"] else ""
            out.append("<p" + cls + ">" + b["html"] + "</p>")
        close_list()

        tax = FD_CONFIG["taxonomy"].get(slug, [])
        links = []
        for node in tax:
            path = os.path.join(SITE, "ontology", node, "index.html")
            if not os.path.isfile(path):
                continue
            tt = re.search(r"<title>([^<]*)", open(path, encoding="utf-8").read()).group(1)
            tt = html.unescape(tt).split(" • ")[0].strip()
            links.append((node, tt))
        if links:
            out.append('<aside class="taxonomy" aria-label="Explore in the Taxonomy"><p class="taxonomy-label">Explore in the Taxonomy</p><ul>')
            for node, tt in links:
                out.append('<li><a href="../../ontology/' + node + '/">' + esc(tt) + ' <span aria-hidden="true">→</span></a></li>')
                self.stats["taxonomy_links"] = self.stats.get("taxonomy_links", 0) + 1
            out.append("</ul></aside>")
        out.append('<nav class="pager" aria-label="Section navigation"></nav>')
        out.append("</section>")
        sec["footnotes"] = []
        return "\n".join(out)


def build_fd(book="further-derivations"):
    from build_reader import Ctx
    b = FDBuilder(Ctx)
    front, secs = b.build()
    cfg = FD_CONFIG
    outdir = os.path.join(SITE, "read", book)
    os.makedirs(outdir, exist_ok=True)
    page = PAGE.format(title=esc(cfg["title"]), subtitle=esc(cfg["subtitle"]), author=esc(cfg["author"]),
                       pages=cfg["pages"], pdf=cfg["pdf"], kicker=esc(cfg["kicker"]),
                       toc=toc_html(b.sections), front=front, sections="\n".join(secs))
    # Book 2 has no footnotes; the description should not promise them.
    page = page.replace("free, with interactive footnotes and links into the Taxonomy",
                        "free, with typeset equations and links into the Taxonomy")
    path = os.path.join(outdir, "index.html")
    open(path, "w", encoding="utf-8").write(page)
    return b, path

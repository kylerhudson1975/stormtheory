#!/usr/bin/env python3
"""Build a static in-browser reading room from a Storm Theory Word master.

Usage:
  python3 scripts/build_reader.py --docx <MASTER.docx> --book deterministic-cage

Outputs read/<book>/index.html. The shared engine lives in read/reader.css and
read/reader.js, so every volume reuses the same reader.
"""
import argparse, hashlib, html, json, os, re, sys, zipfile
from lxml import etree

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from omml_to_latex import omml_to_latex  # noqa: E402

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
M = "{http://schemas.openxmlformats.org/officeDocument/2006/math}"

def q(t):
    return W + t

def lname(e):
    return etree.QName(e).localname

def esc(s):
    return html.escape(s, quote=True)

def ptext(p):
    return "".join(x.text or "" for x in p.iter() if x.tag in (q("t"), M + "t"))

def pstyle(p):
    s = p.find(q("pPr") + "/" + q("pStyle"))
    return s.get(q("val")) if s is not None else ""

def ppr_flag(p, path):
    return p.find(q("pPr") + "/" + path) is not None

def pjc(p):
    j = p.find(q("pPr") + "/" + q("jc"))
    return j.get(q("val")) if j is not None else ""

def ind_attr(p, a):
    i = p.find(q("pPr") + "/" + q("ind"))
    return i.get(q(a)) if i is not None and i.get(q(a)) is not None else None

def is_quote(p):
    return p.find(q("pPr") + "/" + q("pBdr") + "/" + q("left")) is not None

def max_sz(p):
    vals = [int(s.get(q("val"))) for s in p.findall(".//" + q("rPr") + "/" + q("sz"))]
    return max(vals) if vals else None

def all_bold(p):
    runs = [r for r in p.iter(q("r")) if "".join(t.text or "" for t in r.findall(q("t"))).strip()]
    if not runs:
        return False
    return all(r.find(q("rPr") + "/" + q("b")) is not None for r in runs)

# ---------------------------------------------------------------- books
BOOKS = {
    "deterministic-cage": {
        "title": "The Deterministic Cage",
        "subtitle": "Einstein’s Ontological Censorship",
        "author": "Kyle R. Hudson",
        "pdf": "../../The-Deterministic-Cage.pdf",
        "pages": 168,
        "cover": "../../deterministic-cage-cover.jpg",
        "kicker": "Book Three",
        # slug -> (toc label, part label shown above in TOC or None)
        "taxonomy": {
            "acknowledgements": [],
            "preface": ["phylum-7a", "kingdom-7"],
            "prologue": ["domain-determinism", "phylum-2b", "kingdom-2"],
            "chapter-1": ["fw-1a-3", "domain-determinism", "kingdom-1"],
            "chapter-2": ["phylum-2b", "fw-2b-1", "domain-determinism"],
            "chapter-3": ["fw-2b-1", "phylum-2b"],
            "chapter-4": ["fw-2b-1", "fw-1a-2", "phylum-2b"],
            "chapter-5": ["fw-2b-2", "kingdom-2"],
            "chapter-6": ["fw-2b-1", "kingdom-2", "domain-determinism"],
            "chapter-7": ["fw-4a-1", "kingdom-3", "kingdom-4", "phylum-3a"],
            "chapter-8": ["kingdom-7", "fw-7a-1", "fw-7a-2", "fw-7b-1", "fw-7b-2", "phylum-7b"],
            "epilogue": ["kingdom-7", "domain-indeterminism", "kingdom-2"],
            "appendix-a": ["phylum-2b", "fw-2b-1"],
            "appendix-b": ["fw-2b-1", "fw-7a-1", "fw-7a-2", "fw-7b-1"],
            "appendix-c": ["phylum-7a", "fw-7a-2", "phylum-7b", "glossary"],
            "appendix-d": ["glossary", "kingdom-7"],
            "bibliography": [],
            "index": [],
        },
    }
}

SECTION_KEYS = [
    ("Acknowledgements", "acknowledgements", "Acknowledgements"),
    ("Inside the Chateau", "preface", "Preface — Inside the Chateau"),
    ("The Verdict Before the Trial", "prologue", "Prologue — The Verdict Before the Trial"),
]

EINSTEIN_PORTAL = "https://einsteinpapers.press.princeton.edu/"

# ---------------------------------------------------------------- inline
class Ctx:
    def __init__(self):
        self.math_inline = 0
        self.math_display = 0
        self.fn_refs = 0
        self.links = 0
        self.portal_links = 0
        self.arxiv_links = 0
        self.link_mode = None  # 'fn' | 'bib' | None

def math_span(om, display, ctx):
    tex = omml_to_latex(om)
    if display:
        ctx.math_display += 1
        return '<span class="math-display" data-display="1">' + esc(tex) + "</span>"
    ctx.math_inline += 1
    return '<span class="math-inline">' + esc(tex) + "</span>"

def run_html(r, ctx):
    rp = r.find(q("rPr"))
    bold = ital = False
    if rp is not None:
        b = rp.find(q("b"))
        bold = b is not None and b.get(q("val")) not in ("0", "false")
        i = rp.find(q("i"))
        ital = i is not None and i.get(q("val")) not in ("0", "false")
    parts = []
    for k in r:
        n = lname(k)
        if n == "t":
            parts.append(esc(k.text or ""))
        elif n == "footnoteReference":
            fid = k.get(q("id"))
            ctx.fn_refs += 1
            parts.append(
                '<sup class="fn"><a href="#fn-' + fid + '" class="fn-ref" id="fnref-' + fid +
                '" data-fn="' + fid + '" role="button" aria-describedby="fn-' + fid + '">' + fid + "</a></sup>")
        elif n == "br":
            if k.get(q("type")) != "page":
                parts.append("<br>")
        elif n == "tab":
            parts.append(" ")
        elif n == "noBreakHyphen":
            parts.append("‑")
    s = "".join(parts)
    if not s:
        return ""
    # drop trailing <br> later at paragraph level
    if ital:
        s = "<em>" + s + "</em>"
    if bold:
        s = "<strong>" + s + "</strong>"
    return s

def linkify(s, ctx):
    if ctx.link_mode not in ("fn", "bib"):
        return s
    def arx(m):
        ctx.links += 1
        ctx.arxiv_links += 1
        return '<a class="src" href="https://arxiv.org/abs/' + m.group(1) + '" target="_blank" rel="noopener">arXiv:' + m.group(1) + "</a>"
    s = re.sub(r"arXiv:([0-9]{4}\.[0-9]{4,5}|[a-z\-]+/[0-9]{7})", arx, s)
    def portal(m):
        ctx.links += 1
        ctx.portal_links += 1
        return '<a class="src" href="' + EINSTEIN_PORTAL + '" target="_blank" rel="noopener" title="The Collected Papers of Albert Einstein — Princeton digital edition">' + m.group(0) + "</a>"
    s = re.sub(r"The Collected Papers of Albert Einstein|\bCPAE\b", portal, s)
    s = re.sub(r"kylerhudson@gmail\.com", lambda m: '<a class="src" href="mailto:kylerhudson@gmail.com">kylerhudson@gmail.com</a>', s)
    return s

def inline(p, ctx, display_math=False):
    out = []
    for k in p:
        n = lname(k)
        if n == "r":
            out.append(run_html(k, ctx))
        elif n == "oMath":
            out.append(math_span(k, display_math, ctx))
        elif n == "oMathPara":
            for om in k.findall(M + "oMath"):
                out.append(math_span(om, True, ctx))
        elif n == "hyperlink":
            for r in k.findall(q("r")):
                out.append(run_html(r, ctx))
    s = "".join(out)
    s = re.sub(r"(<br>\s*)+$", "", s)
    s = linkify(s, ctx)
    return s

# ---------------------------------------------------------------- blocks
def table_html(tbl, ctx):
    rows = tbl.findall(q("tr"))
    grid = [int(g.get(q("w"))) for g in tbl.findall(q("tblGrid") + "/" + q("gridCol"))]
    total = sum(grid) or 1
    h = ['<div class="table-wrap" tabindex="0" role="region" aria-label="Table"><table>']
    if grid:
        h.append("<colgroup>" + "".join('<col style="width:%.2f%%">' % (100.0 * g / total) for g in grid) + "</colgroup>")
    for ri, tr in enumerate(rows):
        header = ri == 0 and tr.find(q("trPr") + "/" + q("tblHeader")) is not None
        tag = "th" if header else "td"
        h.append("<tr>")
        for tc in tr.findall(q("tc")):
            cell = []
            for p in tc.findall(q("p")):
                c = inline(p, ctx)
                if c.strip():
                    cell.append(c)
            h.append("<" + tag + (" scope=\"col\"" if header else "") + ">" + "<br>".join(cell) + "</" + tag + ">")
        h.append("</tr>")
    h.append("</table></div>")
    return "".join(h)

def slugify(s):
    s = s.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s[:60]

class Builder:
    def __init__(self, docx, book):
        self.book = book
        self.cfg = BOOKS[book]
        self.docx = docx
        z = zipfile.ZipFile(docx)
        self.doc = etree.fromstring(z.read("word/document.xml"))
        self.fnotes = etree.fromstring(z.read("word/footnotes.xml"))
        self.body = list(self.doc.find(q("body")))
        self.ctx = Ctx()
        self.footnotes = {}
        for f in self.fnotes.iter(q("footnote")):
            if f.get(q("type")):
                continue
            self.footnotes[f.get(q("id"))] = f
        self.sections = []  # dicts
        self.stats = {}

    # ----- footnotes
    def footnote_html(self, fid):
        f = self.footnotes[fid]
        prev = self.ctx.link_mode
        self.ctx.link_mode = "fn"
        parts = [inline(p, self.ctx) for p in f.findall(q("p"))]
        self.ctx.link_mode = prev
        return " ".join(p.strip() for p in parts if p.strip())

    # ----- front matter
    def front_matter(self, start, end):
        h = ['<section class="front" id="front-matter" aria-label="Front matter">']
        h.append('<div class="also-by"><p class="also-by-label"><em>Also by Kyle R. Hudson</em></p>')
        for i in range(5, 9):
            p = self.body[i]
            cls = "also-by-sub" if i in (6, 8) else "also-by-title"
            h.append('<p class="' + cls + '">' + inline(p, self.ctx) + "</p>")
        h.append("</div>")
        h.append('<div class="title-page">')
        h.append('<h1 class="book-title">' + esc(ptext(self.body[23])) + "</h1>")
        h.append('<p class="book-subtitle">' + esc(ptext(self.body[24])) + "</p>")
        h.append('<p class="book-author">' + esc(ptext(self.body[25])) + "</p>")
        h.append("</div>")
        h.append('<div class="copyright">')
        for i in range(10, 18):
            t = ptext(self.body[i]).strip()
            if not t:
                continue
            cls = "cp-title" if i == 12 else "cp"
            h.append('<p class="' + cls + '">' + linkify(esc(t), type("c", (), {"link_mode": None})) + "</p>")
        h.append("</div>")
        h.append("</section>")
        return "".join(h)

    def build(self):
        body = self.body
        # locate first Heading1
        first = next(i for i, p in enumerate(body) if lname(p) == "p" and pstyle(p) == "Heading1")
        front = self.front_matter(0, first)
        # split into sections at Heading1
        starts = [i for i, p in enumerate(body) if lname(p) == "p" and pstyle(p) == "Heading1"]
        chap_no = 0
        app_letters = iter("ABCDEFGH")
        for si, st in enumerate(starts):
            en = starts[si + 1] if si + 1 < len(starts) else len(body)
            title = ptext(body[st]).strip()
            eyebrow = ""
            part = ""
            # look back for eyebrow / part lines / chapter label
            j = st - 1
            back = []
            while j > 0 and lname(body[j]) == "p" and not ptext(body[j]).strip() and j > st - 3:
                j -= 1
            k = st - 1
            while k > first - 1 and len(back) < 3:
                if lname(body[k]) != "p":
                    break
                t = ptext(body[k]).strip()
                if t:
                    back.append(t)
                k -= 1
                if len(back) and (back[-1].startswith("PART") or back[-1] in ("PREFACE", "PROLOGUE", "EPILOGUE") or back[-1].startswith("CHAPTER") or back[-1].startswith("APPENDIX")):
                    if back[-1].startswith("PART") or not back[-1].startswith("CHAPTER"):
                        if not back[-1].startswith("CHAPTER"):
                            break
            for t in back:
                if t.startswith("PART "):
                    part = t
                elif t.startswith("CHAPTER") or t.startswith("APPENDIX") or t in ("PREFACE", "PROLOGUE", "EPILOGUE"):
                    eyebrow = t
            slug = None
            for t, s, _ in SECTION_KEYS:
                if t == title:
                    slug = s
            if slug is None:
                if eyebrow.startswith("CHAPTER"):
                    chap_no += 1
                    slug = "chapter-%d" % chap_no
                elif eyebrow == "EPILOGUE":
                    slug = "epilogue"
                elif eyebrow.startswith("APPENDIX"):
                    slug = "appendix-" + eyebrow.split()[-1].lower()
                elif title == "Bibliography":
                    slug = "bibliography"
                elif title == "Index":
                    slug = "index"
                else:
                    slug = slugify(title)
            toc = None
            for t, s, lab in SECTION_KEYS:
                if s == slug:
                    toc = lab
            if toc is None:
                if slug.startswith("chapter-"):
                    toc = "Chapter %s — %s" % (slug.split("-")[1], title)
                elif slug == "epilogue":
                    toc = "Epilogue — " + title
                elif slug.startswith("appendix-"):
                    toc = "Appendix %s — %s" % (slug.split("-")[1].upper(), title)
                else:
                    toc = title
            # section content begins: include part line if part starts here
            self.sections.append(dict(slug=slug, title=title, eyebrow=eyebrow, part=part, toc=toc,
                                      start=st, end=en, headings=[]))
        html_sections = []
        for sec in self.sections:
            html_sections.append(self.render_section(sec))
        return front, html_sections

    def render_section(self, sec):
        body = self.body
        slug = sec["slug"]
        ctx = self.ctx
        out = ['<section class="chapter" id="' + slug + '" data-slug="' + slug + '" aria-labelledby="' + slug + '-title">']
        if sec["part"] and sec["part"] != getattr(self, "_last_part", None):
            self._last_part = sec["part"]
        else:
            sec["part"] = ""
        if sec["part"]:
            out.append('<p class="part-label">' + esc(sec["part"]) + "</p>")
        out.append('<header class="chapter-head">')
        if sec["eyebrow"]:
            out.append('<p class="chapter-eyebrow">' + esc(sec["eyebrow"]) + "</p>")
        out.append('<h1 class="chapter-title" id="' + slug + '-title">' + esc(sec["title"]) + "</h1>")
        out.append("</header>")
        if slug == "bibliography":
            ctx.link_mode = "bib"
        i = sec["start"] + 1
        end = sec["end"]
        # trim trailing empties
        fn_ids = []
        pending_list = None  # ('ul'|'ol', level)

        def close_list():
            nonlocal pending_list
            if pending_list:
                out.append("</" + pending_list[0] + ">")
                pending_list = None

        h2n = 0
        while i < end:
            el = body[i]
            n = lname(el)
            if n == "sectPr":
                i += 1
                continue
            if n == "tbl":
                close_list()
                out.append(table_html(el, ctx))
                i += 1
                continue
            p = el
            t = ptext(p).strip()
            # skip eyebrow/part lines that belong to the NEXT section
            if not t and p.find(M + "oMathPara") is None and p.find(M + "oMath") is None:
                i += 1
                continue
            if (t.startswith("PART ") and "•" in t) or t in ("PREFACE", "PROLOGUE", "EPILOGUE") or re.fullmatch(r"CHAPTER \d+", t) or re.fullmatch(r"APPENDIX [A-Z]", t):
                i += 1
                continue
            for fr in p.iter(q("footnoteReference")):
                fn_ids.append(fr.get(q("id")))
            st = pstyle(p)
            # display math
            if p.find(M + "oMathPara") is not None:
                close_list()
                inner = "".join(math_span(om, True, ctx) for omp in p.findall(M + "oMathPara") for om in omp.findall(M + "oMath"))
                out.append('<div class="equation">' + inner + "</div>")
                i += 1
                continue
            if st == "Heading2":
                close_list()
                h2n += 1
                hid = slug + "--" + slugify(t)
                sec["headings"].append((hid, t))
                out.append('<h2 id="' + hid + '">' + inline(p, ctx) + "</h2>")
                i += 1
                continue
            if is_quote(p):
                close_list()
                paras = []
                while i < end and lname(body[i]) == "p" and is_quote(body[i]):
                    for fr in body[i].iter(q("footnoteReference")):
                        if fr.get(q("id")) not in fn_ids:
                            fn_ids.append(fr.get(q("id")))
                    paras.append("<p>" + inline(body[i], ctx) + "</p>")
                    i += 1
                out.append("<blockquote>" + "".join(paras) + "</blockquote>")
                continue
            # sub-headings (Appendix B/C bold 12.5pt lines)
            if all_bold(p) and max_sz(p) == 25 and not t.startswith("•"):
                close_list()
                hid = slug + "--" + slugify(t)
                sec["headings"].append((hid, t))
                out.append('<h3 id="' + hid + '">' + inline(p, ctx) + "</h3>")
                i += 1
                continue
            # lists
            m_b = re.match(r"^•\s+(.*)$", t, re.S)
            m_n = re.match(r"^(\d+)\.\s+(.*)$", t, re.S)
            if m_b or (m_n and slug == "appendix-c"):
                left = int(ind_attr(p, "left") or 0)
                kind = "ul" if m_b else "ol"
                level = 2 if left >= 560 else 1
                if pending_list != (kind, level):
                    close_list()
                    cls = " class=\"sub\"" if level == 2 else ""
                    start = (' start="%s"' % m_n.group(1)) if m_n else ""
                    out.append("<" + kind + cls + start + ">")
                    pending_list = (kind, level)
                content = inline(p, ctx)
                content = re.sub(r"^(\s*(?:<(?:strong|em)>)*)\s*(?:•|\d+\.)\s+", r"\1", content)
                out.append("<li>" + content + "</li>")
                i += 1
                continue
            close_list()
            # bibliography
            if slug == "bibliography":
                left = ind_attr(p, "left")
                hang = ind_attr(p, "hanging")
                if left and hang:
                    cls = "bib bib-sub" if int(left) > 400 else "bib"
                    out.append('<p class="' + cls + '">' + inline(p, ctx) + "</p>")
                else:
                    out.append('<p class="lead">' + inline(p, ctx) + "</p>")
                i += 1
                continue
            # index
            if slug == "index":
                if all_bold(p) and len(t) <= 2:
                    out.append('<h2 class="index-letter" id="index-' + esc(t.lower()) + '">' + esc(t) + "</h2>")
                elif ind_attr(p, "left") == "400":
                    out.append('<p class="index-entry index-sub">' + inline(p, ctx) + "</p>")
                elif ind_attr(p, "left"):
                    out.append('<p class="index-entry">' + inline(p, ctx) + "</p>")
                else:
                    out.append('<p class="index-note">' + inline(p, ctx) + "</p>")
                i += 1
                continue
            # glossary D.3 entries
            if slug == "appendix-d" and ind_attr(p, "hanging"):
                out.append('<p class="gloss">' + inline(p, ctx) + "</p>")
                i += 1
                continue
            # signature lines
            if pjc(p) == "right":
                out.append('<p class="sig">' + inline(p, ctx) + "</p>")
                i += 1
                continue
            cls = []
            if ind_attr(p, "firstLine"):
                cls.append("indent")
            if pjc(p) == "center":
                cls.append("centered")
            out.append("<p" + (' class="' + " ".join(cls) + '"' if cls else "") + ">" + inline(p, ctx) + "</p>")
            i += 1
        close_list()
        ctx.link_mode = None
        # closing line of the book
        # notes
        if fn_ids:
            out.append('<details class="notes" id="' + slug + '-notes"><summary>Notes <span class="notes-count">' +
                       str(len(fn_ids)) + '</span></summary><ol class="notes-list">')
            for fid in fn_ids:
                out.append('<li id="fn-' + fid + '" value="' + fid + '"><span class="note-body">' + self.footnote_html(fid) +
                           '</span> <a class="note-back" href="#fnref-' + fid + '" aria-label="Back to reference ' + fid + '">↩</a></li>')
            out.append("</ol></details>")
        # taxonomy
        tax = self.cfg["taxonomy"].get(slug, [])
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
        # prev/next
        out.append('<nav class="pager" aria-label="Section navigation"></nav>')
        out.append("</section>")
        sec["footnotes"] = fn_ids
        return "".join(out)

def toc_html(sections):
    h = []
    last_part = None
    for s in sections:
        if s["part"] and s["part"] != last_part:
            h.append('<li class="toc-part">' + esc(s["part"]) + "</li>")
            last_part = s["part"]
        h.append('<li><a href="#' + s["slug"] + '" data-target="' + s["slug"] + '">' + esc(s["toc"]) + "</a>")
        if s["headings"] and (s["slug"].startswith("chapter-") or s["slug"] in ("preface", "epilogue") or s["slug"].startswith("appendix-")):
            h.append('<ol class="toc-sub">')
            for hid, t in s["headings"]:
                h.append('<li><a href="#' + hid + '" data-target="' + s["slug"] + '">' + esc(t) + "</a></li>")
            h.append("</ol>")
        h.append("</li>")
    return "".join(h)

PAGE = """<!DOCTYPE html>
<html lang="en" data-theme="paper" data-size="1">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}: {subtitle} • Reading Room • Storm Theory</title>
<meta name="description" content="Read {title}: {subtitle} by {author} online in the Storm Theory reading room. {pages} pages, free, with interactive footnotes and links into the Taxonomy of Ontology &amp; Physics.">
<meta name="author" content="{author}">
<link rel="icon" type="image/png" href="../../favicon.png">
<link rel="stylesheet" href="../../vendor/katex/katex.min.css">
<link rel="stylesheet" href="../reader.css">
<script>
(function(){{try{{var t=localStorage.getItem('st-reader-theme');if(t)document.documentElement.setAttribute('data-theme',t);
var s=localStorage.getItem('st-reader-size');if(s)document.documentElement.setAttribute('data-size',s);}}catch(e){{}}}})();
</script>
<script defer src="../../vendor/katex/katex.min.js"></script>
<script defer src="../reader.js"></script>
</head>
<body class="reader">
<a class="skip-link" href="#book">Skip to text</a>
<div class="progress" aria-hidden="true"><div class="progress-bar" id="progress-bar"></div></div>
<header class="topbar">
  <div class="topbar-left">
    <button class="icon-btn toc-toggle" id="toc-toggle" aria-controls="toc" aria-expanded="true" title="Table of contents"><span class="bars" aria-hidden="true"></span><span class="toc-toggle-label">Contents</span></button>
    <a class="back-link" href="../../">← stormtheory.io</a>
  </div>
  <div class="topbar-title" aria-hidden="true"><span class="tt-book">{title}</span><span class="tt-sep">·</span><span class="tt-sec" id="topbar-section"></span></div>
  <div class="topbar-right">
    <div class="size-ctl" role="group" aria-label="Text size">
      <button class="icon-btn" data-size-step="-1" aria-label="Smaller text">A−</button>
      <button class="icon-btn" data-size-step="0" aria-label="Default text size">A</button>
      <button class="icon-btn" data-size-step="1" aria-label="Larger text">A+</button>
    </div>
    <div class="theme-ctl" role="group" aria-label="Reading theme">
      <button class="theme-btn" data-theme-set="obsidian" title="Obsidian" aria-label="Obsidian theme"><span class="swatch sw-obsidian"></span></button>
      <button class="theme-btn" data-theme-set="paper" title="Warm Paper" aria-label="Warm Paper theme"><span class="swatch sw-paper"></span></button>
      <button class="theme-btn" data-theme-set="sepia" title="Sepia" aria-label="Sepia theme"><span class="swatch sw-sepia"></span></button>
    </div>
  </div>
</header>
<div class="layout">
  <nav class="toc" id="toc" aria-label="Table of contents">
    <div class="toc-inner">
      <p class="toc-kicker">{kicker}</p>
      <p class="toc-book">{title}</p>
      <p class="toc-sub">{subtitle}</p>
      <ol class="toc-list">{toc}</ol>
    </div>
    <div class="toc-bottom">
      <div class="toc-foot">
        <a class="toc-download" href="{pdf}" download>↓ Download PDF ({pages} pp.)</a>
        <a class="toc-back" href="../../">← stormtheory.io</a>
      </div>
    </div>
  </nav>
  <div class="toc-scrim" id="toc-scrim" hidden></div>
  <main class="book" id="book">
{front}
{sections}
    <footer class="book-end">
      <p class="end-quote"><em>Structure persists where exclusion is incomplete.</em></p>
      <p class="end-meta">{title}: {subtitle} · {author} · stormtheory.io</p>
    </footer>
  </main>
</div>
<div class="fn-pop" id="fn-pop" role="dialog" aria-label="Footnote" hidden>
  <div class="fn-pop-head"><span class="fn-pop-num" id="fn-pop-num"></span><button class="fn-pop-close" id="fn-pop-close" aria-label="Close footnote">×</button></div>
  <div class="fn-pop-body" id="fn-pop-body"></div>
  <a class="fn-pop-all" id="fn-pop-all" href="#">All notes in this section ↓</a>
</div>
</body>
</html>
"""

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--docx", help="master .docx (not needed for --book further-derivations)")
    ap.add_argument("--book", default="deterministic-cage")
    a = ap.parse_args()
    if a.book == "storm-theory":
        from build_reader_st import build_st, BODY_DOCX, COMPANION_DIR
        b, path = build_st(a.book)
        ctx = b.ctx
        stats = {
            "sources": [BODY_DOCX, COMPANION_DIR],
            "sections": len(b.sections),
            "section_slugs": [s["slug"] for s in b.sections],
            "subsections_in_toc": sum(len(s["headings"]) for s in b.sections),
            "math_total": ctx.math_inline + ctx.math_display,
            "math_inline": ctx.math_inline,
            "math_display": ctx.math_display,
            "tables": b.stats.get("tables", 0),
            "footnote_refs": ctx.fn_refs,
            "taxonomy_links": b.stats.get("taxonomy_links", 0),
            "output": path,
        }
        print(json.dumps(stats, indent=1, ensure_ascii=False))
        return
    if a.book == "further-derivations":
        from build_reader_fd import build_fd, FD_SOURCES, SRC
        b, path = build_fd(a.book)
        ctx = b.ctx
        stats = {
            "sources": [os.path.join(SRC, rel) for _, rel in FD_SOURCES],
            "sections": len(b.sections),
            "section_slugs": [s["slug"] for s in b.sections],
            "subsections_in_toc": sum(len(s["headings"]) for s in b.sections),
            "math_total": ctx.math_inline + ctx.math_display,
            "math_inline": ctx.math_inline,
            "math_display": ctx.math_display,
            "tables": b.stats.get("tables", 0),
            "footnote_refs": ctx.fn_refs,
            "taxonomy_links": b.stats.get("taxonomy_links", 0),
            "output": path,
        }
        print(json.dumps(stats, indent=1, ensure_ascii=False))
        return
    cfg = BOOKS[a.book]
    b = Builder(a.docx, a.book)
    front, secs = b.build()
    outdir = os.path.join(SITE, "read", a.book)
    os.makedirs(outdir, exist_ok=True)
    page = PAGE.format(title=esc(cfg["title"]), subtitle=esc(cfg["subtitle"]), author=esc(cfg["author"]),
                       pages=cfg["pages"], pdf=cfg["pdf"], kicker=esc(cfg["kicker"]),
                       toc=toc_html(b.sections), front=front, sections="\n".join(secs))
    path = os.path.join(outdir, "index.html")
    open(path, "w", encoding="utf-8").write(page)
    ctx = b.ctx
    fn_total = sum(len(s.get("footnotes", [])) for s in b.sections)
    stats = {
        "md5": hashlib.md5(open(a.docx, "rb").read()).hexdigest(),
        "sections": len(b.sections),
        "section_slugs": [s["slug"] for s in b.sections],
        "math_total": ctx.math_inline + ctx.math_display,
        "math_inline": ctx.math_inline,
        "math_display": ctx.math_display,
        "footnote_refs": ctx.fn_refs,
        "footnotes_in_notes": fn_total,
        "footnotes_defined": len(b.footnotes),
        "source_links": ctx.links,
        "arxiv_links": ctx.arxiv_links,
        "portal_links": ctx.portal_links,
        "taxonomy_links": b.stats.get("taxonomy_links", 0),
        "output": path,
    }
    print(json.dumps(stats, indent=1, ensure_ascii=False))

if __name__ == "__main__":
    main()

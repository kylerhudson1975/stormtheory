#!/usr/bin/env node
/**
 * Generate static node pages and the symbol glossary from ontology.js.
 * Source of truth for node text remains TAXONOMY_DATA in ontology.js
 * (titles, premises, equations, and figures are copied verbatim).
 *
 * Usage (from the repo root):
 *   node scripts/build-ontology-pages.js
 *
 * Optional later: ontology-extras.json at the repo root, keyed by node id:
 *   { "kingdom-7": { "quotes": [], "footnotes": [], "sources": [] } }
 * Empty groups are omitted from the page.
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "ontology");
const { GLOSSARY } = require("./glossary-data.js");
const katex = require(path.join(ROOT, "vendor/katex/katex.min.js"));

const COUNTERFEIT_KINGDOM_IDS = ["kingdom-4", "kingdom-5", "kingdom-6"];

function loadTaxonomy() {
  const src = fs.readFileSync(path.join(ROOT, "ontology.js"), "utf8");
  const start = src.indexOf("const TAXONOMY_DATA = ");
  const end = src.indexOf("\nconst EQUATION_TEX");
  const texStart = src.indexOf("const EQUATION_TEX = ");
  const texEnd = src.indexOf("\nconst COUNTERFEIT_KINGDOM_IDS");
  if (start < 0 || end < 0 || texStart < 0 || texEnd < 0) {
    throw new Error("Could not find TAXONOMY_DATA / EQUATION_TEX in ontology.js");
  }
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(src.slice(start, end) + "\nthis.TAXONOMY_DATA = TAXONOMY_DATA;", ctx);
  vm.runInContext(src.slice(texStart, texEnd) + "\nthis.EQUATION_TEX = EQUATION_TEX;", ctx);
  return ctx;
}

function walk(node, parent, kingdom, lineage, siblings) {
  let k = kingdom;
  if (String(node.rank || "").toUpperCase().startsWith("KINGDOM")) k = node;
  const children = Array.isArray(node.children) ? node.children : [];
  const rec = {
    id: node.id,
    rank: node.rank,
    title: node.title,
    equation: node.equation,
    figures: node.figures,
    premise: node.premise,
    parentId: parent ? parent.id : null,
    parentTitle: parent ? parent.title : null,
    parentRank: parent ? parent.rank : null,
    kingdomId: k ? k.id : null,
    kingdomTitle: k ? k.title : null,
    kingdomRank: k ? k.rank : null,
    children: children.map((c) => ({ id: c.id, title: c.title, rank: c.rank })),
    siblings: (siblings || [])
      .filter((s) => s.id !== node.id)
      .map((s) => ({ id: s.id, title: s.title, rank: s.rank })),
    lineage: (lineage || []).map((n) => ({ id: n.id, title: n.title, rank: n.rank })),
    isCounterfeitKingdom: COUNTERFEIT_KINGDOM_IDS.includes(node.id),
    underCounterfeit: !!(k && COUNTERFEIT_KINGDOM_IDS.includes(k.id)),
    isIndeterminism: !!(k && k.id === "kingdom-7") || node.id === "domain-indeterminism" || node.id === "kingdom-7"
  };
  const out = [rec];
  children.forEach((c) => out.push(...walk(c, node, k, [...(lineage || []), node], children)));
  return out;
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderTex(tex, display) {
  try {
    return katex.renderToString(tex, {
      throwOnError: false,
      displayMode: !!display,
      output: "html",
      strict: "ignore",
      trust: false,
      maxSize: 24,
      fleqn: false
    });
  } catch (err) {
    return null;
  }
}

function themeClass(node) {
  if (node.isCounterfeitKingdom) return "counterfeit";
  if (node.underCounterfeit) return "counterfeit-line";
  if (node.isIndeterminism) return "indeterminism";
  if (node.id === "root") return "root";
  return "determinism";
}

function assetPrefix(depth) {
  return "../".repeat(depth);
}

function nodeHref(fromDepth, id) {
  return esc(assetPrefix(fromDepth) + "ontology/" + id + "/");
}

function treeHref(fromDepth, id) {
  const base = assetPrefix(fromDepth) + "ontology.html";
  return esc(id ? base + "#" + id : base);
}

function homeHref(fromDepth) {
  return esc(assetPrefix(fromDepth) + "index.html");
}

function glossaryHref(fromDepth, frag) {
  return esc(assetPrefix(fromDepth) + "ontology/glossary/" + (frag ? "#" + frag : ""));
}

function indexHref(fromDepth) {
  return esc(assetPrefix(fromDepth) + "ontology/");
}

function chrome(depth, current, title) {
  const tree = treeHref(depth);
  const pages = indexHref(depth);
  const gloss = glossaryHref(depth);
  const home = homeHref(depth);
  const fav = esc(assetPrefix(depth) + "favicon.png");
  const cssKatex = esc(assetPrefix(depth) + "vendor/katex/katex.min.css");
  const cssPages = esc(assetPrefix(depth) + "ontology-pages.css");
  const curPages = current === "index" ? ' aria-current="page"' : "";
  const curGloss = current === "glossary" ? ' aria-current="page"' : "";
  const curTree = current === "tree" ? ' aria-current="page"' : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${esc(title)} — Taxonomy of Ontology &amp; Physics. By Kyle R. Hudson.">
    <meta name="robots" content="index, follow">
    <title>${esc(title)} • Taxonomy of Ontology &amp; Physics</title>
    <link rel="icon" type="image/png" href="${fav}">
    <link rel="apple-touch-icon" href="${fav}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Inter:wght@400;500;600&family=Playfair+Display:wght@700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="${cssKatex}">
    <link rel="stylesheet" href="${cssPages}">
</head>`;
}

function header(depth, current, treeNodeId) {
  return `
<body class="${esc(current.bodyClass || "")}">
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-chrome">
        <div class="brand-block">
            <a class="wordmark" href="${homeHref(depth)}" title="Back to Storm Theory">Storm Theory <span class="sigma-mark">σ</span></a>
            <div class="title-block">
                <h1><a href="${treeHref(depth, treeNodeId)}">Taxonomy of Ontology &amp; Physics</a></h1>
            </div>
        </div>
        <nav class="chrome-links" aria-label="Ontology section">
            <a href="${treeHref(depth, treeNodeId)}"${current === "tree" ? ' aria-current="page"' : ""}>Interactive tree</a>
            <a href="${indexHref(depth)}"${current === "index" ? ' aria-current="page"' : ""}>Node pages</a>
            <a href="${glossaryHref(depth)}"${current === "glossary" ? ' aria-current="page"' : ""}>Symbol glossary</a>
        </nav>
    </header>`;
}

function footer(depth, treeNodeId) {
  const eqFit = esc(assetPrefix(depth) + "ontology-eq-fit.js");
  return `
    <p class="page-footer">
        <a href="${treeHref(depth, treeNodeId)}">Interactive tree</a>
        &nbsp;·&nbsp;
        <a href="${indexHref(depth)}">All nodes</a>
        &nbsp;·&nbsp;
        <a href="${glossaryHref(depth)}">Symbol glossary</a>
        &nbsp;·&nbsp;
        <a href="${homeHref(depth)}">Storm Theory</a>
    </p>
    </main>
    <script src="${eqFit}" defer></script>
</body>
</html>
`;
}

function relatedByEquation(nodes) {
  // Conservative "see also": nearly the same mathematical signature,
  // or one equation clearly extends the other (e.g. Domain II ⊂ Phylum 7A).
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[;].*$/, "")
      .replace(/[.,]/g, "")
      .trim();
  }
  const map = new Map();
  nodes.forEach((n) => map.set(n.id, []));
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = norm(nodes[i].equation);
      const b = norm(nodes[j].equation);
      if (!a || !b || a.length < 18 || b.length < 18) continue;
      if (a === b || a.includes(b) || b.includes(a)) {
        map.get(nodes[i].id).push({ id: nodes[j].id, title: nodes[j].title, rank: nodes[j].rank });
        map.get(nodes[j].id).push({ id: nodes[i].id, title: nodes[i].title, rank: nodes[i].rank });
      }
    }
  }
  return map;
}


function glyphLabel(entry) {
  const glyph = entry.tex ? renderTex(entry.tex, false) : null;
  const qualifier = (entry.heading || "").match(/\s+(\([^)]*\))$/);
  const rest = qualifier ? qualifier[1] : "";
  if (glyph) {
    return `<span class="is-typeset">${glyph}</span>${rest ? " " + esc(rest) : ""}`;
  }
  return esc(entry.heading);
}

function entriesForNode(nodeId) {
  return GLOSSARY.filter((e) => e.senses.some((s) => (s.nodeIds || []).includes(nodeId)));
}

function loadExtras() {
  const p = path.join(ROOT, "ontology-extras.json");
  if (!fs.existsSync(p)) return {};
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch (err) {
    console.warn("Could not read ontology-extras.json:", err.message);
    return {};
  }
}

function renderQuoteTex(tex, display) {
  try {
    return katex.renderToString(tex, {
      throwOnError: false,
      displayMode: !!display,
      output: "html",
      strict: "ignore",
      trust: false,
      maxSize: 24,
      fleqn: false
    });
  } catch (err) {
    return null;
  }
}

function formatInlineQuote(s) {
  const re = /\{\{(em|strong)\}\}([\s\S]*?)\{\{\/\1\}\}/g;
  let out = "";
  let last = 0;
  let m;
  const str = String(s ?? "");
  while ((m = re.exec(str))) {
    out += esc(str.slice(last, m.index)) + `<${m[1]}>${esc(m[2])}</${m[1]}>`;
    last = re.lastIndex;
  }
  out += esc(str.slice(last));
  return out;
}

// Lines that begin with "\u2022 " are rendered as an indented bulleted list,
// keeping the line breaks of a quoted list from the book.
function quoteParas(s) {
  let html = "";
  let items = [];
  const flush = () => {
    if (items.length) html += `<ul class="quote-list">${items.map((t) => `<li>${formatInlineQuote(t)}</li>`).join("")}</ul>`;
    items = [];
  };
  String(s)
    .split(/\n+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .forEach((t) => {
      if (t.startsWith("\u2022 ")) items.push(t.slice(2).trim());
      else {
        flush();
        html += `<p>${formatInlineQuote(t)}</p>`;
      }
    });
  flush();
  return html;
}

function mathItem(item, defaultDisplay) {
  const tex = item && typeof item === "object" ? item.tex : item;
  const display = item && typeof item === "object" && Object.prototype.hasOwnProperty.call(item, "display")
    ? !!item.display
    : defaultDisplay;
  const html = renderQuoteTex(tex, display);
  return html ? { html, display } : null;
}

function quoteBodyHtml(q) {
  const raw = q && typeof q === "object" ? q.text || "" : q;
  const tex = q && typeof q === "object" ? q.tex : null;
  const display = !(q && q.display === false);
  const texList = tex == null ? [] : Array.isArray(tex) ? tex : [tex];
  if (texList.length && String(raw).includes("{{math}}")) {
    const tokenCount = String(raw).split("{{math}}").length - 1;
    if (tokenCount === texList.length) {
      const maths = texList.map((t) => mathItem(t, display));
      if (maths.every(Boolean)) {
        let html = "";
        let mathIndex = 0;
        const paragraphs = String(raw).split(/\n+/);
        for (const para of paragraphs) {
          const segs = para.split("{{math}}");
          const onlyMath = segs.length === 2 && !segs[0].trim() && !segs[1].trim();
          if (onlyMath && mathIndex < maths.length) {
            html += maths[mathIndex++].html;
            continue;
          }
          if (segs.length === 1 && !para.trim()) continue;
          let inner = "";
          for (let i = 0; i < segs.length; i++) {
            inner += formatInlineQuote(segs[i]);
            if (i < segs.length - 1 && mathIndex < maths.length) {
              const m = maths[mathIndex++];
              if (m.display) {
                html += inner ? `<p>${inner}</p>` : "";
                html += m.html;
                inner = "";
              } else {
                inner += m.html;
              }
            }
          }
          if (inner.trim()) html += `<p>${inner}</p>`;
        }
        if (html) return html;
      }
    }
  }
  return quoteParas(raw) || `<p>${formatInlineQuote(raw)}</p>`;
}

function extrasHtml(extra) {
  if (!extra) return "";
  let html = "";
  // Hooks for later: quotes, footnotes, free-source links.
  if (Array.isArray(extra.quotes) && extra.quotes.length) {
    html += `<section class="section source-quotes"><h2>From the primary sources</h2>`;
    extra.quotes.forEach((q) => {
      html += `<figure class="source-quote"><blockquote>${quoteBodyHtml(q)}</blockquote>`;
      if (q.cite) html += `<figcaption>${esc(q.cite)}</figcaption>`;
      html += `</figure>`;
    });
    html += `</section>`;
  }
  if (Array.isArray(extra.footnotes) && extra.footnotes.length) {
    html += `<section class="section"><h2>Notes</h2><ol>`;
    extra.footnotes.forEach((fn) => {
      html += `<li>${esc(fn)}</li>`;
    });
    html += `</ol></section>`;
  }
  if (Array.isArray(extra.sources) && extra.sources.length) {
    html += `<section class="section"><h2>Free sources</h2><ul class="rel-list">`;
    extra.sources.forEach((s) => {
      const label = esc(s.label || s.url || s);
      const href = s.url ? esc(s.url) : null;
      html += `<li>${href ? `<a href="${href}">${label}</a>` : label}</li>`;
    });
    html += `</ul></section>`;
  }
  return html;
}

function relList(items, depth, emptyLabel) {
  if (!items || !items.length) return "";
  return `<ul class="rel-list">${items
    .map(
      (it) =>
        `<li><span class="rank">${esc(it.rank)}</span><a href="${nodeHref(depth, it.id)}">${esc(it.title)}</a></li>`
    )
    .join("\n")}</ul>`;
}

function writeNodePage(node, texMap, seeAlso, extras) {
  const depth = 2;
  const theme = themeClass(node);
  const title = node.title;
  let crumbs = `<nav class="crumbs" aria-label="Breadcrumb"><a href="${treeHref(depth, node.id)}">Interactive tree</a>`;
  node.lineage.forEach((anc) => {
    crumbs += `<span class="sep">/</span><a href="${nodeHref(depth, anc.id)}">${esc(anc.title)}</a>`;
  });
  crumbs += `<span class="sep">/</span><span>${esc(node.title)}</span></nav>`;

  const tex = texMap[node.id];
  let eqInner;
  let eqClass = "equation-block font-math";
  if (tex) {
    const html = renderTex(tex, true);
    if (html) {
      eqInner = html;
      eqClass += " is-typeset";
    }
  }
  if (!eqInner) eqInner = esc(node.equation);

  const symbols = entriesForNode(node.id);
  const symbolHtml = symbols.length
    ? `<section class="section">
        <h2>Symbols in this equation</h2>
        <ul class="symbol-links">
          ${symbols
            .map((s) => `<li><a href="${glossaryHref(depth, s.id)}">${glyphLabel(s)}</a></li>`)
            .join("\n")}
        </ul>
      </section>`
    : "";

  const cf = node.isCounterfeitKingdom
    ? `<span class="counterfeit-label">Counterfeit indeterminism</span>`
    : node.underCounterfeit
      ? `<span class="counterfeit-label">Under a counterfeit-indeterminism kingdom</span>`
      : "";

  const showKingdom = node.kingdomId && node.kingdomId !== node.id;
  const relations = [];
  if (showKingdom) {
    relations.push(`<section class="section">
        <h2>Kingdom</h2>
        <ul class="rel-list"><li><span class="rank">${esc(node.kingdomRank)}</span><a href="${nodeHref(depth, node.kingdomId)}">${esc(node.kingdomTitle)}</a></li></ul>
      </section>`);
  }
  if (node.parentId) {
    relations.push(`<section class="section">
        <h2>Parent</h2>
        <ul class="rel-list"><li><span class="rank">${esc(node.parentRank)}</span><a href="${nodeHref(depth, node.parentId)}">${esc(node.parentTitle)}</a></li></ul>
      </section>`);
  }
  if (node.children.length) {
    relations.push(`<section class="section">
        <h2>Children</h2>
        ${relList(node.children, depth)}
      </section>`);
  }
  if (node.siblings.length) {
    relations.push(`<section class="section">
        <h2>Also under ${esc(node.parentTitle || "the same parent")}</h2>
        ${relList(node.siblings, depth)}
      </section>`);
  }
  const also = (seeAlso.get(node.id) || []).filter(
    (it) => it.id !== node.parentId && !node.children.some((c) => c.id === it.id) && !node.siblings.some((s) => s.id === it.id)
  );
  if (also.length) {
    relations.push(`<section class="section">
        <h2>See also</h2>
        ${relList(also, depth)}
      </section>`);
  }

  const html = `${chrome(depth, { bodyClass: theme }, title)}
${header(depth, { bodyClass: theme }, node.id)}
    <main id="main" class="page">
        ${crumbs}
        <p><span class="rank-badge">${esc(node.rank)}</span>${cf}</p>
        <h1 class="page-title">${esc(node.title)}</h1>

        <section class="section">
            <h2>Mathematical signature / core equation</h2>
            <div class="${eqClass}">${eqInner}</div>
        </section>
        ${symbolHtml}

        <section class="section">
            <h2>Ontological &amp; physical premise</h2>
            <p>${esc(node.premise)}</p>
        </section>

        <section class="section">
            <h2>Key thinkers / formulators</h2>
            <p>${esc(node.figures)}</p>
        </section>

        ${relations.join("\n")}
        ${extrasHtml(extras[node.id])}

        <p class="page-footer" style="border-top:0;margin-top:2rem;padding-top:0;">
            <a href="${treeHref(depth, node.id)}">View this node in the interactive tree</a>
        </p>
${footer(depth, node.id)}`;

  const dir = path.join(OUT, node.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
}

function writeGlossary(nodes) {
  const depth = 2;
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const groups = [];
  for (const entry of GLOSSARY) {
    if (!groups.length || groups[groups.length - 1].name !== entry.group) {
      groups.push({ name: entry.group, entries: [] });
    }
    groups[groups.length - 1].entries.push(entry);
  }

  function usedLinks(ids) {
    const unique = [...new Set(ids || [])];
    if (!unique.length) return "";
    return `<p class="used-on">Used on: ${unique
      .map((id) => {
        const n = byId.get(id);
        const label = n ? n.title : id;
        return `<a href="${nodeHref(depth, id)}">${esc(label)}</a>`;
      })
      .join(", ")}</p>`;
  }

  const body = groups
    .map((g) => {
      const items = g.entries
        .map((e) => {
          const glyph = e.tex ? renderTex(e.tex, false) : null;
          const qualifier = e.heading.match(/\s+(\([^)]*\))$/);
          const rest = qualifier ? qualifier[1] : "";
          const glyphHtml = glyph
            ? `<span class="glyph is-typeset">${glyph}</span>${rest ? " " + esc(rest) : ""}`
            : `<span class="glyph">${esc(e.heading)}</span>`;
          const senses = e.senses
            .map((s) => {
              const label = s.label ? `<p class="sense-label">${esc(s.label)}</p>` : "";
              const source = s.source ? `<p class="source">${esc(s.source)}</p>` : "";
              return `<div class="sense">${label}<p>${esc(s.definition)}</p>${source}${usedLinks(s.nodeIds)}</div>`;
            })
            .join("\n");
          return `<article class="glossary-entry" id="${esc(e.id)}">
            <h3>${glyphHtml}</h3>
            ${senses}
          </article>`;
        })
        .join("\n");
      return `<h2 class="group-title">${esc(g.name)}</h2>\n${items}`;
    })
    .join("\n");

  const html = `${chrome(depth, "glossary", "Symbol glossary")}
${header(depth, "glossary")}
    <main id="main" class="page">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${treeHref(depth)}">Interactive tree</a><span class="sep">/</span><span>Symbol glossary</span></nav>
        <h1 class="page-title">Symbol glossary</h1>
        <p class="lead">Meanings of the symbols that appear in the taxonomy’s equations. Storm Theory definitions are taken from the Notation Tables at the beginning of <em>Storm Theory</em> and <em>Further Derivations</em>, quoted or faithfully condensed, with the source given under each entry. Where the two books differ, both wordings are shown. Shared physics symbols that the tables do not cover keep standard meanings. Where the same sign is used differently in Domain I, both senses are listed.</p>
        ${body}
${footer(depth)}`;

  const dir = path.join(OUT, "glossary");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
}

function writeIndex(nodes) {
  const depth = 1;
  // Rebuild a tree for indentation: depth = lineage length
  const toc = nodes
    .map((n) => {
      const d = n.lineage.length;
      const cf = n.isCounterfeitKingdom
        ? `<span class="cf">Counterfeit indeterminism</span>`
        : "";
      return `<li class="depth-${d}"><span class="rank">${esc(n.rank)}</span><a href="${nodeHref(depth, n.id)}">${esc(n.title)}</a>${cf}</li>`;
    })
    .join("\n");

  const html = `${chrome(depth, "index", "Node pages")}
${header(depth, "index")}
    <main id="main" class="page">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${treeHref(depth)}">Interactive tree</a><span class="sep">/</span><span>Node pages</span></nav>
        <h1 class="page-title">Node pages</h1>
        <p class="lead">A page for each node of the Taxonomy of Ontology &amp; Physics, with the node’s own premise, equation, and lineage, and with links to related nodes and to the symbol glossary. The interactive tree remains the overview.</p>
        <p class="index-actions">
            <a class="plain-link" href="${treeHref(depth)}">Open the interactive tree</a>
            <a class="plain-link" href="${glossaryHref(depth)}">Symbol glossary</a>
        </p>
        <section class="section">
            <h2>All nodes</h2>
            <ul class="toc">
                ${toc}
            </ul>
        </section>
${footer(depth)}`;

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "index.html"), html, "utf8");
}

function main() {
  const { TAXONOMY_DATA, EQUATION_TEX } = loadTaxonomy();
  const nodes = walk(TAXONOMY_DATA, null, null, [], []);
  const seeAlso = relatedByEquation(nodes);
  const extras = loadExtras();

  // Fresh output directory, but do not delete other unexpected files if we
  // later add hand-written notes; only replace generated HTML.
  writeIndex(nodes);
  writeGlossary(nodes);
  nodes.forEach((n) => writeNodePage(n, EQUATION_TEX, seeAlso, extras));

  console.log("Generated", nodes.length, "node pages, plus /ontology/ and /ontology/glossary/");
}

main();

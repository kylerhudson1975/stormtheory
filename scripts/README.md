# Ontology page generator

Regenerates the static section under `/ontology/` from `ontology.js`.

```bash
node scripts/build-ontology-pages.js
```

Node titles, premises, equations, and figures are copied verbatim from
`TAXONOMY_DATA`. Glossary definitions live in `scripts/glossary-data.js`.
Storm Theory symbols are taken from the Notation Tables at the beginning
of *Storm Theory* and *Further Derivations* (quoted or faithfully
condensed, with a source citation). Shared physics symbols that the
tables do not cover keep standard meanings. Glossary text is a reading
aid, not Kyle’s node prose.

To add quotes, footnotes, or free-source links later, create
`ontology-extras.json` at the repo root, keyed by node id:

```json
{
  "kingdom-7": {
    "quotes": [{ "text": "…", "cite": "…" }],
    "footnotes": ["…"],
    "sources": [{ "label": "…", "url": "https://…" }]
  }
}
```

Empty groups are omitted from the page. Then rerun the generator and
commit the updated HTML.

A first sample of quotes, footnotes, and free-source links lives in
`ontology-extras.json` (Kingdom 7, Newtonian mechanics, Laplace,
Copenhagen / Born, and Prigogine). Quotes are copied from verified
primary texts and must not be paraphrased inside quotation marks.

# Ontology page generator

Regenerates the static section under `/ontology/` from `ontology.js`.

```bash
node scripts/build-ontology-pages.js
```

Node titles, premises, equations, and figures are copied verbatim from
`TAXONOMY_DATA`. Glossary definitions live in `scripts/glossary-data.js`
and are editorial reading aids, not Kyle’s node text.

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

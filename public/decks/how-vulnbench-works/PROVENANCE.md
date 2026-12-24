# "How VulnBench works" deck provenance

`index.html` is a self-contained interactive deck, embedded on the homepage by
`src/components/home/InteractiveDeck.astro`. It was imported on 2026-12-24 from
version `1797881572-9813` of the Claude artifact
`1d283dc5-07ca-48a6-914a-5b5202cde468`, authored at Snyk.

The narration, data, illustrations, animations and keyboard controls are as
authored. The source had no speaker notes. Changes made for publication:

- Removed the viewer log, its owner panel and the hooks that fed it.
- Replaced Google Fonts with local Geist and Geist Mono files (copied from the
  `@fontsource-variable` packages, SIL Open Font License, see `fonts/LICENSE`).
- Opened with the controls visible; when hidden they also leave the tab order.
- Enlarged the progress-dot targets to meet WCAG 2.2 target size.
- Added portrait and small-landscape layouts, a polite live region for the narration,
  a no-JavaScript message, and new-tab targets for source links.

To update the deck, re-import the new artifact version and reapply this list.
`InteractiveDeck.test.ts` checks the embedded run data against the published
release tables and rejects external requests.

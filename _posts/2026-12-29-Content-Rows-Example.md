---
modal-id: ContentRowsExample
img: gamemaker.png
video:
title: "Example: Content Row Layout"
secret: false
date: 2026-12-29
layout: default
client:
category:
  - Example
description: Example post for testing text and image groups separated by Markdown horizontal rules.
link_info:
links:
alt: "GameMaker logo"
stagger_text_and_media: true
---
# Content Row Layout Example

This example post demonstrates the experimental modal layout. Each Markdown `---` horizontal rule starts a new content row.

---

## Alternating row: text right, image left

This is an even row. With `stagger_text_and_media: true`, even rows reverse the text and media columns on landscape/wide browsers.

![[img/gms2/crab_game.png|caption=This image is placed in the right-hand media column.|class=shadow]]

---

## Normal row: image before text

![[img/cr2/debug-UI-3.png|caption=The image appears before the text in the Markdown, but remains in the right-hand media column.|class=shadow]]

The custom tag classifies each top-level Markdown node as text or media. The image is moved to the right-hand media column, while this paragraph remains on the left.

---

## Text-only row

This row contains only text, so the text wrapper expands across both columns.

The same layout is used for paragraphs, lists, headings and other non-media elements.

---

## Media-only row

![[img/cr2/CR2-proto.apng|caption=This media-only row expands across both columns.|class=shadow]]


---
modal-id: ContentRowsExample
img: gamemaker.png
video: https://www.youtube.com/watch?v=KfF0t_S2SFk
title: "Modal & Markdown Feature Showcase"
secret: false
show_in_live: false
date: 2026-12-29
layout: default
client: Example Client
category:
  - Example
description: A comprehensive example of the custom modal, Markdown, image, gallery, column, button, and content-row features.
link_info: Example links
links:
  - https://github.com/GWoolly/gwoolly
  - https://www.youtube.com/watch?v=KfF0t_S2SFk
project-date: 2026-12-30
alt: "GameMaker logo"
stagger_text_and_media: true
---
# Modal & Markdown Feature Showcase

This example demonstrates the custom modal and Markdown features added to the portfolio. The modal has a fixed close button and draggable scroll rail, full-screen mobile layout, responsive headings, hidden native scrollbars, and a secondary-coloured bottom Close button that highlights in primary.

The Markdown is rendered through the custom `content_rows` tag. Each `---` horizontal rule starts a new row, and top-level `h1` headings become full-width row headings.

---

## Heading hierarchy

# Heading 1

## Heading 2

### Heading 3

#### Heading 4

##### Heading 5

###### Heading 6

These headings use the responsive modal-content sizing: 2em on phones wider than 375px, and 1.5em at 375px and below.

---

## Inline and block text styling

Normal text can include **bold text**, *italic text*, ~~strikethrough~~, `inline code`, and [normal Markdown links](https://github.com/GWoolly/gwoolly).

> This is a blockquote. It demonstrates quoted text styling inside a content row.

An ordered list:

1. First item
2. Second item
3. Third item

An unordered list:

- First item
- Second item
- Third item

---

## Table styling

| Feature | Markdown syntax | Result |
| --- | --- | --- |
| Bold | `**text**` | **Bold text** |
| Italic | `*text*` | *Italic text* |
| Code | `` `code` `` | `code` |
| Link | `[text](url)` | [Link](https://github.com/GWoolly/gwoolly) |

## Custom dividers

Use `---STAR---`, `---BUG---`, or `---GAMEPAD---` to insert a named divider from `_data/icons.yml`.

Use `---divFloral---` for a pure graphic divider from `_data/dividers.yml`.

Use `---"Chapter One"---` for an art-deco text divider with text centered in its graphic box.

---STAR---

---BUG---

---GAMEPAD---

---

---divFloral---

---"Chapter One"---

---

---
test text

more test text
---
---

***

___

____

# Alternating content rows
This row is a normal text/media row. With `stagger_text_and_media: true`, even rows reverse their text and media columns on landscape/wide browsers.

![[img/gms2/crab_game.png|caption=Custom image syntax with a caption and shadow class.|class=shadow]]

---

## Media before text

![[img/cr2/debug-UI-3.png|alt=Debug UI example|caption=The image appears before the text in Markdown, but remains in the right-hand media column.|class=shadow]]

The custom tag classifies top-level Markdown nodes as text or media. An image/figure is media, while paragraphs, lists, headings, tables, and blockquotes remain text.

---

## Custom image options

This image uses custom width/height, alt text, centered alignment, caption, and shadow class options.

![[img/gms2/crab_game.png|300x200|alt=Centered crab game image|caption=300x200 centered image with a caption.|class=shadow|center]]

The custom image syntax supports `widthxheight`, `alt=`, `caption=`, `class=`, `left`, `right`, and `center`.

---

## Standard Markdown image

Standard Markdown image syntax is converted into an expandable gallery image.

![Standard Markdown image](img/gms2/crab_game.png)

Click the image to open the gallery-style expanded view.

---

## Custom columns

```liquid
{% assign open = '{' %}
{% assign percent = '%' %}
{% assign close = '}' %}
{{ open | append: percent }} columns {{ percent | append: close }}
{{ open | append: percent }} column {{ percent | append: close }}
### Left column

Markdown converts inside this column.
{{ open | append: percent }} endcolumn {{ percent | append: close }}
{{ open | append: percent }} column {{ percent | append: close }}
### Right column

Each column receives independent Markdown.
{{ open | append: percent }} endcolumn {{ percent | append: close }}
{{ open | append: percent }} endcolumns {{ percent | append: close }}
```

The `{{ open | append: percent }} columns {{ percent | append: close }}` container and `{{ open | append: percent }} column {{ percent | append: close }}` blocks create two independent Markdown columns. The example is shown as raw Liquid code because the active nested-column plugin is not stable when the post content is rendered through the modal include.

---

## Custom buttons and links

```liquid
{{ open | append: percent }} button https://github.com/GWoolly/gwoolly GitHub Repository {{ percent | append: close }}
```

{{ open | append: percent }} button https://github.com/GWoolly/gwoolly GitHub Repository {{ percent | append: close }}

[GitHub Repository](https://github.com/GWoolly/gwoolly)

The custom `{{ open | append: percent }} button {{ percent | append: close }}` tag creates a styled platform button. Recognised Markdown links are converted into styled buttons, while unknown links remain normal links. The button tag is shown as code because its current plugin crashes when rendered through the modal include.

---

## Polaroid gallery

```polaroid
img/gms2/crab_game.png|Crab Game
img/cr2/debug-UI-3.png|Debug UI
img/cr2/CR2-proto.apng|Prototype
```

The `polaroid` block creates a stacked gallery with captions.

---

## Gallery block

```gallery
img/gms2/crab_game.png|Crab Game
img/cr2/debug-UI-3.png|Debug UI
img/cr2/CR2-proto.apng|Prototype
```

The `gallery` block creates a gallery container with expandable images and captions.

---

## Text-only row

This row contains only text, so the text wrapper expands across both columns.

The same layout applies to paragraphs, lists, headings, tables, blockquotes, and custom columns.

---

# Media-only row

![[img/cr2/CR2-proto.apng|caption=This media-only row expands across both columns.|class=shadow]]

The media-only row uses the full available width.

---

## Modal behavior

The fixed close button and scroll rail remain visible while the modal body scrolls. The rail dot is draggable, clicking the rail jumps to that position, and keyboard arrows/Page Up/Page Down/Home/End control the slider.

On phones, the modal becomes full-screen, native scrollbars are hidden, content receives a 5px left offset, and the controls column shrinks to 48px at the right edge.

The bottom Close button uses secondary colour and highlights in primary on hover/focus/active.


# Frogish Translator

A pond-themed web app that instantly translates English into **Frogish**, a letter-by-letter
cipher where every English letter becomes its own little frog-word.

## Live app

**Try it now: [frogetranslate.manus.space](https://frogetranslate.manus.space)**
(also reachable at [frogish-mzywch87.manus.space](https://frogish-mzywch87.manus.space)).

## The Frogish alphabet

| Letter | Frogish | Letter | Frogish | Letter | Frogish |
| --- | --- | --- | --- | --- | --- |
| a | tib | j | tif | s | Steve |
| b | ib | k | tur | t | Theodore |
| c | buh | l | ur | u | tub |
| d | tuh | m | meep | v | teb |
| e | evan | n | neep | w | wub |
| f | tef | o | ot | x | text |
| g | gur | p | pib | y | yib |
| h | tibi | q | bbq (pronounced "beebeeq") | z | ibber |
| i | ih | r | rib | | |

### Rules

- Each letter becomes its frog-word; frog-words inside a word are separated by **one space**,
  and words are separated by **two spaces** (`hello world` → `tibi evan ur ur ot  wub ot rib ur tuh`).
- Capital letters get capital frog-words (`Hello` → `Tibi evan ur ur ot`). `Steve` and `Theodore`
  are names, so they are always capitalized. `q` is `bbq`, `Q` is `BBQ`.
- Punctuation, digits and line breaks keep their place.
- The double spaces make the text decodable: the **Frogish → English** toggle reads it back.

## Features

- Instant translation while you type, plus a Frogish → English decode mode and a swap button
- Copy button with a "Ribbit! Copied." confirmation
- Phrasebook of 26 common phrases (tap a card to load it into the translator, copy from each card)
- Frog alphabet guide and a short "how it works" explainer
- Pond theme: storybook pond art, a blinking and bobbing SVG frog, floating bubbles, ripple accents
- Fully client-side, responsive, no accounts or backend

## Getting started

```bash
pnpm install
pnpm dev:static     # http://localhost:3000
pnpm test           # vitest (cipher and helpers)
pnpm check          # TypeScript
pnpm build:static   # production build in dist/public
```

## Project layout

```
client/src/lib/frogish.ts              cipher, alphabet data, phrasebook data (with frogish.test.ts)
client/src/components/translator/      the translator card
client/src/components/phrasebook/      phrasebook grid and filters
client/src/components/alphabet/        the 26-tile alphabet guide
client/src/components/site/            header, hero, footer, mascot, decorations
client/public/                         favicon, route manifest
requirements.md, architecture.md       product requirements and design notes
```

Built with React 19, TypeScript, Vite, Tailwind CSS v4 and shadcn/ui.

# Frogish Translator — Requirements

Source: user request (Dec 15, 2026). The user asked for "an app that translates to this language
called frogish", then chose: web app, instant translation, copy button, phrasebook, pond theme,
and supplied the full Frogish letter rules.

## Language rules (from the user, must be exact)

a tib · b ib · c buh · d tuh · e evan · f tef · g gur · h tibi · i ih · j tif · k tur · l ur ·
m meep · n neep · o ot · p pib · q bbq (pronounced "beebeeq") · r rib · s Steve · t Theodore ·
u tub · v tea · w wub · x text · y yib · z ibber

## Functional requirements

1. **Instant translation** English → Frogish as the user types (no submit button), using the rules
   above. Punctuation, digits and line breaks are preserved. (Implementation detail: syllables
   are space-separated inside a word; words are separated by two spaces, which also makes the
   text decodable.)
2. **Copy button** copies the full translated text to the clipboard and shows visual confirmation
   (button state + toast).
3. **Phrasebook** of common English phrases with their Frogish translations; clicking a phrase
   loads it into the translator; each phrase can be copied individually.
4. **Pond theme** — lily-pad, water, ripple and frog visuals, a playful frog mascot.
5. Responsive layout for mobile and desktop.
6. **Hear it** (added after first build: "let me be able to hear it") — a Listen button next to
   Copy reads the current result aloud (Frogish in English → Frogish mode, English in decode mode),
   and every phrasebook card has a speaker button. Uses the browser's built-in speech synthesis
   (no server); the q frog-word "bbq" is spoken "beebeeq"; playback stops when the text or
   direction changes; buttons are hidden when speech synthesis is unavailable.

## Additions that support the core request

- Frog alphabet guide showing all 26 letter → frog-word mappings (includes "bbq — pronounced beebeeq").
- Frogish → English decode toggle (bonus; marked as a helper, English → Frogish is the default).
- "Surprise me" random phrase, sample chips, clear button, word/letter counts.

## Non-goals

- Accounts, saved history, database, sharing links.
- Downloadable audio files or voice cloning (plain speech synthesis is enough).
- Grammar or word-level vocabulary — Frogish is strictly letter-by-letter per the user's rules.

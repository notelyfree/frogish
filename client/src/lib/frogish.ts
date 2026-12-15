/**
 * Frogish — a letter-by-letter cipher.
 *
 * Every English letter becomes its own little "frog-word" (syllable):
 * a = tib, e = evan, s = Steve, t = Theodore, q = bbq (pronounced "beebeeq"), …
 *
 * Formatting rules:
 * - Inside a word, frog-words are separated by ONE space: "hi" -> "tibi ih".
 * - Words are separated by TWO spaces, so Frogish can be decoded back:
 *   "hi ho" -> "tibi ih  tibi ot".
 * - Punctuation, digits and line breaks keep their place.
 * - An uppercase English letter capitalizes its frog-word ("Hi" -> "Tibi ih").
 *   Steve and Theodore are names, so they are always capitalized. "q" is "bbq",
 *   "Q" is "BBQ".
 */

export type SyllableKind = "syllable" | "name";

export interface AlphabetEntry {
  /** English letter, lowercase. */
  letter: string;
  /** The frog-word that replaces it. */
  syllable: string;
  kind: SyllableKind;
  /** Optional note shown in the alphabet guide. */
  note?: string;
}

export const ALPHABET: readonly AlphabetEntry[] = [
  { letter: "a", syllable: "tib", kind: "syllable" },
  { letter: "b", syllable: "ib", kind: "syllable" },
  { letter: "c", syllable: "buh", kind: "syllable" },
  { letter: "d", syllable: "tuh", kind: "syllable" },
  { letter: "e", syllable: "evan", kind: "syllable" },
  { letter: "f", syllable: "tef", kind: "syllable" },
  { letter: "g", syllable: "gur", kind: "syllable" },
  { letter: "h", syllable: "tibi", kind: "syllable" },
  { letter: "i", syllable: "ih", kind: "syllable" },
  { letter: "j", syllable: "tif", kind: "syllable" },
  { letter: "k", syllable: "tur", kind: "syllable" },
  { letter: "l", syllable: "ur", kind: "syllable" },
  { letter: "m", syllable: "meep", kind: "syllable" },
  { letter: "n", syllable: "neep", kind: "syllable" },
  { letter: "o", syllable: "ot", kind: "syllable" },
  { letter: "p", syllable: "pib", kind: "syllable" },
  { letter: "q", syllable: "bbq", kind: "syllable", note: "pronounced “beebeeq”" },
  { letter: "r", syllable: "rib", kind: "syllable" },
  { letter: "s", syllable: "Steve", kind: "name" },
  { letter: "t", syllable: "Theodore", kind: "name" },
  { letter: "u", syllable: "tub", kind: "syllable" },
  { letter: "v", syllable: "tea", kind: "syllable" },
  { letter: "w", syllable: "wub", kind: "syllable" },
  { letter: "x", syllable: "text", kind: "syllable" },
  { letter: "y", syllable: "yib", kind: "syllable" },
  { letter: "z", syllable: "ibber", kind: "syllable" },
];

const BY_LETTER = new Map(ALPHABET.map((entry) => [entry.letter, entry]));
const BY_SYLLABLE = new Map(ALPHABET.map((entry) => [entry.syllable.toLowerCase(), entry]));

export const SYLLABLE_GAP = " ";
export const WORD_GAP = "  ";

const LETTER = /[A-Za-z]/;
const LETTER_RUN = /([A-Za-z]+)/;
/** A run of frog-words separated by single spaces: "tibi evan". */
const SYLLABLE_RUN = /([A-Za-z]+(?: [A-Za-z]+)*)/;

function isUpper(ch: string): boolean {
  return ch >= "A" && ch <= "Z";
}

function isLetter(ch: string | undefined): boolean {
  return !!ch && LETTER.test(ch);
}

function syllableFor(letter: string, upper: boolean): string {
  const entry = BY_LETTER.get(letter);
  if (!entry) return letter;
  if (entry.kind === "name") return entry.syllable; // Steve / Theodore keep their capitals
  if (letter === "q") return upper ? "BBQ" : "bbq";
  return upper ? entry.syllable[0].toUpperCase() + entry.syllable.slice(1) : entry.syllable;
}

/** Encode a single whitespace-free word, keeping any punctuation and digits in place. */
function encodeWord(word: string): string {
  return word
    .split(LETTER_RUN)
    .map((run) =>
      isLetter(run[0])
        ? Array.from(run, (ch) => syllableFor(ch.toLowerCase(), isUpper(ch))).join(SYLLABLE_GAP)
        : run
    )
    .join("");
}

/** English -> Frogish. Never throws; anything that is not A–Z is passed through. */
export function toFrogish(input: string): string {
  if (!input.trim()) return "";
  return input
    .split("\n")
    .map((line) =>
      line
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0)
        .map(encodeWord)
        .join(WORD_GAP)
    )
    .join("\n");
}

function letterFor(token: string): string | null {
  const entry = BY_SYLLABLE.get(token.toLowerCase());
  if (!entry) return null;
  // "Steve"/"Theodore" can't carry case information, so names decode lowercase.
  if (entry.kind === "name") return entry.letter;
  return isUpper(token[0]) ? entry.letter.toUpperCase() : entry.letter;
}

/** Decode the letter-run of one word: "tibi ih" -> "hi". */
function decodeRun(run: string): string {
  return run
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => letterFor(token) ?? token)
    .join("");
}

function decodeWord(word: string): string {
  return word
    .split(SYLLABLE_RUN)
    .map((run) => (isLetter(run[0]) ? decodeRun(run) : run))
    .join("");
}

/**
 * Frogish -> English. Words are split on two-or-more spaces and frog-words on
 * single spaces. Frog-words that are not recognized are left as typed.
 */
export function fromFrogish(input: string): string {
  if (!input.trim()) return "";
  return input
    .split("\n")
    .map((line) =>
      line
        .trim()
        .split(/\s{2,}/)
        .filter(Boolean)
        .map(decodeWord)
        .join(" ")
    )
    .join("\n");
}

export function textStats(input: string): { words: number; letters: number } {
  const trimmed = input.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const letters = (input.match(/[A-Za-z]/g) ?? []).length;
  return { words, letters };
}

export function countFrogWords(frogish: string): number {
  return (frogish.match(/[A-Za-z]+/g) ?? []).length;
}

/**
 * Text prepared for speech synthesis. "bbq" (the q frog-word) is spoken as
 * "beebeeq" so listeners hear the intended pronunciation.
 */
export function toSpeakable(frogish: string): string {
  return frogish.replace(/\bbbq\b/gi, "beebeeq");
}

/* ------------------------------------------------------------------ */
/* Phrasebook                                                          */
/* ------------------------------------------------------------------ */

export type PhraseCategory = "greetings" | "manners" | "pond" | "questions" | "fun";

export interface PhraseCategoryMeta {
  id: PhraseCategory;
  label: string;
  blurb: string;
}

export const PHRASE_CATEGORIES: readonly PhraseCategoryMeta[] = [
  { id: "greetings", label: "Greetings", blurb: "Say hi from the lily pad." },
  { id: "manners", label: "Manners", blurb: "Be polite in the pond." },
  { id: "pond", label: "Pond life", blurb: "Everyday frog business." },
  { id: "questions", label: "Questions", blurb: "Ask away." },
  { id: "fun", label: "Fun", blurb: "Jokes, love and leaps." },
];

export interface Phrase {
  id: string;
  en: string;
  frogish: string;
  category: PhraseCategory;
}

const RAW_PHRASES: ReadonlyArray<readonly [PhraseCategory, string]> = [
  ["greetings", "Hello"],
  ["greetings", "Good morning"],
  ["greetings", "Good night"],
  ["greetings", "Welcome to the pond"],
  ["greetings", "See you later"],

  ["manners", "Please"],
  ["manners", "Thank you"],
  ["manners", "Sorry"],
  ["manners", "Excuse me"],
  ["manners", "Nice to meet you"],

  ["pond", "Ribbit"],
  ["pond", "I am a frog"],
  ["pond", "Where is the lily pad?"],
  ["pond", "Let's jump in the pond"],
  ["pond", "The moon is out"],
  ["pond", "I like flies"],

  ["questions", "How are you?"],
  ["questions", "What is your name?"],
  ["questions", "Where is the bathroom?"],
  ["questions", "What time is it?"],
  ["questions", "Do you speak Frogish?"],

  ["fun", "I love you"],
  ["fun", "Help me!"],
  ["fun", "Let's go!"],
  ["fun", "You are my best friend"],
  ["fun", "Jump!"],
];

/** Frogish text is always generated from the cipher so it can never drift. */
export const PHRASES: readonly Phrase[] = RAW_PHRASES.map(([category, en], index) => ({
  id: `p${index + 1}`,
  en,
  frogish: toFrogish(en),
  category,
}));

export function randomPhrase(excludeId?: string): Phrase {
  const pool = excludeId ? PHRASES.filter((phrase) => phrase.id !== excludeId) : PHRASES;
  return pool[Math.floor(Math.random() * pool.length)] ?? PHRASES[0];
}

export const SAMPLE_INPUTS: readonly string[] = [
  "Hello, world!",
  "I love you",
  "Ribbit!",
  "See you at the pond",
];

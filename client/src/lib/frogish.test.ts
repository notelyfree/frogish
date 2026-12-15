import { describe, expect, it } from "vitest";
import {
  ALPHABET,
  PHRASES,
  countFrogWords,
  fromFrogish,
  randomPhrase,
  textStats,
  toFrogish,
  toSpeakable,
} from "./frogish";

const RULES: ReadonlyArray<readonly [string, string]> = [
  ["a", "tib"],
  ["b", "ib"],
  ["c", "buh"],
  ["d", "tuh"],
  ["e", "evan"],
  ["f", "tef"],
  ["g", "gur"],
  ["h", "tibi"],
  ["i", "ih"],
  ["j", "tif"],
  ["k", "tur"],
  ["l", "ur"],
  ["m", "meep"],
  ["n", "neep"],
  ["o", "ot"],
  ["p", "pib"],
  ["q", "bbq"],
  ["r", "rib"],
  ["s", "Steve"],
  ["t", "Theodore"],
  ["u", "tub"],
  ["v", "tea"],
  ["w", "wub"],
  ["x", "text"],
  ["y", "yib"],
  ["z", "ibber"],
];

describe("toFrogish", () => {
  it("uses exactly the user's rules for every letter", () => {
    for (const [letter, syllable] of RULES) {
      expect(toFrogish(letter)).toBe(syllable);
    }
  });

  it("ships the alphabet guide in the same order as the rules", () => {
    expect(ALPHABET.map((entry) => [entry.letter, entry.syllable])).toEqual(RULES);
  });

  it("notes that q is pronounced beebeeq", () => {
    const q = ALPHABET.find((entry) => entry.letter === "q");
    expect(q?.note).toBe("pronounced “beebeeq”");
  });

  it("capitalizes a frog-word for a capital letter", () => {
    expect(toFrogish("Hi")).toBe("Tibi ih");
    expect(toFrogish("Hello")).toBe("Tibi evan ur ur ot");
  });

  it("keeps Steve and Theodore capitalized because they are names", () => {
    expect(toFrogish("sun")).toBe("Steve tub neep");
    expect(toFrogish("Sun")).toBe("Steve tub neep");
  });

  it("uses BBQ for a capital Q", () => {
    expect(toFrogish("Q")).toBe("BBQ");
    expect(toFrogish("Quick")).toBe("BBQ tub ih buh tur");
    expect(toFrogish("quick")).toBe("bbq tub ih buh tur");
  });

  it("separates words with two spaces and keeps punctuation", () => {
    expect(toFrogish("Hello, world!")).toBe("Tibi evan ur ur ot,  wub ot rib ur tuh!");
  });

  it("keeps apostrophes, digits and line breaks", () => {
    expect(toFrogish("don't stop\n2026")).toBe(
      "tuh ot neep'Theodore  Steve Theodore ot pib\n2026"
    );
  });

  it("returns an empty string for empty input", () => {
    expect(toFrogish("")).toBe("");
    expect(toFrogish("   \n  ")).toBe("");
  });
});

describe("fromFrogish", () => {
  it("decodes back to the original English", () => {
    const english = "hello, world! i am a frog. 2026";
    expect(fromFrogish(toFrogish(english))).toBe(english);
  });

  it("decodes names to lowercase letters", () => {
    expect(fromFrogish("Steve tub neep")).toBe("sun");
  });

  it("treats single spaces as frog-word separators", () => {
    expect(fromFrogish("Tibi evan ur ur ot")).toBe("Hello");
  });

  it("restores capital letters from capitalized frog-words", () => {
    expect(fromFrogish(toFrogish("Hello big world"))).toBe("Hello big world");
  });

  it("leaves unknown frog-words as typed", () => {
    expect(fromFrogish("Tibi wat ih")).toBe("Hwati");
  });

  it("keeps punctuation attached to decoded letters", () => {
    expect(fromFrogish("rib ih ib ib ih Theodore!")).toBe("ribbit!");
  });

  it("round-trips every phrasebook entry (ignoring case)", () => {
    for (const phrase of PHRASES) {
      expect(fromFrogish(phrase.frogish).toLowerCase()).toBe(phrase.en.toLowerCase());
    }
  });
});

describe("helpers", () => {
  it("counts words and letters", () => {
    expect(textStats("Hello world")).toEqual({ words: 2, letters: 10 });
    expect(textStats("")).toEqual({ words: 0, letters: 0 });
  });

  it("counts frog-words", () => {
    expect(countFrogWords(toFrogish("hi"))).toBe(2);
  });

  it("has a useful phrasebook generated from the cipher", () => {
    expect(PHRASES.length).toBeGreaterThanOrEqual(20);
    for (const phrase of PHRASES) {
      expect(phrase.frogish).toBe(toFrogish(phrase.en));
      expect(phrase.frogish).not.toBe(phrase.en);
    }
  });

  it("can pick a random phrase", () => {
    const phrase = randomPhrase();
    expect(PHRASES).toContainEqual(phrase);
  });

  it("speaks the q frog-word as beebeeq", () => {
    expect(toSpeakable("bbq tub ih buh tur")).toBe("beebeeq tub ih buh tur");
    expect(toSpeakable("BBQ tub")).toBe("beebeeq tub");
    expect(toSpeakable("rib rib ih bbq!")).toBe("rib rib ih beebeeq!");
  });

  it("leaves other frog-words alone when preparing speech", () => {
    expect(toSpeakable("Steve tub neep  rib ih ib ib ih Theodore")).toBe(
      "Steve tub neep  rib ih ib ib ih Theodore"
    );
  });
});

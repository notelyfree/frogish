import { Bubbles } from "@/components/site/Bubbles";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ALPHABET } from "@/lib/frogish";

function displaySyllable(letter: string, syllable: string): string {
  if (letter === "q") return "bbq";
  return syllable[0].toUpperCase() + syllable.slice(1);
}

export function AlphabetGuide() {
  return (
    <section id="alphabet" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-water/15 bg-water-light/70 p-5 sm:p-8 lg:p-10">
          <Bubbles count={7} className="opacity-60" />

          <div className="relative">
            <SectionHeading
              eyebrow="The frog alphabet"
              title="26 letters,"
              highlight="26 frog-words."
              sub="Every letter hops into its own little word. q is special: it becomes bbq, pronounced “beebeeq”."
            />
          </div>

          <ul className="relative mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7">
            {ALPHABET.map((entry) => (
              <li
                key={entry.letter}
                className="hover-hop group rounded-3xl border border-border/80 bg-paper p-4 shadow-[0_14px_24px_-20px_rgba(28,63,49,0.6)] transition duration-300 hover:-rotate-1 hover:border-lily/40"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-4xl font-semibold leading-none text-pond-deep">
                    {entry.letter.toUpperCase()}
                  </span>
                  <span className="text-xs font-extrabold text-muted-foreground">{entry.letter}</span>
                </div>
                <div className="mt-3 rounded-2xl bg-lily-light/90 px-2 py-2 text-center font-display text-lg font-medium text-pond-green">
                  {displaySyllable(entry.letter, entry.syllable)}
                </div>
                <p
                  className={
                    entry.note
                      ? "mt-2 text-center text-[11px] font-extrabold leading-tight text-honey"
                      : "mt-2 select-none text-center text-[11px] font-bold text-transparent"
                  }
                  aria-hidden={entry.note ? undefined : true}
                >
                  {entry.note ? `(${entry.note})` : "·"}
                </p>
              </li>
            ))}
          </ul>

          <p className="relative mt-6 max-w-2xl text-sm font-bold text-pond">
            Steve and Theodore are names, so they are always capitalized. A capital Q hops in as BBQ.
          </p>
        </div>
      </div>
    </section>
  );
}

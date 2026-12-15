import { Bubbles } from "./Bubbles";
import { FrogMark } from "./FrogMark";
import { FrogMascot } from "./FrogMascot";

const LINKS = [
  { href: "#translate", label: "Translator" },
  { href: "#phrasebook", label: "Phrasebook" },
  { href: "#alphabet", label: "Alphabet" },
];

const RULES = [
  "One space between frog-words",
  "Two spaces between words",
  "Punctuation stays put",
  "q = bbq (beebeeq)",
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-28 bg-pond-deep text-cream">
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="wave-top absolute bottom-full left-0 h-10 w-full text-pond-deep sm:h-14"
      >
        <path
          fill="currentColor"
          d="M0 36 C 180 8 360 52 540 32 C 720 12 900 50 1080 34 C 1260 18 1350 26 1440 14 L1440 56 L0 56 Z"
        />
      </svg>

      <Bubbles count={8} tone="dark" />

      <div className="container relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <FrogMark className="size-12" />
            <span className="font-display text-3xl font-semibold tracking-tight">
              frog<span className="text-gold">ish</span>
            </span>
          </div>
          <p className="mt-6 max-w-md text-lg font-medium leading-relaxed text-cream/80">
            A letter-by-letter cipher with no grammar at all, just 26 little frog-words and a lot of ribbits.
          </p>
          <p className="mt-6 text-sm font-bold text-cream/55">Made for pondside chats.</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">Hop to</h3>
            <ul className="mt-4 space-y-2.5 font-bold">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-cream/85 transition-colors hover:text-gold">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold">Pond rules</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cream/75">
              {RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative">
        <FrogMascot className="absolute -bottom-2 right-4 hidden w-44 opacity-95 lg:block xl:right-16" />
        <div className="container">
          <div className="border-t border-cream/10 py-5 text-xs font-bold text-cream/45 lg:pr-52">
            Frogish Translator · {year}
          </div>
        </div>
      </div>
    </footer>
  );
}

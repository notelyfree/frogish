import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_IMAGE_ALT, HERO_IMAGE_URL } from "@/lib/assets";
import { toFrogish } from "@/lib/frogish";
import { Bubbles } from "./Bubbles";
import { FrogMascot } from "./FrogMascot";

const PREVIEW_EN = "Hello world";
const PREVIEW_FR = toFrogish(PREVIEW_EN);

export function Hero() {
  return (
    <section className="hero-sky relative overflow-hidden pb-16 pt-10 sm:pt-16 lg:pb-24">
      <Bubbles count={9} className="opacity-80" />

      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="relative z-10">
          <span className="eyebrow">Pondside translator</span>

          <h1 className="mt-5 text-[2.7rem] font-semibold leading-[1.02] text-pond-deep sm:text-6xl lg:text-[4.1rem]">
            Turn every letter into a little{" "}
            <span className="relative inline-block text-lily-dark">
              frog-word
              <svg
                viewBox="0 0 220 14"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-3 w-full text-gold sm:-bottom-2"
              >
                <path
                  d="M2 9 C 50 2, 90 13, 140 6 S 200 3, 218 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </h1>

          <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-pond">
            Frogish swaps each English letter for its own frog-word: <strong className="text-pond-deep">a</strong> is{" "}
            <strong className="text-pond-deep">tib</strong>, <strong className="text-pond-deep">e</strong> is{" "}
            <strong className="text-pond-deep">evan</strong>, <strong className="text-pond-deep">s</strong> is{" "}
            <strong className="text-pond-deep">Steve</strong>. Type, copy and ribbit your message across the pond.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-base font-extrabold shadow-[0_12px_24px_-14px_rgba(47,115,67,0.9)]">
              <a href="#translate">Start translating</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-2 border-lily/30 bg-paper/70 px-6 text-base font-extrabold text-pond-green hover:bg-paper hover:text-pond-deep"
            >
              <a href="#phrasebook">Browse the phrasebook</a>
            </Button>
          </div>

          {/* live example */}
          <div className="mt-10 flex max-w-xl flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl border border-border/80 bg-paper/85 p-4 shadow-[0_14px_30px_-24px_rgba(28,63,49,0.55)] backdrop-blur-sm">
            <div className="min-w-0">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-muted-foreground">
                English
              </div>
              <div className="font-display text-lg font-semibold text-pond-deep">{PREVIEW_EN}</div>
            </div>
            <ArrowRight className="size-5 shrink-0 text-lily" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-muted-foreground">
                Frogish
              </div>
              <div className="whitespace-pre-wrap break-words font-display text-lg font-medium leading-snug text-pond-green">
                {PREVIEW_FR}
              </div>
            </div>
          </div>
          <p className="mt-2 pl-2 text-xs font-bold text-muted-foreground">
            The double space shows where the words break.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] lg:mx-0">
          <div className="absolute -left-8 -top-8 h-44 w-44 rounded-full bg-gold/25 blur-2xl" aria-hidden="true" />
          <div className="absolute -bottom-6 right-0 h-40 w-40 rounded-full bg-water/20 blur-2xl" aria-hidden="true" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border-4 border-paper bg-lily-light shadow-[0_40px_80px_-40px_rgba(28,63,49,0.6)]">
            <img
              src={HERO_IMAGE_URL}
              alt={HERO_IMAGE_ALT}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>

          <div
            className="absolute -top-5 right-8 rotate-[-3deg] rounded-3xl rounded-bl-md border-2 border-border/80 bg-paper px-4 py-2 font-display text-lg font-semibold text-pond-deep shadow-md"
            style={{ animation: "frog-bob 4.2s ease-in-out infinite", animationDelay: "-1.2s" }}
          >
            ribbit!
          </div>

          <FrogMascot className="absolute -bottom-10 -left-6 w-36 drop-shadow-xl sm:-left-10 sm:w-44" />
        </div>
      </div>
    </section>
  );
}

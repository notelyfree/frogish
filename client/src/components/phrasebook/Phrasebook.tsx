import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Copy } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SpeakButton } from "@/components/site/SpeakButton";
import { useSpeech } from "@/hooks/useSpeech";
import { copyToClipboard } from "@/lib/clipboard";
import { PHRASES, PHRASE_CATEGORIES, toSpeakable, type PhraseCategory } from "@/lib/frogish";
import { cn } from "@/lib/utils";

type Filter = PhraseCategory | "all";

const CATEGORY_STYLE: Record<PhraseCategory, string> = {
  greetings: "bg-gold/35 text-honey",
  manners: "bg-blossom/30 text-[#9a3357]",
  pond: "bg-lily/20 text-lily-dark",
  questions: "bg-water/20 text-[#1f6c80]",
  fun: "bg-berry/25 text-[#5c3a86]",
};

const CATEGORY_LABEL = Object.fromEntries(PHRASE_CATEGORIES.map((c) => [c.id, c.label])) as Record<
  PhraseCategory,
  string
>;

interface PhrasebookProps {
  onUsePhrase: (english: string) => void;
}

export function Phrasebook({ onUsePhrase }: PhrasebookProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const speech = useSpeech();

  // Forget which card was speaking once playback finishes or is cancelled.
  useEffect(() => {
    if (!speech.speaking) setSpeakingId(null);
  }, [speech.speaking]);

  // Stop reading when the list changes.
  useEffect(() => {
    speech.stop();
  }, [filter, speech.stop]);

  const toggleListen = (id: string, frogish: string) => {
    if (speakingId === id && speech.speaking) {
      speech.stop();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(id);
    speech.speak(toSpeakable(frogish));
  };

  const counts = useMemo(() => {
    const result = new Map<PhraseCategory, number>();
    for (const phrase of PHRASES) result.set(phrase.category, (result.get(phrase.category) ?? 0) + 1);
    return result;
  }, []);

  const visible = useMemo(
    () => (filter === "all" ? PHRASES : PHRASES.filter((phrase) => phrase.category === filter)),
    [filter]
  );

  const activeCategory = PHRASE_CATEGORIES.find((category) => category.id === filter);

  const handleCopy = async (english: string, frogish: string) => {
    const ok = await copyToClipboard(frogish);
    if (!ok) {
      toast.error("Couldn't copy automatically. Select the text and copy it manually.");
      return;
    }
    toast.success("Ribbit! Copied to your clipboard", { description: english });
  };

  const chipBase =
    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-extrabold transition";

  return (
    <section id="phrasebook" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Phrasebook"
            title="Pocket phrases for"
            highlight="pondside chats."
            sub="Tap any card to load it into the translator, or use the icons to hear it read aloud and copy its Frogish."
          />
          <div className="flex flex-wrap gap-2 lg:justify-end" role="tablist" aria-label="Phrase categories">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              onClick={() => setFilter("all")}
              className={cn(
                chipBase,
                filter === "all"
                  ? "border-lily bg-lily text-paper shadow-[0_10px_18px_-12px_rgba(47,115,67,0.9)]"
                  : "border-border bg-paper text-pond-green hover:border-lily/40 hover:bg-lily-light"
              )}
            >
              All
              <span className="text-xs opacity-80">{PHRASES.length}</span>
            </button>
            {PHRASE_CATEGORIES.map((category) => {
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category.id)}
                  className={cn(
                    chipBase,
                    active
                      ? "border-lily bg-lily text-paper shadow-[0_10px_18px_-12px_rgba(47,115,67,0.9)]"
                      : "border-border bg-paper text-pond-green hover:border-lily/40 hover:bg-lily-light"
                  )}
                >
                  {category.label}
                  <span className="text-xs opacity-80">{counts.get(category.id) ?? 0}</span>
                </button>
              );
            })}
          </div>
        </div>

        {activeCategory ? (
          <p className="mt-4 text-sm font-extrabold text-pond-green">{activeCategory.blurb}</p>
        ) : null}

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((phrase) => (
            <li
              key={phrase.id}
              className="paper-card group relative flex flex-col gap-4 p-5 transition duration-300 hover:-translate-y-1 hover:border-lily/40 hover:shadow-[0_26px_50px_-30px_rgba(28,63,49,0.6)]"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider",
                    CATEGORY_STYLE[phrase.category]
                  )}
                >
                  {CATEGORY_LABEL[phrase.category]}
                </span>
                <div className="relative z-10 flex items-center gap-1">
                  {speech.supported ? (
                    <SpeakButton
                      speaking={speakingId === phrase.id && speech.speaking}
                      onToggle={() => toggleListen(phrase.id, phrase.frogish)}
                      label={`Hear the Frogish for “${phrase.en}”`}
                      stopLabel={`Stop reading “${phrase.en}”`}
                    />
                  ) : null}
                  <button
                    type="button"
                    onClick={() => handleCopy(phrase.en, phrase.frogish)}
                    aria-label={`Copy the Frogish for “${phrase.en}”`}
                    title="Copy the Frogish"
                    className="inline-flex size-8 items-center justify-center rounded-full text-pond-green transition hover:bg-lily-light hover:text-pond-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lily/50"
                  >
                    <Copy className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="pointer-events-none flex flex-1 flex-col gap-3">
                <p className="font-display text-xl font-semibold leading-snug text-pond-deep">{phrase.en}</p>
                <p className="line-clamp-4 break-words rounded-2xl bg-lily-light/70 px-3.5 py-3 font-display text-[15px] font-medium leading-snug text-pond-green">
                  {phrase.frogish}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-extrabold text-lily-dark transition-all duration-300 group-hover:gap-3">
                  Load into translator <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </div>

              <button
                type="button"
                onClick={() => onUsePhrase(phrase.en)}
                aria-label={`Load “${phrase.en}” into the translator`}
                className="absolute inset-0 rounded-[1.75rem] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lily/30"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

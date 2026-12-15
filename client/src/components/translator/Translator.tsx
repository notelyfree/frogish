import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeftRight, ArrowUpDown, Check, Copy, Info, Shuffle, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { copyToClipboard } from "@/lib/clipboard";
import {
  SAMPLE_INPUTS,
  countFrogWords,
  fromFrogish,
  randomPhrase,
  textStats,
  toFrogish,
  toSpeakable,
} from "@/lib/frogish";
import { cn } from "@/lib/utils";
import { FrogMascot } from "@/components/site/FrogMascot";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SpeakButton } from "@/components/site/SpeakButton";
import { useSpeech } from "@/hooks/useSpeech";

export type TranslatorMode = "encode" | "decode";

interface TranslatorProps {
  input: string;
  mode: TranslatorMode;
  onInputChange: (value: string) => void;
  onModeChange: (mode: TranslatorMode) => void;
}

const HINTS: Record<TranslatorMode, string> = {
  encode:
    "Every letter becomes a frog-word. Words are split by double spaces, so keep them if you want to decode later.",
  decode:
    "Each frog-word is one letter. Separate frog-words with single spaces and words with double spaces. Unknown frog-words are left as typed.",
};

export function Translator({ input, mode, onInputChange, onModeChange }: TranslatorProps) {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number | null>(null);

  const output = useMemo(() => (mode === "encode" ? toFrogish(input) : fromFrogish(input)), [input, mode]);
  const stats = useMemo(() => textStats(input), [input]);
  const frogWords = useMemo(() => (mode === "encode" ? countFrogWords(output) : 0), [output, mode]);
  const spokenText = useMemo(() => (mode === "encode" ? toSpeakable(output) : output), [mode, output]);

  const speech = useSpeech();
  const speakingRef = useRef(false);
  useEffect(() => {
    speakingRef.current = speech.speaking;
  }, [speech.speaking]);
  // Stop reading as soon as the text or direction changes.
  useEffect(() => {
    if (speakingRef.current) speech.stop();
  }, [input, mode, speech.stop]);

  const toggleListen = useCallback(() => {
    if (speech.speaking) speech.stop();
    else speech.speak(spokenText);
  }, [speech.speaking, speech.stop, speech.speak, spokenText]);

  const sourceLabel = mode === "encode" ? "English" : "Frogish";
  const resultLabel = mode === "encode" ? "Frogish" : "English";
  const copyLabel = mode === "encode" ? "Copy Frogish" : "Copy English";

  useEffect(() => () => {
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
  }, []);

  const changeMode = useCallback(
    (next: TranslatorMode) => {
      if (next === mode) return;
      onModeChange(next);
      // Swap the text so the old result becomes the new source.
      if (output) onInputChange(output);
    },
    [mode, onModeChange, onInputChange, output]
  );

  const handleCopy = useCallback(async () => {
    if (!output) return;
    const ok = await copyToClipboard(output);
    if (!ok) {
      toast.error("Couldn't copy automatically. Select the text and copy it manually.");
      return;
    }
    setCopied(true);
    toast.success(mode === "encode" ? "Ribbit! Copied to your clipboard" : "Copied the English back", {
      description: output.length > 90 ? `${output.slice(0, 90).trimEnd()}…` : output,
    });
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  }, [output, mode]);

  const handleRandom = useCallback(() => {
    const phrase = randomPhrase();
    onModeChange("encode");
    onInputChange(phrase.en);
    toast("A random phrase hopped into the pond", { description: phrase.en });
  }, [onModeChange, onInputChange]);

  const handleClear = useCallback(() => onInputChange(""), [onInputChange]);

  return (
    <section id="translate" className="relative scroll-mt-24 pb-6 pt-4 sm:pb-10">
      <div className="container">
        <SectionHeading
          eyebrow="The translator"
          title="Type it."
          highlight="Watch it hop."
          sub="Frogish appears instantly as you type. No button needed."
        />

        <div className="paper-card relative mt-10 p-4 sm:p-6 lg:p-8">
          {/* toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Translation direction"
              className="flex rounded-full bg-muted/80 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "encode"}
                onClick={() => changeMode("encode")}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-extrabold transition sm:px-4",
                  mode === "encode" ? "bg-paper text-pond-deep shadow-sm" : "text-muted-foreground hover:text-pond-deep"
                )}
              >
                English → Frogish
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "decode"}
                onClick={() => changeMode("decode")}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-extrabold transition sm:px-4",
                  mode === "decode" ? "bg-paper text-pond-deep shadow-sm" : "text-muted-foreground hover:text-pond-deep"
                )}
              >
                Frogish → English
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <Button variant="ghost" size="sm" onClick={handleRandom} className="rounded-full font-extrabold text-pond-green hover:bg-lily-light">
                <Shuffle className="size-4" aria-hidden="true" />
                Surprise me
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                disabled={!input}
                className="rounded-full font-extrabold text-pond-green hover:bg-lily-light"
              >
                <Trash2 className="size-4" aria-hidden="true" />
                Clear
              </Button>
            </div>
          </div>

          {/* panes */}
          <div className="mt-5 grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
            <label
              htmlFor="translate-input"
              className="flex flex-col rounded-[1.6rem] border border-border/80 bg-paper p-4 transition focus-within:border-lily/60 focus-within:ring-4 focus-within:ring-lily/10 sm:p-5"
            >
              <span className="flex items-center justify-between gap-3 pb-3">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-pond-green">{sourceLabel}</span>
                <span className="text-xs font-bold text-muted-foreground">
                  {stats.words} {stats.words === 1 ? "word" : "words"} · {stats.letters}{" "}
                  {stats.letters === 1 ? "letter" : "letters"}
                </span>
              </span>
              <textarea
                id="translate-input"
                value={input}
                onChange={(event) => onInputChange(event.target.value)}
                onKeyDown={(event) => {
                  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                    event.preventDefault();
                    void handleCopy();
                  }
                }}
                placeholder={
                  mode === "encode" ? "Type something like “Hello, world!”" : "Paste Frogish like “Tibi evan ur ur ot”"
                }
                spellCheck={false}
                className="min-h-[200px] flex-1 resize-none bg-transparent text-lg font-medium leading-relaxed text-pond-deep outline-none placeholder:text-muted-foreground/70"
              />
            </label>

            <div className="flex items-center justify-center lg:px-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Swap translation direction"
                title="Swap direction"
                onClick={() => changeMode(mode === "encode" ? "decode" : "encode")}
                className="size-12 rounded-full border-2 border-lily/30 bg-paper text-lily-dark shadow-md transition hover:bg-lily-light hover:text-pond-deep"
              >
                <ArrowLeftRight className="hidden size-5 lg:block" aria-hidden="true" />
                <ArrowUpDown className="size-5 lg:hidden" aria-hidden="true" />
              </Button>
            </div>

            <div
              className={cn(
                "relative flex flex-col rounded-[1.6rem] border p-4 sm:p-5",
                mode === "encode" ? "border-lily/25 bg-lily-light/70" : "border-water/25 bg-water-light/80"
              )}
            >
              <div className="flex items-center justify-between gap-3 pb-3">
                <span
                  className={cn(
                    "text-xs font-extrabold uppercase tracking-[0.2em]",
                    mode === "encode" ? "text-pond-green" : "text-[#1f6c80]"
                  )}
                >
                  {resultLabel}
                </span>
                <span className="text-xs font-bold text-muted-foreground">
                  {mode === "encode" && output ? `${frogWords} frog-words` : ""}
                </span>
              </div>

              {output ? (
                <p className="flex-1 whitespace-pre-wrap break-words font-display text-xl font-medium leading-relaxed text-pond-deep">
                  {output}
                </p>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center gap-1 py-8 text-center">
                  <FrogMascot className="w-28 opacity-95" />
                  <p className="text-sm font-extrabold text-pond-green">
                    {mode === "encode" ? "Your frog-speak appears here as you type." : "Your English appears here as you decode."}
                  </p>
                  <p className="text-xs font-bold text-muted-foreground">
                    {mode === "encode" ? "Start typing above to hear the pond." : "Paste some Frogish above to decode it."}
                  </p>
                </div>
              )}

              <div className="relative mt-4 flex w-full flex-col gap-2 sm:flex-row sm:justify-end">
                {copied ? (
                  <div
                    role="status"
                    className="animate-pop-in absolute -top-9 right-2 rounded-2xl rounded-br-sm bg-pond-deep px-3 py-1.5 text-xs font-extrabold text-cream shadow-md"
                  >
                    Ribbit! Copied.
                  </div>
                ) : null}
                {speech.supported ? (
                  <SpeakButton
                    size="lg"
                    speaking={speech.speaking}
                    disabled={!output}
                    onToggle={toggleListen}
                    label={mode === "encode" ? "Listen to the Frogish" : "Listen to the English"}
                    stopLabel="Stop reading aloud"
                  />
                ) : null}
                <Button
                  type="button"
                  size="lg"
                  onClick={handleCopy}
                  disabled={!output}
                  className="h-12 w-full rounded-full px-6 text-base font-extrabold shadow-[0_12px_22px_-12px_rgba(47,115,67,0.9)] transition hover:-translate-y-0.5 sm:w-auto"
                >
                  {copied ? <Check className="size-5" aria-hidden="true" /> : <Copy className="size-5" aria-hidden="true" />}
                  {copied ? "Copied!" : copyLabel}
                </Button>
                <span role="status" className="sr-only">
                  {speech.speaking ? `Reading the ${resultLabel.toLowerCase()} aloud` : ""}
                </span>
              </div>
            </div>
          </div>

          {/* samples + hint */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-extrabold text-muted-foreground">Try:</span>
              {SAMPLE_INPUTS.map((sample) => (
                <button key={sample} type="button" className="chip" onClick={() => onInputChange(sample)}>
                  {sample}
                </button>
              ))}
            </div>
            <p className="flex items-start gap-2 text-xs font-semibold text-muted-foreground sm:text-sm lg:max-w-md">
              <Info className="mt-0.5 size-4 shrink-0 text-lily" aria-hidden="true" />
              <span>
                {HINTS[mode]}{" "}
                {speech.supported ? "Tap Listen to hear it read aloud." : null}{" "}
                <span className="hidden sm:inline">Press Ctrl/⌘ + Enter to copy.</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

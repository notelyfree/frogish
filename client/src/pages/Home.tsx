import { useCallback, useState } from "react";
import { toast } from "sonner";
import { AlphabetGuide } from "@/components/alphabet/AlphabetGuide";
import { Phrasebook } from "@/components/phrasebook/Phrasebook";
import { Hero } from "@/components/site/Hero";
import { HowItWorks } from "@/components/site/HowItWorks";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Translator, type TranslatorMode } from "@/components/translator/Translator";

export default function Home() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<TranslatorMode>("encode");

  const handleUsePhrase = useCallback((english: string) => {
    setMode("encode");
    setInput(english);
    toast.success("Phrase loaded into the translator", { description: english });

    window.requestAnimationFrame(() => {
      document.getElementById("translate")?.scrollIntoView({ behavior: "smooth", block: "start" });
      const field = document.getElementById("translate-input") as HTMLTextAreaElement | null;
      field?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip">
      <SiteHeader />
      <main>
        <Hero />
        <Translator input={input} mode={mode} onInputChange={setInput} onModeChange={setMode} />
        <HowItWorks />
        <Phrasebook onUsePhrase={handleUsePhrase} />
        <AlphabetGuide />
      </main>
      <SiteFooter />
    </div>
  );
}

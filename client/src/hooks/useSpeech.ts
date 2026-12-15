import { useCallback, useEffect, useRef, useState } from "react";

export interface UseSpeechOptions {
  /** BCP-47 language tag used when no installed voice is available. */
  lang?: string;
  /** Speech speed. Slightly slow keeps every frog-word clear. */
  rate?: number;
  pitch?: number;
}

function isSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function"
  );
}

function pickVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return (
    voices.find((v) => /^en[-_]US/i.test(v.lang) && /female|samantha|zira|aria|google|microsoft/i.test(v.name)) ??
    voices.find((v) => /^en[-_]US/i.test(v.lang)) ??
    voices.find((v) => /^en[-_]/i.test(v.lang)) ??
    null
  );
}

/**
 * Read text aloud with the browser's built-in speech synthesis.
 * `speak()` replaces anything that is already being spoken.
 */
export function useSpeech({ lang = "en-US", rate = 0.95, pitch = 1 }: UseSpeechOptions = {}) {
  const [supported] = useState(isSupported);
  const [speaking, setSpeaking] = useState(false);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const startTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const refreshVoice = () => {
      voiceRef.current = pickVoice(synth.getVoices());
    };
    refreshVoice();
    // Chrome loads the voice list asynchronously.
    synth.addEventListener("voiceschanged", refreshVoice);
    return () => synth.removeEventListener("voiceschanged", refreshVoice);
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    if (startTimer.current !== null) {
      window.clearTimeout(startTimer.current);
      startTimer.current = null;
    }
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback(
    (text: string) => {
      if (!supported) return;
      const trimmed = text.trim();
      if (!trimmed) return;

      const synth = window.speechSynthesis;
      if (startTimer.current !== null) window.clearTimeout(startTimer.current);
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(trimmed);
      const voice = voiceRef.current;
      utterance.lang = voice?.lang ?? lang;
      if (voice) utterance.voice = voice;
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);

      // Show the speaking state right away; real playback starts a beat later.
      setSpeaking(true);
      // Chrome ignores speak() issued in the same task as cancel(), so defer it.
      startTimer.current = window.setTimeout(() => {
        startTimer.current = null;
        synth.speak(utterance);
      }, 40);
    },
    [supported, lang, rate, pitch]
  );

  useEffect(() => {
    if (!supported) return;
    return () => window.speechSynthesis.cancel();
  }, [supported]);

  return { supported, speaking, speak, stop };
}

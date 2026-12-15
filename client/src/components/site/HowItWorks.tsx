import { Copy, Keyboard, Sparkles } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  {
    number: "1",
    icon: Keyboard,
    title: "Type in English",
    body: "Anything you write turns into Frogish as you type. Letters, spaces and punctuation all keep their place.",
  },
  {
    number: "2",
    icon: Sparkles,
    title: "Letters hop into frog-words",
    body: "a is tib, h is tibi, q is bbq (beebeeq). Capitals get capital frog-words, and Steve and Theodore are names, so they are always big.",
  },
  {
    number: "3",
    icon: Copy,
    title: "Copy, listen, ribbit",
    body: "Press Listen to hear it read aloud (q sounds like “beebeeq”), or copy the Frogish and send it to a friend. Keep the double spaces so they can decode it back.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="container">
        <SectionHeading
          eyebrow="How Frogish works"
          title="Three little hops"
          highlight="to frog-speak."
        />

        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.number} className="paper-card hover-hop relative flex flex-col gap-4 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-full bg-gold font-display text-lg font-semibold text-pond-deep shadow-[inset_0_-3px_0_rgba(138,90,0,0.2)]">
                  {step.number}
                </span>
                <span className="grid size-11 place-items-center rounded-2xl bg-lily-light text-lily-dark">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
              </div>
              <h3 className="text-xl font-semibold text-pond-deep">{step.title}</h3>
              <p className="text-[15px] font-semibold leading-relaxed text-pond">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

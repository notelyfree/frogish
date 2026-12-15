import { RippleMark } from "./RippleMark";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  sub?: string;
}

export function SectionHeading({ eyebrow, title, highlight, sub }: SectionHeadingProps) {
  return (
    <div className="relative max-w-2xl">
      <RippleMark className="pointer-events-none absolute -left-12 -top-10 -z-0 w-28 text-water" />
      <span className="eyebrow relative">{eyebrow}</span>
      <h2 className="relative mt-4 text-3xl font-semibold leading-[1.08] text-pond-deep sm:text-[2.6rem]">
        {title} {highlight ? <span className="text-lily-dark">{highlight}</span> : null}
      </h2>
      {sub ? <p className="relative mt-3 text-lg font-medium leading-relaxed text-pond">{sub}</p> : null}
    </div>
  );
}

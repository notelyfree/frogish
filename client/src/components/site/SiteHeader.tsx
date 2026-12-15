import { FrogMark } from "./FrogMark";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#translate", label: "Translate", className: "hidden sm:inline-flex" },
  { href: "#phrasebook", label: "Phrasebook" },
  { href: "#alphabet", label: "Alphabet" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-lily/15 bg-cream/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-3">
        <a
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="Frogish Translator home"
        >
          <FrogMark className="size-10 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105" />
          <span className="hidden font-display text-[1.4rem] font-semibold leading-none tracking-tight text-pond-deep min-[420px]:inline sm:text-[1.65rem]">
            frog<span className="text-lily-dark">ish</span>
          </span>
        </a>
        <nav aria-label="Sections" className="flex items-center gap-0.5 text-[13px] sm:gap-1 sm:text-sm">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-2.5 py-2 font-extrabold text-pond-green transition-colors hover:bg-lily-light hover:text-pond-deep sm:px-4",
                item.className
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

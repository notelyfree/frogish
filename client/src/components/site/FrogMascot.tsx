import { cn } from "@/lib/utils";

interface FrogMascotProps {
  className?: string;
  /** Disable the idle bob (e.g. when the mascot is already inside an animated parent). */
  still?: boolean;
}

/**
 * The pond's mascot: a friendly frog sitting on a lily pad.
 * The body bobs gently and the eyes blink every few seconds (pure CSS).
 */
export function FrogMascot({ className, still = false }: FrogMascotProps) {
  return (
    <div className={cn("pointer-events-none select-none", !still && "frog-bob", className)}>
      <svg viewBox="0 0 260 210" className="h-auto w-full" role="img" aria-label="A cute frog on a lily pad">
        {/* ripples */}
        <ellipse cx="130" cy="180" rx="124" ry="17" fill="none" stroke="#2f93ab" strokeWidth="2.5" opacity=".22" />
        <ellipse cx="130" cy="180" rx="100" ry="12" fill="none" stroke="#2f93ab" strokeWidth="2" opacity=".32" />

        {/* lily pad shadow + pad */}
        <path d="M130 156 L70 185.4 A104 36 0 1 1 190 185.4 Z" fill="#2f7343" opacity=".55" />
        <path d="M130 150 L70 179.4 A104 36 0 1 1 190 179.4 Z" fill="#4c9f63" />
        <path
          d="M130 150 L80 128 M130 150 L130 116 M130 150 L180 128 M130 150 L196 160"
          stroke="#6fbb80"
          strokeWidth="3"
          strokeLinecap="round"
          opacity=".55"
        />
        <path d="M46 160 A104 36 0 0 1 214 160" fill="none" stroke="#7cc98b" strokeWidth="2.5" strokeLinecap="round" opacity=".45" />

        {/* back feet */}
        <ellipse cx="96" cy="146" rx="17" ry="9.5" fill="#5fa84a" transform="rotate(-8 96 146)" />
        <ellipse cx="164" cy="146" rx="17" ry="9.5" fill="#5fa84a" transform="rotate(8 164 146)" />

        {/* body */}
        <ellipse cx="130" cy="112" rx="46" ry="42" fill="#82bf5c" />
        <ellipse cx="130" cy="128" rx="27" ry="22" fill="#cfe8a4" opacity=".92" />

        {/* eye bumps */}
        <circle cx="108" cy="74" r="21" fill="#82bf5c" />
        <circle cx="152" cy="74" r="21" fill="#82bf5c" />
        <circle cx="108" cy="76" r="14.5" fill="#fffdf4" />
        <circle cx="152" cy="76" r="14.5" fill="#fffdf4" />
        <circle cx="108" cy="79" r="7.5" fill="#1b2a22" />
        <circle cx="152" cy="79" r="7.5" fill="#1b2a22" />
        <circle cx="105" cy="75.5" r="2.6" fill="#fffdf4" />
        <circle cx="149" cy="75.5" r="2.6" fill="#fffdf4" />

        {/* eyelids (blink) */}
        <circle className="frog-lid" cx="108" cy="76" r="15" fill="#82bf5c" />
        <circle className="frog-lid" cx="152" cy="76" r="15" fill="#82bf5c" />

        {/* face */}
        <circle cx="122" cy="96" r="2" fill="#3c6b47" opacity=".55" />
        <circle cx="138" cy="96" r="2" fill="#3c6b47" opacity=".55" />
        <path
          d="M106 104 Q130 124 154 104"
          fill="none"
          stroke="#2f5e3c"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="96" cy="108" r="7" fill="#f29db9" opacity=".5" />
        <circle cx="164" cy="108" r="7" fill="#f29db9" opacity=".5" />

        {/* front feet */}
        <ellipse cx="100" cy="140" rx="12" ry="7" fill="#5fa84a" />
        <ellipse cx="160" cy="140" rx="12" ry="7" fill="#5fa84a" />
      </svg>
    </div>
  );
}

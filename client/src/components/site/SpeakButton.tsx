import { Square, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SpeakButtonProps {
  speaking: boolean;
  disabled?: boolean;
  onToggle: () => void;
  /** Accessible label while idle. */
  label: string;
  /** Accessible label while speaking. */
  stopLabel: string;
  /** "lg" is a pill with visible text; "sm" is an icon-only round button. */
  size?: "sm" | "lg";
}

export function SpeakButton({
  speaking,
  disabled = false,
  onToggle,
  label,
  stopLabel,
  size = "sm",
}: SpeakButtonProps) {
  const large = size === "lg";
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      aria-pressed={speaking}
      aria-label={speaking ? stopLabel : label}
      title={speaking ? stopLabel : label}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-extrabold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lily/50 disabled:pointer-events-none disabled:opacity-50",
        large ? "h-12 flex-1 px-5 text-base sm:flex-none" : "size-8",
        speaking
          ? "bg-pond-deep text-cream shadow-[0_10px_18px_-12px_rgba(28,63,49,0.9)]"
          : "border-2 border-lily/30 bg-paper text-pond-green hover:bg-lily-light hover:text-pond-deep"
      )}
    >
      {speaking ? (
        <Square className={cn("fill-current", large ? "size-4" : "size-3.5")} aria-hidden="true" />
      ) : (
        <Volume2 className={large ? "size-5" : "size-4"} aria-hidden="true" />
      )}
      {large ? speaking ? "Stop" : "Listen" : <span className="sr-only">{speaking ? "Stop" : "Listen"}</span>}
    </button>
  );
}

import { cn } from "../../lib/cn";

export default function Logo({ className, showText = true, light = false }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-soft">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
          <path
            d="M5 7h14M5 12h9M5 17h12"
            stroke="#fbbf24"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="17" cy="17" r="1.6" fill="#fff" />
        </svg>
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-lg font-extrabold tracking-tight",
              light ? "text-white" : "text-ink-900",
            )}
          >
            GT Enterprises
          </span>
          <span
            className={cn(
              "text-[10px] font-semibold uppercase tracking-[0.18em]",
              light ? "text-brand-200" : "text-ink-400",
            )}
          >
            Distribution Co.
          </span>
        </span>
      )}
    </span>
  );
}

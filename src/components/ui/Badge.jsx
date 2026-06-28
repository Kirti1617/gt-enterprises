import { cn } from "../../lib/cn";

const tones = {
  brand: "bg-brand-50 text-brand-700 ring-brand-200",
  accent: "bg-accent-500/10 text-accent-600 ring-accent-500/30",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  warning: "bg-amber-50 text-amber-700 ring-amber-200",
  neutral: "bg-ink-100 text-ink-600 ring-ink-200",
};

export default function Badge({ tone = "brand", className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

import { cn } from "../../lib/cn";

export default function Card({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-ink-200/70 bg-white shadow-soft",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

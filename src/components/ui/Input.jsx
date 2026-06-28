import { cn } from "../../lib/cn";

export default function Input({
  label,
  id,
  type = "text",
  icon: Icon,
  error,
  hint,
  className,
  ...props
}) {
  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-ink-700"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-ink-400"
            aria-hidden="true"
          />
        )}
        <input
          id={id}
          type={type}
          className={cn(
            "h-11 w-full rounded-xl border bg-white text-sm text-ink-900 placeholder:text-ink-400",
            "transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/40",
            Icon ? "pl-11 pr-3.5" : "px-3.5",
            error
              ? "border-red-400 focus:border-red-500"
              : "border-ink-200 focus:border-brand-500",
          )}
          {...props}
        />
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-500">{hint}</p>
      ) : null}
    </div>
  );
}

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Card from "./Card";
import { cn } from "../../lib/cn";

export default function StatCard({ label, value, delta, trend = "up", icon: Icon }) {
  const positive = trend === "up";
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-ink-500">{label}</p>
          <p className="mt-2 font-display text-2xl font-bold text-ink-900">
            {value}
          </p>
        </div>
        {Icon && (
          <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
            <Icon className="size-5" />
          </span>
        )}
      </div>
      {delta && (
        <div className="mt-4 flex items-center gap-1.5 text-sm">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold",
              positive
                ? "bg-emerald-50 text-emerald-700"
                : "bg-red-50 text-red-600",
            )}
          >
            {positive ? (
              <ArrowUpRight className="size-3.5" />
            ) : (
              <ArrowDownRight className="size-3.5" />
            )}
            {delta}
          </span>
          <span className="text-ink-400">vs last month</span>
        </div>
      )}
    </Card>
  );
}

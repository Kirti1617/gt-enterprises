import {
  Truck,
  Plus,
  Download,
  MapPin,
  ArrowRight,
} from "lucide-react";
import StatCard from "../../components/ui/StatCard";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import {
  DASHBOARD_STATS,
  RECENT_ACTIVITY,
  HUB_PERFORMANCE,
} from "../../data/dashboard";

const STATUS_TONE = {
  Delivered: "success",
  "In Transit": "brand",
  Processing: "neutral",
  Delayed: "warning",
};

export default function Overview() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink-900">
            Welcome back, Jane 👋
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            Here's what's happening across your distribution network today.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">
            <Download className="size-4" /> Export
          </Button>
          <Button size="sm">
            <Plus className="size-4" /> New shipment
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DASHBOARD_STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Main grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent activity */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-ink-200 px-5 py-4">
            <h2 className="font-display text-base font-bold text-ink-900">
              Recent shipments
            </h2>
            <button className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
              View all <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-ink-400">
                  <th className="px-5 py-3 font-semibold">Shipment</th>
                  <th className="px-5 py-3 font-semibold">Partner</th>
                  <th className="px-5 py-3 font-semibold">Destination</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 font-semibold">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {RECENT_ACTIVITY.map((row) => (
                  <tr key={row.id} className="hover:bg-ink-50/60">
                    <td className="px-5 py-3.5 font-medium text-ink-900">
                      {row.id}
                    </td>
                    <td className="px-5 py-3.5 text-ink-600">{row.partner}</td>
                    <td className="px-5 py-3.5 text-ink-600">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-3.5 text-ink-400" />
                        {row.city}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge tone={STATUS_TONE[row.status] || "neutral"}>
                        {row.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-ink-400">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Hub performance */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-ink-900">
              Hub performance
            </h2>
            <span className="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand-600">
              <Truck className="size-4" />
            </span>
          </div>
          <p className="mt-1 text-sm text-ink-500">
            On-time rate by regional hub
          </p>
          <div className="mt-6 space-y-5">
            {HUB_PERFORMANCE.map((hub) => (
              <div key={hub.hub}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium text-ink-700">{hub.hub}</span>
                  <span className="font-semibold text-ink-900">
                    {hub.value}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-ink-100">
                  <div
                    className="h-2.5 rounded-full bg-gradient-to-r from-brand-500 to-brand-700"
                    style={{ width: `${hub.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Reserved-modules notice */}
      <Card className="border-dashed bg-ink-50/60 p-6 text-center">
        <p className="text-sm text-ink-500">
          Inventory, Purchase, Sales, Reports, and Analytics modules are coming
          in upcoming phases. This build covers the foundation, marketing site,
          authentication, dashboard shell, and account pages.
        </p>
      </Card>
    </div>
  );
}

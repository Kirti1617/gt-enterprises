import { useState } from "react";
import { User, Bell, Shield, CreditCard, Palette } from "lucide-react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Toggle from "../../components/ui/Toggle";
import { cn } from "../../lib/cn";

const TABS = [
  { id: "account", label: "Account", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "billing", label: "Billing", icon: CreditCard },
];

export default function Settings() {
  const [tab, setTab] = useState("account");
  const [prefs, setPrefs] = useState({
    shipmentUpdates: true,
    weeklyDigest: true,
    productNews: false,
    twoFactor: false,
    compactMode: false,
  });

  const set = (key) => (val) => setPrefs((p) => ({ ...p, [key]: val }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink-900">
          Settings
        </h1>
        <p className="mt-1 text-sm text-ink-500">
          Manage your account preferences and configuration.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        {/* Tabs */}
        <nav className="flex gap-1 overflow-x-auto lg:flex-col">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                tab === t.id
                  ? "bg-brand-50 text-brand-700"
                  : "text-ink-600 hover:bg-ink-100",
              )}
            >
              <t.icon className="size-4" />
              {t.label}
            </button>
          ))}
        </nav>

        {/* Panel */}
        <div className="space-y-6">
          {tab === "account" && (
            <Card className="p-6">
              <h2 className="font-display text-base font-bold text-ink-900">
                Account details
              </h2>
              <form
                className="mt-5 grid gap-5 sm:grid-cols-2"
                onSubmit={(e) => e.preventDefault()}
              >
                <Input id="username" label="Username" defaultValue="janedoe" />
                <Input
                  id="email"
                  type="email"
                  label="Email"
                  defaultValue="jane.doe@acme.com"
                />
                <Input
                  id="language"
                  label="Language"
                  defaultValue="English (US)"
                />
                <Input id="tz" label="Timezone" defaultValue="GMT+05:30" />
                <div className="sm:col-span-2">
                  <Button type="submit">Save changes</Button>
                </div>
              </form>
            </Card>
          )}

          {tab === "notifications" && (
            <Card className="space-y-5 p-6">
              <h2 className="font-display text-base font-bold text-ink-900">
                Notification preferences
              </h2>
              <Toggle
                label="Shipment updates"
                description="Get notified when a shipment changes status."
                checked={prefs.shipmentUpdates}
                onChange={set("shipmentUpdates")}
              />
              <Toggle
                label="Weekly digest"
                description="A summary of your network performance every Monday."
                checked={prefs.weeklyDigest}
                onChange={set("weeklyDigest")}
              />
              <Toggle
                label="Product news"
                description="Occasional updates about new GT Enterprises features."
                checked={prefs.productNews}
                onChange={set("productNews")}
              />
            </Card>
          )}

          {tab === "security" && (
            <Card className="space-y-5 p-6">
              <h2 className="font-display text-base font-bold text-ink-900">
                Security
              </h2>
              <Toggle
                label="Two-factor authentication"
                description="Add an extra layer of security to your account."
                checked={prefs.twoFactor}
                onChange={set("twoFactor")}
              />
              <div className="border-t border-ink-200 pt-5">
                <h3 className="text-sm font-semibold text-ink-800">
                  Change password
                </h3>
                <form
                  className="mt-4 grid gap-4 sm:grid-cols-2"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <Input
                    id="current"
                    type="password"
                    label="Current password"
                    placeholder="••••••••"
                  />
                  <div className="hidden sm:block" />
                  <Input
                    id="new"
                    type="password"
                    label="New password"
                    placeholder="••••••••"
                  />
                  <Input
                    id="confirm"
                    type="password"
                    label="Confirm password"
                    placeholder="••••••••"
                  />
                  <div className="sm:col-span-2">
                    <Button type="submit">Update password</Button>
                  </div>
                </form>
              </div>
            </Card>
          )}

          {tab === "appearance" && (
            <Card className="space-y-5 p-6">
              <h2 className="font-display text-base font-bold text-ink-900">
                Appearance
              </h2>
              <Toggle
                label="Compact mode"
                description="Reduce spacing for a denser layout."
                checked={prefs.compactMode}
                onChange={set("compactMode")}
              />
              <div className="border-t border-ink-200 pt-5">
                <p className="text-sm font-medium text-ink-800">Accent color</p>
                <div className="mt-3 flex gap-3">
                  {[
                    "bg-brand-600",
                    "bg-emerald-600",
                    "bg-rose-600",
                    "bg-amber-500",
                    "bg-sky-600",
                  ].map((c, i) => (
                    <button
                      key={c}
                      className={cn(
                        "size-9 rounded-full ring-2 ring-offset-2",
                        c,
                        i === 0 ? "ring-ink-900" : "ring-transparent",
                      )}
                      aria-label={`Accent ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </Card>
          )}

          {tab === "billing" && (
            <Card className="p-6">
              <h2 className="font-display text-base font-bold text-ink-900">
                Billing
              </h2>
              <div className="mt-5 flex items-center justify-between rounded-xl border border-ink-200 bg-ink-50/60 p-5">
                <div>
                  <p className="font-semibold text-ink-900">Pro plan</p>
                  <p className="text-sm text-ink-500">
                    $99 / month · renews on Jul 1, 2026
                  </p>
                </div>
                <Button variant="secondary" size="sm">
                  Manage plan
                </Button>
              </div>
              <p className="mt-4 text-sm text-ink-500">
                Billing is a frontend demo and not connected to a payment
                provider.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

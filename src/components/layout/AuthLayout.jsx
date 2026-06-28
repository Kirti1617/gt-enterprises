import { Link } from "react-router-dom";
import { ShieldCheck, Truck, BarChart3 } from "lucide-react";
import Logo from "../ui/Logo";

const HIGHLIGHTS = [
  { icon: Truck, text: "Track every shipment in real time" },
  { icon: BarChart3, text: "One dashboard for your whole network" },
  { icon: ShieldCheck, text: "Bank-grade security & 99.4% uptime" },
];

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-ink-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-brand-500/30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 size-80 rounded-full bg-accent-500/20 blur-3xl"
          aria-hidden="true"
        />
        <Link to="/" className="relative z-10">
          <Logo light />
        </Link>

        <div className="relative z-10 max-w-md">
          <h2 className="font-display text-3xl font-bold leading-tight">
            The distribution network that scales with you.
          </h2>
          <p className="mt-4 text-brand-100">
            Join 450+ retail partners who trust GT Enterprises to move their
            products — reliably, transparently, at scale.
          </p>
          <ul className="mt-8 space-y-4">
            {HIGHLIGHTS.map((h) => (
              <li key={h.text} className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-white/10 backdrop-blur">
                  <h.icon className="size-5 text-accent-400" />
                </span>
                <span className="text-sm text-brand-50">{h.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-sm text-brand-200">
          © {new Date().getFullYear()} GT Enterprises. All rights reserved.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between p-6 lg:hidden">
          <Link to="/">
            <Logo />
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
              {title}
            </h1>
            {subtitle && <p className="mt-2 text-ink-500">{subtitle}</p>}
            <div className="mt-8">{children}</div>
            {footer && (
              <p className="mt-8 text-center text-sm text-ink-500">{footer}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

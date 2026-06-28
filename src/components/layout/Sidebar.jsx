import { NavLink } from "react-router-dom";
import { X, Sparkles } from "lucide-react";
import Logo from "../ui/Logo";
import { SIDEBAR_NAV } from "../../data/dashboard";
import { cn } from "../../lib/cn";

function NavItem({ item, onNavigate }) {
  if (item.soon) {
    return (
      <span className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink-400">
        <span className="flex items-center gap-3">
          <item.icon className="size-5" />
          {item.label}
        </span>
        <span className="rounded-full bg-ink-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink-400">
          Soon
        </span>
      </span>
    );
  }

  return (
    <NavLink
      to={item.to}
      end={item.to === "/app"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
          isActive
            ? "bg-brand-600 text-white shadow-soft"
            : "text-ink-600 hover:bg-ink-100 hover:text-ink-900",
        )
      }
    >
      <item.icon className="size-5" />
      {item.label}
    </NavLink>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-ink-950/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-ink-200 bg-white transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-ink-200 px-5">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 place-items-center rounded-lg text-ink-500 hover:bg-ink-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {SIDEBAR_NAV.map((group) => (
            <div key={group.section}>
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                {group.section}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavItem key={item.label} item={item} onNavigate={onClose} />
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4">
          <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-4 text-white">
            <Sparkles className="size-5 text-accent-400" />
            <p className="mt-2 text-sm font-semibold">Upgrade to Pro</p>
            <p className="mt-1 text-xs text-brand-100">
              Unlock advanced routing and priority support.
            </p>
            <button className="mt-3 w-full rounded-lg bg-white/15 py-2 text-xs font-semibold backdrop-blur transition-colors hover:bg-white/25">
              Learn more
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

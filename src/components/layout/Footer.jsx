import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "../ui/Logo";
import { CONTACT } from "../../data/site";

const COLUMNS = [
  {
    title: "Company",
    links: ["About", "Careers", "Newsroom", "Partners"],
  },
  {
    title: "Services",
    links: ["Warehousing", "Distribution", "Fulfilment", "Returns"],
  },
  {
    title: "Resources",
    links: ["Help Center", "Case Studies", "API Docs", "Status"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-950 text-ink-300">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-400">
              Modern distribution infrastructure that moves products from
              warehouse to doorstep — reliably, transparently, at scale.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <p className="flex items-center gap-2.5">
                <Mail className="size-4 text-brand-400" /> {CONTACT.email}
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="size-4 text-brand-400" /> {CONTACT.phone}
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="size-4 text-brand-400" /> {CONTACT.address}
              </p>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-ink-400 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-ink-400 sm:flex-row">
          <p>© {new Date().getFullYear()} GT Enterprises. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <Link to="/login" className="hover:text-white">
              Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

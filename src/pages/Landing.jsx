import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Play,
  Truck,
  Package,
  MapPin,
  Star,
  Mail,
  Phone,
} from "lucide-react";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card from "../components/ui/Card";
import SectionHeading from "../components/ui/SectionHeading";
import Input from "../components/ui/Input";
import {
  SERVICES,
  FEATURES,
  STATS,
  STEPS,
  TESTIMONIALS,
  CONTACT,
} from "../data/site";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-brand-50/80 via-white to-white pt-32 pb-20 sm:pt-40"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 size-[36rem] rounded-full bg-brand-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-40 -left-24 size-[28rem] rounded-full bg-accent-400/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-px mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div className="animate-fade-up">
          <Badge tone="accent">
            <Star className="size-3.5 fill-accent-500" /> Trusted by 450+ retail
            partners
          </Badge>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            Distribution,
            <span className="text-gradient"> delivered.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500">
            GT Enterprises moves your products from warehouse to doorstep across
            120+ cities — with real-time tracking, smart routing, and a fleet
            that never sleeps.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/register" size="lg">
              Start distributing <ArrowRight className="size-5" />
            </Button>
            <Button variant="secondary" size="lg" as="a" href="#services">
              <Play className="size-4" /> See how it works
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-600">
            {["No setup fees", "Cancel anytime", "24/7 control tower"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-emerald-500" /> {item}
                </li>
              ),
            )}
          </ul>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <Card className="relative z-10 overflow-hidden p-6 shadow-glow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-600 text-white">
                  <Truck className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">
                    Live shipment
                  </p>
                  <p className="text-xs text-ink-500">SHP-90412 · FreshKart</p>
                </div>
              </div>
              <Badge tone="success">On time</Badge>
            </div>

            <div className="mt-6 space-y-4">
              {[
                { city: "North Hub", done: true },
                { city: "Sorting Center", done: true },
                { city: "Out for delivery", done: false },
              ].map((step) => (
                <div key={step.city} className="flex items-center gap-3">
                  <span
                    className={
                      step.done
                        ? "grid size-7 place-items-center rounded-full bg-emerald-500 text-white"
                        : "grid size-7 place-items-center rounded-full bg-brand-100 text-brand-600"
                    }
                  >
                    {step.done ? (
                      <CheckCircle2 className="size-4" />
                    ) : (
                      <MapPin className="size-4" />
                    )}
                  </span>
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-ink-100">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700"
                        style={{ width: step.done ? "100%" : "55%" }}
                      />
                    </div>
                  </div>
                  <span className="w-28 text-right text-xs font-medium text-ink-500">
                    {step.city}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-ink-50 p-4">
                <p className="text-xs text-ink-500">ETA</p>
                <p className="mt-1 font-display text-xl font-bold text-ink-900">
                  18 min
                </p>
              </div>
              <div className="rounded-xl bg-ink-50 p-4">
                <p className="text-xs text-ink-500">Distance</p>
                <p className="mt-1 font-display text-xl font-bold text-ink-900">
                  4.2 km
                </p>
              </div>
            </div>
          </Card>

          <div className="absolute -bottom-6 -left-6 z-20 hidden animate-float rounded-2xl border border-ink-200/70 bg-white p-4 shadow-soft sm:block">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-accent-500/15 text-accent-600">
                <Package className="size-5" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-ink-900">
                  8.5M
                </p>
                <p className="text-xs text-ink-500">parcels / year</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="border-y border-ink-200 bg-white">
      <div className="container-px mx-auto grid max-w-7xl grid-cols-2 gap-6 py-10 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium text-ink-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What we do"
          title="End-to-end distribution, under one roof"
          description="From the first pallet to the final mile, GT Enterprises handles the moving parts so you can focus on growing your brand."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <Card
              key={service.title}
              className="group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <service.icon className="size-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-ink-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {service.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-ink-50/70 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How it works"
          title="Up and running in four simple steps"
          description="A streamlined onboarding that gets your products into our network — and into customers' hands — faster than you'd expect."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <div key={step.step} className="relative">
              <span className="font-display text-5xl font-extrabold text-brand-200">
                {step.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-ink-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why" className="py-20 sm:py-28">
      <div className="container-px mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Why GT Enterprises"
            title="The network big brands rely on — built for everyone"
            description="We combine enterprise-grade infrastructure with the flexibility of a partner who actually picks up the phone."
          />
          <div className="mt-10 space-y-6">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-600 text-white shadow-soft">
                  <feature.icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-ink-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="about" className="relative">
          <Card className="overflow-hidden p-0">
            <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white">
              <h3 className="font-display text-2xl font-bold">
                Built on a decade of logistics expertise
              </h3>
              <p className="mt-3 text-brand-100">
                Founded to fix broken supply chains, GT Enterprises has grown
                into a regional distribution backbone trusted by hundreds of
                businesses.
              </p>
            </div>
            <div className="grid grid-cols-2 divide-x divide-ink-200">
              {[
                { k: "10+ yrs", v: "in logistics" },
                { k: "2,400+", v: "fleet vehicles" },
                { k: "32", v: "regional hubs" },
                { k: "1,800+", v: "team members" },
              ].map((item) => (
                <div key={item.v} className="p-6">
                  <p className="font-display text-2xl font-bold text-ink-900">
                    {item.k}
                  </p>
                  <p className="text-sm text-ink-500">{item.v}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-ink-50/70 py-20 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Loved by operators"
          title="Don't take our word for it"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <Card key={t.name} className="flex flex-col p-6">
              <div className="flex gap-1 text-accent-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-accent-500" />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-600">
                “{t.quote}”
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-brand-100 font-semibold text-brand-700">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-900">{t.name}</p>
                  <p className="text-xs text-ink-500">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container-px mx-auto max-w-7xl">
        <Card className="overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="bg-gradient-to-br from-brand-600 to-brand-800 p-8 text-white sm:p-12">
              <h2 className="font-display text-3xl font-bold">
                Let's move your business forward
              </h2>
              <p className="mt-3 max-w-md text-brand-100">
                Tell us about your distribution needs and our team will design a
                plan that fits — usually within one business day.
              </p>
              <div className="mt-8 space-y-4 text-sm">
                <p className="flex items-center gap-3">
                  <Mail className="size-5 text-accent-400" /> {CONTACT.email}
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="size-5 text-accent-400" /> {CONTACT.phone}
                </p>
                <p className="flex items-center gap-3">
                  <MapPin className="size-5 text-accent-400" />{" "}
                  {CONTACT.address}
                </p>
              </div>
            </div>
            <form
              className="space-y-4 p-8 sm:p-12"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Input id="c-name" label="Full name" placeholder="Jane Doe" />
                <Input
                  id="c-company"
                  label="Company"
                  placeholder="Acme Retail"
                />
              </div>
              <Input
                id="c-email"
                type="email"
                label="Work email"
                placeholder="jane@acme.com"
              />
              <div>
                <label
                  htmlFor="c-msg"
                  className="mb-1.5 block text-sm font-medium text-ink-700"
                >
                  How can we help?
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  placeholder="Tell us about your volume, regions, and goals…"
                  className="w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
                />
              </div>
              <Button type="submit" className="w-full">
                Request a quote <ArrowRight className="size-5" />
              </Button>
            </form>
          </div>
        </Card>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <>
      <Hero />
      <StatsBar />
      <Services />
      <Process />
      <WhyUs />
      <Testimonials />
      <Contact />
    </>
  );
}

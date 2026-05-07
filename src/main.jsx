import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AlarmClock,
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  Cable,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Droplets,
  Facebook,
  Flame,
  Gauge,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  Phone,
  Search,
  ShieldCheck,
  ShowerHead,
  Sparkles,
  Star,
  Toilet,
  Wrench,
  X,
} from "lucide-react";
import "./styles.css";

const phoneDisplay = "(870) 555-0198";
const phoneHref = "tel:8705550198";
const email = "service@blueflowplumbing.com";

const navLinks = [
  ["Home", "home"],
  ["Services", "services"],
  ["Emergency Services", "emergency"],
  ["About", "about"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
];

const services = [
  {
    icon: Cable,
    title: "Water & Sewer Line Repair",
    image:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80",
    description:
      "Targeted repair for water mains, sewer lines, soft spots, backups, and aging pipe runs.",
  },
  {
    icon: Droplets,
    title: "Leak Detection",
    image:
      "https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=900&q=80",
    description:
      "We track down hidden leaks fast and explain the repair before damage spreads.",
  },
  {
    icon: Flame,
    title: "Water Heater Repair",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80",
    description:
      "Dependable service for traditional and tankless systems, from no hot water to noisy tanks.",
  },
  {
    icon: Wrench,
    title: "Replacements & Installations",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80",
    description:
      "Clean, code-conscious installs for fixtures, valves, appliances, pumps, and upgrades.",
  },
  {
    icon: Toilet,
    title: "Faucet & Toilet Repair",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
    description:
      "Stop running toilets, dripping faucets, low pressure, clogs, and worn fixture parts.",
  },
  {
    icon: ShieldCheck,
    title: "Gas Line Testing",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80",
    description:
      "Professional inspection and pressure testing for safer homes, remodels, and businesses.",
  },
  {
    icon: ShowerHead,
    title: "Drain Cleaning",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
    description:
      "Clear slow drains, stubborn blockages, and main line backups with practical solutions.",
  },
  {
    icon: AlarmClock,
    title: "Emergency Plumbing",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=80",
    description:
      "Urgent help for leaks, backups, burst pipes, and water heater failures day or night.",
  },
];

const stats = [
  ["24/7", "Emergency Service", Clock3],
  ["500+", "Jobs Completed", ClipboardCheck],
  ["Fast", "Local Response", Gauge],
  ["100%", "Satisfaction Focused", BadgeCheck],
];

const reasons = [
  ["Expert Plumbing Professionals", BadgeCheck],
  ["Open 24 Hours", Clock3],
  ["7 Days a Week", CalendarCheck],
  ["Satisfaction Guaranteed", Star],
  ["Flexible Scheduling", CalendarCheck],
  ["Honest Upfront Pricing", MessageSquareText],
  ["Clean, Respectful Work", CheckCircle2],
  ["Residential & Commercial", Building2],
];

const areas = ["Jonesboro", "Brookland", "Paragould", "Bay", "Bono", "Trumann", "Lake City"];

const steps = [
  ["Call or Request Service", "Reach out by phone or form and tell us what is happening."],
  ["We Inspect the Problem", "A plumber checks the issue, answers questions, and finds the source."],
  ["You Get Honest Pricing", "We explain your options clearly before the repair begins."],
  ["We Fix It Right", "The work is completed cleanly, tested, and reviewed with you."],
];

const gallery = [
  [
    "Sink repair",
    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Water heater service",
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Pipe work",
    "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=85",
  ],
  [
    "Plumber helping customer",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85",
  ],
];

const testimonials = [
  {
    name: "Gary W.",
    initials: "GW",
    text: "BlueFlow arrived the same afternoon, found the leak behind our vanity, and left everything cleaner than when they started.",
  },
  {
    name: "Amanda R.",
    initials: "AR",
    text: "Our water heater quit late on a weekend. They walked us through the options clearly and had hot water back the next morning.",
  },
  {
    name: "Chris M.",
    initials: "CM",
    text: "I manage a small storefront in Jonesboro and BlueFlow is now my first call. They communicate well and do tidy, dependable work.",
  },
  {
    name: "Denise T.",
    initials: "DT",
    text: "The plumber was polite, careful with our flooring, and explained the repair in plain English. The whole visit felt professional.",
  },
  {
    name: "Marcus B.",
    initials: "MB",
    text: "They handled a clogged main line quickly and gave us simple advice to avoid the same problem again. Easy company to trust.",
  },
  {
    name: "Rachel S.",
    initials: "RS",
    text: "Booking was simple, pricing was clear, and the repair was done right the first time. That is exactly what we needed.",
  },
];

const faqs = [
  [
    "Do you offer emergency plumbing?",
    "Yes. BlueFlow Plumbing Co. offers emergency plumbing help for leaks, backups, burst pipes, water heater issues, and urgent repair needs.",
  ],
  [
    "Are you open 24 hours?",
    "Yes. Our listed hours are open 24 hours a day, 7 days a week for Jonesboro and nearby Northeast Arkansas communities.",
  ],
  [
    "Do you work on both homes and businesses?",
    "We do. Our team handles residential and light commercial plumbing repairs, maintenance, installations, and emergency service.",
  ],
  [
    "Can you repair water heaters?",
    "Yes. We troubleshoot and repair many water heater problems, and we can recommend replacement when repair is no longer the best value.",
  ],
  [
    "Do you handle leak detection?",
    "Yes. We can investigate visible and hidden leaks, isolate the likely source, and explain the best repair path before work begins.",
  ],
  [
    "How do I schedule service?",
    `Call ${phoneDisplay}, use the Book Service button, or send a request through the contact form and we will follow up promptly.`,
  ],
];

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleNav = (id) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  const submitForm = (event) => {
    event.preventDefault();
    setSubmitted(false);
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.phone.trim()) nextErrors.phone = "Please enter your phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email.";
    }
    if (!form.service) nextErrors.service = "Please select a service.";
    if (!form.message.trim()) nextErrors.message = "Please tell us how we can help.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: "", phone: "", email: "", service: "", message: "" });
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-800">
      <TopBar />
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} handleNav={handleNav} />

      <main>
        <Hero />
        <Stats />
        <Services />
        <EmergencyCTA />
        <WhyChoose />
        <ServiceArea />
        <Process />
        <About />
        <Gallery />
        <Testimonials />
        <FAQ openFaq={openFaq} setOpenFaq={setOpenFaq} />
        <Contact
          form={form}
          setForm={setForm}
          errors={errors}
          submitted={submitted}
          submitForm={submitForm}
        />
      </main>

      <Footer />

      <a
        href={phoneHref}
        className="fixed inset-x-4 bottom-4 z-50 flex items-center justify-center gap-2 rounded-xl bg-ambercta-400 px-5 py-4 text-base font-black text-navy-950 shadow-premium transition active:scale-95 md:hidden"
      >
        <Phone size={20} />
        Call Now
      </a>
    </div>
  );
}

function TopBar() {
  return (
    <div className="bg-navy-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a href={phoneHref} className="flex items-center gap-2 font-bold hover:text-ambercta-400">
            <Phone size={15} />
            Call us today! {phoneDisplay}
          </a>
          <span className="flex items-center gap-2 text-slate-200">
            <Clock3 size={15} />
            Open 24 Hours / 7 Days a Week
          </span>
        </div>
        <div className="flex items-center gap-3 text-slate-200">
          <span className="text-xs font-bold uppercase tracking-wide">Follow</span>
          <a href="#contact" aria-label="Facebook placeholder" className="transition hover:text-aqua-500">
            <Facebook size={16} />
          </a>
          <a href="#contact" aria-label="Instagram placeholder" className="transition hover:text-aqua-500">
            <Instagram size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}

function Header({ menuOpen, setMenuOpen, handleNav }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/80 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="group flex items-center gap-3 text-left"
          aria-label="BlueFlow Plumbing Co. home"
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-navy-950 to-aqua-600 text-white shadow-lg shadow-aqua-500/20 transition group-hover:scale-105">
            <Droplets size={27} />
          </span>
          <span>
            <span className="block text-xl font-black leading-tight tracking-tight text-navy-950">
              BlueFlow
            </span>
            <span className="block text-xs font-black uppercase tracking-[0.18em] text-aqua-600">
              Plumbing Co.
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navLinks.map(([label, id]) => (
            <button
              key={id}
              type="button"
              onClick={() => handleNav(id)}
              className="text-sm font-bold text-slate-700 transition hover:-translate-y-0.5 hover:text-aqua-600"
            >
              {label}
            </button>
          ))}
        </nav>

        <a className="btn btn-primary hidden lg:inline-flex" href="#contact" onClick={() => handleNav("contact")}>
          Book Now
          <ArrowRight size={18} />
        </a>

        <button
          type="button"
          className="grid h-12 w-12 place-items-center rounded-xl border border-slate-200 bg-white text-navy-900 shadow-sm lg:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <nav className={`mobile-menu border-t border-slate-200 bg-white/95 px-4 shadow-lg backdrop-blur-xl lg:hidden ${menuOpen ? "mobile-menu-open" : ""}`}>
        <div className="mx-auto grid max-w-7xl gap-1 py-3">
          {navLinks.map(([label, id]) => (
            <button
              key={id}
              type="button"
              onClick={() => handleNav(id)}
              className="rounded-xl px-3 py-3.5 text-left text-base font-bold text-slate-700 hover:bg-slate-100"
            >
              {label}
            </button>
          ))}
          <a className="btn btn-primary mt-2 justify-center" href="#contact" onClick={() => handleNav("contact")}>
            Book Now
            <ArrowRight size={18} />
          </a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  const floatingCards = [
    ["24/7 Emergency Help", Clock3, "left-0 top-8"],
    ["Fast Response", Gauge, "right-0 top-28"],
    ["Licensed & Insured", ShieldCheck, "bottom-10 left-5"],
  ];

  return (
    <section id="home" className="relative overflow-hidden bg-hero-gradient pb-20 pt-16 text-white sm:pt-20 lg:pb-28 lg:pt-24">
      <div className="pipe-line pipe-line-one" />
      <div className="pipe-line pipe-line-two" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.92fr] lg:px-8">
        <Reveal>
          <div>
            <span className="eyebrow eyebrow-dark">Fast. Clean. Reliable.</span>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-cyan-50 shadow-glass backdrop-blur">
              <span className="flex text-ambercta-400" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={15} fill="currentColor" />
                ))}
              </span>
              Trusted by Local Homeowners
            </div>
            <h1 className="mt-6 max-w-3xl text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Jonesboro&apos;s Reliable Plumbing Pros
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
              Fast plumbing repairs, honest service, and emergency help when you need it most.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href={phoneHref} className="btn btn-primary btn-large">
                <Phone size={21} />
                Call Now
              </a>
              <button type="button" className="btn btn-hero btn-large" onClick={() => scrollToSection("contact")}>
                Book Service
                <ArrowRight size={20} />
              </button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Residential & Commercial", "Licensed & Insured", "Fast Response Times", "Upfront Pricing"].map((badge, index) => (
                <Reveal key={badge} delay={index * 80}>
                  <div className="glass-card flex items-center gap-3 px-4 py-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-aqua-500" />
                    <span className="text-sm font-bold text-white">{badge}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto max-w-xl lg:mr-0">
            <div className="absolute -inset-6 rounded-[2rem] bg-aqua-500/20 blur-3xl" />
            <img
              className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-2xl ring-1 ring-white/20"
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=88"
              alt="Professional plumber repairing a sink cabinet"
            />
            {floatingCards.map(([label, Icon, position], index) => (
              <div
                key={label}
                className={`hero-float hidden ${position} sm:flex`}
                style={{ animationDelay: `${index * 180}ms` }}
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-aqua-500 text-navy-950">
                  <Icon size={21} />
                </span>
                <span className="text-sm font-black text-navy-950">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="angle-divider text-white" aria-hidden="true" />
    </section>
  );
}

function Stats() {
  return (
    <section className="-mt-12 relative z-10 px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mx-auto grid max-w-7xl gap-3 rounded-[1.5rem] bg-white p-3 shadow-premium ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label, Icon]) => (
            <div key={label} className="rounded-2xl bg-gradient-to-br from-slate-50 to-white p-6">
              <Icon className="h-7 w-7 text-aqua-600" />
              <p className="mt-4 text-3xl font-black text-navy-950">{value}</p>
              <p className="mt-1 text-sm font-bold text-slate-600">{label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section-pad bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Services</span>
          <h2 className="section-title">Our Plumbing Expertise</h2>
          <p className="section-copy">
            Premium local service for everyday repairs, planned upgrades, and urgent plumbing problems across Jonesboro.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={(index % 4) * 80}>
                <article className="premium-card group h-full overflow-hidden">
                  <div className="relative h-44 overflow-hidden">
                    <img className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={service.image} alt="" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-white text-aqua-600 shadow-lg">
                      <Icon size={24} />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-black text-navy-950">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
                    <button
                      type="button"
                      onClick={() => scrollToSection("contact")}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-aqua-500/10 px-4 py-2.5 text-sm font-black text-aqua-700 transition group-hover:bg-navy-950 group-hover:text-white"
                    >
                      Learn More
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function EmergencyCTA() {
  return (
    <section id="emergency" className="relative overflow-hidden bg-navy-950 py-20 text-white">
      <div className="pipe-line pipe-line-three" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,212,0.22),transparent_34%),radial-gradient(circle_at_85%_30%,rgba(245,158,11,0.18),transparent_28%)]" />
      <Reveal>
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[auto_1fr_auto] lg:px-8">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-ambercta-400 text-navy-950 shadow-2xl shadow-ambercta-500/20">
            <AlertTriangle size={38} />
          </div>
          <div>
            <span className="eyebrow eyebrow-dark">Emergency Plumbing</span>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">Burst Pipe? Clogged Drain? No Hot Water?</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200">
              Don&apos;t wait for plumbing problems to get worse. BlueFlow Plumbing Co. is ready when you need us.
            </p>
          </div>
          <a href={phoneHref} className="btn btn-primary btn-large justify-center">
            <Phone size={21} />
            Call Now for Emergency Help
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="section-pad bg-soft-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Why BlueFlow</span>
          <h2 className="section-title">Why Choose BlueFlow Plumbing Co.?</h2>
          <p className="section-copy">
            Clear communication, respectful work, practical repairs, and the kind of polish people remember.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(([reason, Icon], index) => (
            <Reveal key={reason} delay={(index % 4) * 70}>
              <div className="premium-card flex h-full items-center gap-4 p-5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy-950 text-aqua-500 shadow-lg">
                  <Icon size={23} />
                </span>
                <h3 className="font-black leading-snug text-navy-950">{reason}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceArea() {
  return (
    <section className="section-pad bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1fr] lg:px-8">
        <Reveal>
          <span className="eyebrow">Service Area</span>
          <h2 className="section-title text-left">Serving Jonesboro & Northeast Arkansas</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            BlueFlow Plumbing Co. helps homeowners and businesses across Jonesboro and nearby communities with responsive, professional plumbing service.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="relative rounded-[1.75rem] bg-navy-950 p-6 shadow-premium">
            <div className="absolute inset-0 rounded-[1.75rem] bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,212,0.25),transparent_32%)]" />
            <div className="relative grid gap-3 sm:grid-cols-2">
              {areas.map((area) => (
                <div key={area} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-white backdrop-blur">
                  <MapPin className="h-5 w-5 text-aqua-500" />
                  <span className="font-black">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section-pad bg-soft-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">How It Works</span>
          <h2 className="section-title">Simple, Clear, Done Right</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], index) => (
            <Reveal key={title} delay={index * 90}>
              <article className="premium-card relative h-full p-6">
                <span className="absolute right-5 top-5 text-6xl font-black leading-none text-aqua-500/10">
                  {index + 1}
                </span>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-aqua-500 text-navy-950 shadow-lg">
                  {index === 0 && <Phone size={23} />}
                  {index === 1 && <Search size={23} />}
                  {index === 2 && <MessageSquareText size={23} />}
                  {index === 3 && <CheckCircle2 size={23} />}
                </div>
                <h3 className="mt-6 text-xl font-black text-navy-950">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-pad bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 gap-4">
            <img
              className="h-full min-h-80 rounded-[1.5rem] object-cover shadow-premium"
              src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=85"
              alt="Plumber working with copper pipe"
              loading="lazy"
            />
            <div className="grid gap-4">
              <img
                className="h-44 rounded-[1.5rem] object-cover shadow-lg sm:h-56"
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=85"
                alt="Plumbing tools arranged for repair work"
                loading="lazy"
              />
              <div className="rounded-[1.5rem] bg-gradient-to-br from-aqua-500 to-ambercta-400 p-6 text-navy-950 shadow-premium">
                <Sparkles size={28} />
                <p className="mt-4 text-4xl font-black">24 hr</p>
                <p className="mt-2 text-sm font-black">Service availability for urgent plumbing calls.</p>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <span className="eyebrow">About Us</span>
          <h2 className="section-title text-left">Local Plumbing Service You Can Count On</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            BlueFlow Plumbing Co. provides dependable plumbing repairs, installations, and emergency plumbing services for homeowners and businesses in Jonesboro and the surrounding Northeast Arkansas area.
          </p>
          <p className="mt-4 leading-7 text-slate-600">
            We show up ready to listen, explain what we find, and treat your property with respect. Whether it is a leaking pipe, a clogged drain, a water heater issue, or a planned fixture upgrade, our goal is simple: make the repair feel calm, clear, and handled.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn btn-secondary" onClick={() => scrollToSection("services")}>
              View Services
            </button>
            <a href={phoneHref} className="btn btn-primary">
              Call {phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="section-pad bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow eyebrow-dark">Our Work</span>
          <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">Plumbing Work Done Right</h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
            Clean repairs, thoughtful installs, and professional service from the first call to the final cleanup.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {gallery.map(([label, image], index) => (
            <Reveal key={label} delay={index * 80}>
              <figure className="group overflow-hidden rounded-[1.5rem] bg-white/10 shadow-premium ring-1 ring-white/10">
                <img className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" src={image} alt={label} loading="lazy" />
                <figcaption className="flex items-center gap-2 px-5 py-4 font-black">
                  <CheckCircle2 className="h-5 w-5 text-aqua-500" />
                  {label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section-pad bg-soft-gradient">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Reviews</span>
          <h2 className="section-title">Trusted By Local Customers</h2>
          <p className="section-copy">Realistic sample reviews styled for a premium local service brand.</p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((review, index) => (
            <Reveal key={review.name} delay={(index % 3) * 80}>
              <article className="premium-card h-full p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-950 text-sm font-black text-white">
                      {review.initials}
                    </span>
                    <div>
                      <p className="font-black text-navy-950">{review.name}</p>
                      <p className="text-xs font-bold uppercase tracking-wide text-aqua-600">Verified Local Customer</p>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex gap-1 text-ambercta-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-5 leading-7 text-slate-600">&ldquo;{review.text}&rdquo;</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ({ openFaq, setOpenFaq }) {
  return (
    <section id="faq" className="section-pad bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Common Plumbing Questions</h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-premium">
            {faqs.map(([question, answer], index) => (
              <div key={question}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-black text-navy-950 transition hover:bg-slate-50"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  {question}
                  <ChevronDown className={`h-5 w-5 shrink-0 transition ${openFaq === index ? "rotate-180" : ""}`} />
                </button>
                {openFaq === index && <p className="px-5 pb-5 leading-7 text-slate-600">{answer}</p>}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact({ form, setForm, errors, submitted, submitForm }) {
  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  return (
    <section id="contact" className="section-pad bg-soft-gradient">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1fr] lg:px-8">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="section-title text-left">Get In Touch</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Tell us what is going on and we will follow up with the next available service option.
          </p>
          <div className="mt-8 grid gap-4">
            <ContactLine icon={Phone} label="Phone" value={phoneDisplay} href={phoneHref} />
            <ContactLine icon={Mail} label="Email" value={email} href={`mailto:${email}`} />
            <ContactLine icon={MapPin} label="Location" value="Jonesboro, AR" />
            <ContactLine icon={Clock3} label="Hours" value="Open 24 Hours / 7 Days a Week" />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <form className="rounded-[1.5rem] bg-white p-5 shadow-premium ring-1 ring-slate-200 sm:p-7" onSubmit={submitForm} noValidate>
            {submitted && (
              <div className="mb-5 rounded-xl bg-aqua-500/10 p-4 text-sm font-bold text-aqua-700">
                Thanks. Your request is ready to send through a real form service when connected.
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name}>
                <input value={form.name} onChange={update("name")} type="text" placeholder="Your name" />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input value={form.phone} onChange={update("phone")} type="tel" placeholder="(870) 555-0198" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input value={form.email} onChange={update("email")} type="email" placeholder="you@example.com" />
              </Field>
              <Field label="Service Needed" error={errors.service}>
                <select value={form.service} onChange={update("service")}>
                  <option value="">Select a service</option>
                  {services.map((service) => (
                    <option key={service.title} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Message" error={errors.message} className="sm:col-span-2">
                <textarea value={form.message} onChange={update("message")} rows="5" placeholder="Briefly describe the plumbing issue" />
              </Field>
            </div>
            <button type="submit" className="btn btn-primary mt-6 w-full justify-center sm:w-auto">
              Send Request
              <ArrowRight size={18} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, error, className = "", children }) {
  return (
    <label className={`grid gap-2 ${className}`}>
      <span className="text-sm font-black text-navy-950">{label}</span>
      {children}
      {error && <span className="text-sm font-semibold text-red-600">{error}</span>}
    </label>
  );
}

function ContactLine({ icon: Icon, label, value, href }) {
  const content = (
    <>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-aqua-500/10 text-aqua-600">
        <Icon size={21} />
      </span>
      <span>
        <span className="block text-sm font-bold text-slate-500">{label}</span>
        <span className="block font-black text-navy-950">{value}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className="premium-card flex items-center gap-4 p-4">
        {content}
      </a>
    );
  }

  return <div className="premium-card flex items-center gap-4 p-4">{content}</div>;
}

function Footer() {
  return (
    <footer className="bg-navy-950 pb-24 pt-14 text-white md:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-aqua-500 text-navy-950">
              <Droplets size={27} />
            </span>
            <div>
              <p className="text-xl font-black">BlueFlow Plumbing Co.</p>
              <p className="text-sm font-bold text-aqua-500">Fast. Clean. Reliable.</p>
            </div>
          </div>
          <p className="mt-5 leading-7 text-slate-300">
            Dependable plumbing repairs, installations, and emergency service for Jonesboro and Northeast Arkansas.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#contact" aria-label="Facebook placeholder" className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-slate-200 transition hover:bg-aqua-500 hover:text-navy-950">
              <Facebook size={18} />
            </a>
            <a href="#contact" aria-label="Instagram placeholder" className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-slate-200 transition hover:bg-aqua-500 hover:text-navy-950">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <FooterGroup title="Quick Links" items={navLinks.map(([label, id]) => ({ label, id }))} />
        <FooterGroup title="Services" items={services.slice(0, 6).map((service) => ({ label: service.title, id: "services" }))} />

        <div>
          <h3 className="font-black">Contact Info</h3>
          <div className="mt-5 grid gap-3 text-slate-300">
            <a href={phoneHref} className="hover:text-aqua-500">{phoneDisplay}</a>
            <a href={`mailto:${email}`} className="hover:text-aqua-500">{email}</a>
            <span>Jonesboro, AR</span>
            <span>Open 24 Hours / 7 Days a Week</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-sm text-slate-400 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} BlueFlow Plumbing Co. All rights reserved.
      </div>
    </footer>
  );
}

function FooterGroup({ title, items }) {
  return (
    <div>
      <h3 className="font-black">{title}</h3>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <button
            key={`${title}-${item.label}`}
            type="button"
            onClick={() => scrollToSection(item.id)}
            className="text-left text-slate-300 transition hover:text-aqua-500"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu, X, Phone, Mail, MapPin, ArrowRight, ArrowUpRight,
  Hammer, Building2, Wrench, PlusSquare, Layers, Map, Ruler,
  ShieldCheck, HardHat, HandshakeIcon, Clock, Award, MessageSquare,
  Home, Users, Briefcase, KeySquare, Factory, Facebook, Linkedin, Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import heroImg from "@/assets/hero-construction.jpg";
import logoAsset from "@/assets/anchorline-logo-transparent.png";
import residentialImg from "@/assets/project-residential.jpg";
import commercialImg from "@/assets/project-commercial.jpg";
import industrialImg from "@/assets/project-industrial.jpg";
import multifamilyImg from "@/assets/project-multifamily.jpg";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Jobsites", href: "#jobsites" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { icon: Hammer, title: "New Construction", desc: "Ground-up builds delivered with precision — from foundation to finish." },
  { icon: Wrench, title: "Tenant Improvements", desc: "Turnkey buildouts that transform spaces to fit your operations." },
  { icon: Ruler, title: "Renovations & Remodels", desc: "Modernize and elevate existing structures with expert craftsmanship." },
  { icon: PlusSquare, title: "Additions", desc: "Expand square footage with seamless structural integration." },
  { icon: Layers, title: "Structural Upgrades", desc: "Reinforce, retrofit, and code-align aging structures for the long haul." },
  { icon: Map, title: "Site Development", desc: "Grading, utilities, and site prep engineered for build-ready delivery." },
  { icon: Building2, title: "Design-Build Solutions", desc: "One accountable partner from concept through construction." },
];

const CLIENTS = [
  { icon: Home, title: "Homeowners", desc: "Custom residences and ADUs." },
  { icon: Briefcase, title: "Developers", desc: "Multifamily and mixed-use." },
  { icon: KeySquare, title: "Investors", desc: "Value-driven capital projects." },
  { icon: Users, title: "Property Managers", desc: "Renovations and upgrades." },
  { icon: Factory, title: "Businesses", desc: "Commercial and industrial." },
];

const WHY = [
  { icon: ShieldCheck, title: "Safety First", desc: "Rigorous safety standards on every jobsite, every shift." },
  { icon: HardHat, title: "Professionalism", desc: "Licensed, insured, and led by seasoned construction professionals." },
  { icon: Award, title: "Integrity", desc: "Honest scopes, honest pricing, honest timelines. No surprises." },
  { icon: MessageSquare, title: "Transparent Communication", desc: "Clear reporting from preconstruction through closeout." },
  { icon: Clock, title: "On-Time & On-Budget", desc: "Disciplined project management that protects your schedule and expenses." },
  { icon: HandshakeIcon, title: "Trusted Partner", desc: "A single point of accountability from concept to completion." },
];

const PROJECTS = [
  { img: residentialImg, tag: "Residential", title: "Custom Homes & ADUs", desc: "Single-family residences, additions, and accessory dwelling units." },
  { img: commercialImg, tag: "Commercial", title: "Offices, Retail & Restaurants", desc: "Class-A office, retail centers, restaurants, and medical facilities." },
  { img: industrialImg, tag: "Industrial", title: "Warehouses & Facilities", desc: "Distribution centers, warehouses, and industrial developments." },
  { img: multifamilyImg, tag: "Multifamily", title: "Apartment Communities", desc: "Multifamily complexes and large-scale mixed-use developments." },
];

const JOBSITES = [
  { img: residentialImg, status: "Completed", title: "Modern Custom Residence", location: "Roseville, CA" },
  { img: commercialImg, status: "Active", title: "Downtown Retail Center", location: "Sacramento, CA" },
  { img: industrialImg, status: "Completed", title: "Distribution Warehouse", location: "Stockton, CA" },
  { img: multifamilyImg, status: "Active", title: "48-Unit Apartment Complex", location: "Elk Grove, CA" },
];

const TESTIMONIALS = [
  {
    quote: "Anchorline delivered our project on time and on budget. Their communication throughout the build was second to none — we always knew exactly where things stood.",
    name: "Priya S.",
    role: "Property Developer, Sacramento",
  },
  {
    quote: "From permits to punch list, the team handled every detail with real professionalism. The quality of the finished work speaks for itself.",
    name: "Marcus R.",
    role: "Homeowner, Roseville",
  },
  {
    quote: "We've hired a lot of contractors over the years. Anchorline is the only one we now call first. Honest scopes, disciplined schedules, no surprises.",
    name: "Elena T.",
    role: "Retail Operations Manager",
  },
];

function scrollTo(href: string) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollTo(href), 50);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = (data.get("name") as string)?.trim();
    const email = (data.get("email") as string)?.trim();
    const message = (data.get("message") as string)?.trim();
    if (!name || !email || !message) {
      toast({ title: "Missing information", description: "Please fill in name, email, and a brief message.", variant: "destructive" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Invalid email", description: "Please enter a valid email address.", variant: "destructive" });
      return;
    }
    toast({ title: "Request received", description: "Thank you — a project manager will follow up within one business day." });
    form.reset();
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Toaster />

      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 bg-primary text-primary-foreground border-b border-primary/40 shadow-sm">
        <div className="container-wide flex items-center justify-between h-24 md:h-32">
          <a href="#home" onClick={(e) => { e.preventDefault(); handleNav("#home"); }} className="flex items-center gap-2 group py-2">
            <img src={logoAsset} alt="Anchorline Construction logo" className="h-20 md:h-28 w-auto object-contain" />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => { e.preventDefault(); handleNav(n.href); }}
                className="text-sm font-medium tracking-wide text-primary-foreground/80 hover:text-accent transition-colors"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="tel:9165012858" className="flex items-center gap-2 text-sm font-medium text-primary-foreground/80 hover:text-accent">
              <Phone className="w-4 h-4" />
              <span>(916) 501-2858</span>
            </a>
            <Button
              onClick={() => handleNav("#contact")}
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-sm font-semibold uppercase tracking-wide text-xs px-5"
            >
              Get a Free Quote
            </Button>
          </div>

          <button
            className="lg:hidden text-primary-foreground p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-primary-foreground/10 bg-primary">
            <div className="container-wide py-4 flex flex-col gap-1">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={(e) => { e.preventDefault(); handleNav(n.href); }}
                  className="py-3 border-b border-primary-foreground/10 text-sm font-medium"
                >
                  {n.label}
                </a>
              ))}
              <Button
                onClick={() => handleNav("#contact")}
                className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90 rounded-sm font-semibold uppercase tracking-wide"
              >
                Get a Free Quote
              </Button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="relative pt-24 md:pt-32 min-h-[92vh] flex items-center overflow-hidden">
          <img
            src={heroImg}
            alt="Steel structural frame of a large construction project at golden hour"
            width={1920}
            height={1280}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
          <div className="absolute inset-0 bg-[radial-gradient(hsl(210_40%_60%/0.06)_1px,transparent_1px)] [background-size:32px_32px]" />

          <div className="container-wide relative z-10 py-24 md:py-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl text-primary-foreground"
            >
              <div className="inline-flex items-center gap-2 border border-accent/60 bg-accent/10 text-accent px-3 py-1.5 mb-6 text-xs font-semibold uppercase tracking-[0.2em] rounded-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                General Contractors · Sacramento, CA
              </div>
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6 text-balance">
                Building the Future with{" "}
                <span className="text-accent">Quality, Integrity, and Excellence.</span>
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/85 mb-10 max-w-2xl leading-relaxed">
                Anchorline Construction is a full-service general contractor delivering
                residential, commercial, industrial, and multifamily projects throughout California.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() => handleNav("#contact")}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-sm font-semibold uppercase tracking-wide h-12 px-8"
                >
                  Get a Free Quote <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => handleNav("#services")}
                  className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground rounded-sm font-semibold uppercase tracking-wide h-12 px-8"
                >
                  Explore Services
                </Button>
              </div>
            </motion.div>

            {/* Stats bar */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl border-t border-primary-foreground/20 pt-8">
              {[
                { k: "15+ Years", v: "Industry Experience" },
                { k: "Licensed & Insured", v: "CSLB Certified" },
                { k: "Statewide", v: "California Coverage" },
                { k: "Concept to Completion", v: "Your Trusted Partner" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="text-accent font-display font-bold text-lg md:text-xl whitespace-nowrap">{s.k}</div>
                  <div className="text-primary-foreground/70 text-xs md:text-sm uppercase tracking-wider mt-1">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials strip */}
        <section aria-label="Credentials" className="bg-primary/95 text-primary-foreground border-y border-primary-foreground/10">
          <div className="container-wide py-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs md:text-sm uppercase tracking-[0.2em] font-semibold">
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-accent" /> Licensed &amp; Bonded</div>
            <div className="flex items-center gap-2"><HardHat className="w-4 h-4 text-accent" /> Fully Insured</div>
            <div className="flex items-center gap-2"><Award className="w-4 h-4 text-accent" /> CSLB Certified</div>
            <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-accent" /> 15+ Years Experience</div>
            <div className="flex items-center gap-2"><HandshakeIcon className="w-4 h-4 text-accent" /> OSHA Compliant</div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20 md:py-28 bg-background">
          <div className="container-wide">
            <div className="max-w-3xl mb-14">
              <div className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-4">01 — Services</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary leading-tight mb-4">
                Comprehensive construction services, delivered end-to-end.
              </h2>
              <p className="text-muted-foreground text-lg">
                Every service is scoped, scheduled, and executed by professionals who take ownership from day one.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
              {SERVICES.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="bg-card p-8 group hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors mb-6 rounded-sm">
                    <s.icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground group-hover:text-primary-foreground/80 leading-relaxed">
                    {s.desc}
                  </p>
                </motion.div>
              ))}
              {/* Filler card to complete the grid instead of empty grey space */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: SERVICES.length * 0.05 }}
                className="bg-primary text-primary-foreground p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">Not sure where to start?</div>
                  <h3 className="text-xl mb-3">Talk to a project manager.</h3>
                  <p className="text-sm text-primary-foreground/75 leading-relaxed">
                    Free consultation, honest scope, and a realistic timeline before you commit.
                  </p>
                </div>
                <Button
                  onClick={() => handleNav("#contact")}
                  className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90 rounded-sm font-semibold uppercase tracking-wide text-xs w-fit"
                >
                  Request Consultation <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Who We Serve */}
        <section id="clients" className="py-20 md:py-28 bg-muted/30">
          <div className="container-wide">
            <div className="max-w-3xl mb-14">
              <div className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-4">02 — Who We Serve</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary leading-tight">
                Bringing your dream into reality.
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {CLIENTS.map((c) => (
                <div key={c.title} className="bg-card border border-border p-6 hover:border-accent transition-colors group">
                  <c.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors mb-4" strokeWidth={1.75} />
                  <div className="font-display font-bold text-primary text-lg mb-1">{c.title}</div>
                  <div className="text-sm text-muted-foreground">{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="why" className="py-20 md:py-28 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(hsl(210_40%_70%/1)_1px,transparent_1px),linear-gradient(90deg,hsl(210_40%_70%/1)_1px,transparent_1px)] [background-size:48px_48px]" />
          <div className="container-wide relative">
            <div className="max-w-3xl mb-14">
              <div className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-4">03 — Why Anchorline</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl leading-tight text-balance">
                <span className="whitespace-nowrap">Held to a Higher Standard,</span>{" "}
                <span className="whitespace-nowrap">on Every Jobsite.</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {WHY.map((w) => (
                <div key={w.title} className="flex gap-5">
                  <div className="shrink-0 w-14 h-14 bg-accent text-accent-foreground flex items-center justify-center rounded-sm shadow-lg shadow-accent/20">
                    <w.icon className="w-7 h-7" strokeWidth={2.25} />
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">{w.title}</h3>
                    <p className="text-primary-foreground/70 leading-relaxed text-sm">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects / Sectors */}
        <section id="projects" className="py-20 md:py-28 bg-background">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-4">04 — Project Types</div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary leading-tight">
                  Projects of every size, sector, and complexity.
                </h2>
              </div>
              <div className="text-muted-foreground max-w-md">
                Residential, commercial, industrial, and multifamily — one team, one standard.
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {PROJECTS.map((p) => (
                <motion.article
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5 }}
                  className="group relative overflow-hidden bg-card border border-border"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 md:p-8">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">{p.tag}</div>
                    <h3 className="text-2xl text-primary mb-2">{p.title}</h3>
                    <p className="text-muted-foreground">{p.desc}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Our Jobsites */}
        <section id="jobsites" className="py-20 md:py-28 bg-muted/30">
          <div className="container-wide">
            <div className="max-w-3xl mb-14">
              <div className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-4">05 — Our Jobsites</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary leading-tight mb-4">
                Completed builds and active jobsites.
              </h2>
              <p className="text-muted-foreground text-lg">
                A look at recent Anchorline projects — from finished handovers to work currently under construction across California.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {JOBSITES.map((j) => (
                <motion.div
                  key={j.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5 }}
                  className="group relative overflow-hidden bg-card border border-border"
                >
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img
                      src={j.img}
                      alt={j.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm ${
                        j.status === "Active"
                          ? "bg-accent text-accent-foreground"
                          : "bg-primary text-primary-foreground"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${j.status === "Active" ? "bg-white animate-pulse" : "bg-accent"}`} />
                        {j.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-display font-bold text-primary mb-1 leading-tight">{j.title}</h3>
                    <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="w-3 h-3" /> {j.location}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 md:py-28 bg-background">
          <div className="container-wide grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-4">06 — About</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl leading-tight text-primary">
                A trusted partner from concept to completion.
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                Anchorline Construction is a full-service general contractor delivering residential,
                commercial, industrial, and multifamily construction solutions throughout California.
                From custom homes and ADUs to office buildings, retail centers, warehouses,
                restaurants, medical facilities, and large-scale developments, we have the experience
                and expertise to manage projects of every size and complexity.
              </p>
              <p className="text-foreground font-medium border-l-4 border-accent pl-5">
                As your trusted partner from concept to completion, we are committed to quality
                craftsmanship, transparent communication, and exceptional service. Every project is
                delivered with a focus on safety, integrity, attention to detail, and meeting
                schedules and budgets.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-20 md:py-28 bg-muted/30 border-y border-border">
          <div className="container-wide">
            <div className="max-w-3xl mb-14">
              <div className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-4">07 — Client Voices</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary leading-tight">
                What our clients say.
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="bg-card border border-border p-8 flex flex-col justify-between rounded-sm"
                >
                  <div className="text-accent font-display font-black text-5xl leading-none mb-4">“</div>
                  <blockquote className="text-foreground leading-relaxed mb-6 flex-1">
                    {t.quote}
                  </blockquote>
                  <figcaption className="border-t border-border pt-4">
                    <div className="font-display font-bold text-primary">{t.name}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{t.role}</div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="relative py-20 md:py-24 bg-accent text-accent-foreground overflow-hidden">
          <div className="container-wide grid md:grid-cols-[1fr_auto] items-center gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl leading-tight max-w-3xl">
                Ready to break ground? Let's build something exceptional.
              </h2>
              <p className="mt-4 text-accent-foreground/80 max-w-2xl">
                Tell us about your project and a senior project manager will follow up within one business day.
              </p>
            </div>
            <Button
              size="lg"
              onClick={() => handleNav("#contact")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm font-semibold uppercase tracking-wide h-14 px-8 w-full md:w-auto"
            >
              Start Your Project <ArrowUpRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 md:py-28 bg-muted/40">
          <div className="container-wide grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <div className="text-accent text-xs font-bold uppercase tracking-[0.25em] mb-4">08 — Contact</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-primary leading-tight mb-6">
                Get in touch with our team.
              </h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-lg">
                Share a few details about your project and we'll be in touch with next steps.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-11 h-11 bg-primary text-primary-foreground flex items-center justify-center rounded-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">Office</div>
                    <div className="text-foreground">4219 South Market Ct #A<br />Sacramento, CA 95834</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-11 h-11 bg-primary text-primary-foreground flex items-center justify-center rounded-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1">Phone</div>
                    <div className="text-foreground">Javaid Akhtar · (916) 501-2858</div>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-card border border-border p-6 md:p-10 space-y-5 rounded-sm">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input id="name" name="name" required maxLength={100} placeholder="Jane Doe" className="rounded-sm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" name="email" type="email" required maxLength={200} placeholder="you@company.com" className="rounded-sm" />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" maxLength={30} placeholder="(555) 555-5555" className="rounded-sm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="projectType">Project Type</Label>
                  <select
                    id="projectType"
                    name="projectType"
                    className="flex h-10 w-full rounded-sm border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Industrial</option>
                    <option>Multifamily</option>
                    <option>Tenant Improvement</option>
                    <option>Renovation / Remodel</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  maxLength={2000}
                  rows={5}
                  placeholder="Tell us about your project — location, scope, timeline…"
                  className="rounded-sm resize-none"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm font-semibold uppercase tracking-wide"
              >
                Send Message <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground pt-16 pb-8">
        <div className="container-wide">
          <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-primary-foreground/15">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-5">
                <img src={logoAsset} alt="Anchorline Construction logo" className="h-32 w-auto object-contain" />
              </div>
              <p className="text-primary-foreground/70 max-w-md leading-relaxed">
                Full-service general contractor delivering residential, commercial, industrial,
                and multifamily projects throughout California.
              </p>
              <div className="mt-6 space-y-2 text-sm text-primary-foreground/70">
                <div>4219 South Market Ct #A, Sacramento, CA 95834</div>
                <div>Contact: Javaid Akhtar · (916) 501-2858</div>
              </div>
            </div>

            <div>
              <div className="font-display font-bold uppercase tracking-wider text-sm mb-4">Quick Links</div>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} onClick={(e) => { e.preventDefault(); handleNav(n.href); }} className="hover:text-accent transition-colors">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-display font-bold uppercase tracking-wider text-sm mb-4">Follow</div>
              <div className="flex gap-3">
                {[Facebook, Linkedin, Instagram].map((Icon, i) => (
                  <a key={i} href="#" aria-label="Social link" className="w-10 h-10 border border-primary-foreground/20 hover:border-accent hover:text-accent flex items-center justify-center rounded-sm transition-colors">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/50">
            <div>© {new Date().getFullYear()} Anchorline Construction. All rights reserved.</div>
            <div>License #: Required</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
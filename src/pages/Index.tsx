import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Award,
  BadgeCheck,
  Building2,
  Check,
  ClipboardCheck,
  Coins,
  Copy,
  Eye,
  Handshake,
  Headphones,
  HeartHandshake,
  KeyRound,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Wrench,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import logoAsset from "@/assets/pms-logo.png.asset.json";
import heroImg from "@/assets/pms-hero.webp.asset.json";
import cleaningImg from "@/assets/pms-cleaning.webp.asset.json";
import facilitiesImg from "@/assets/pms-facilities.webp.asset.json";
import securityImg from "@/assets/pms-security.webp.asset.json";

const PHONE = "+880 9658 503 221";
const TEL = "tel:+8809658503221";
const WA = "https://wa.me/8809658503221";
const ADDRESS = "House # 110, Mazar Road, Uttor Khan, Dhaka-1203";

const SERVICES = [
  {
    key: "specialized-cleaning",
    title: "Specialized Cleaning Services",
    note: "Detailed cleaning for healthier spaces",
    icon: Sparkles,
    img: cleaningImg.url,
    items: [
      "Deep Cleaning Services",
      "Water Reservoir Cleaning",
      "Carpet & Upholstery Cleaning",
      "Washroom Deep Cleaning",
      "Floor & Glass Cleaning",
      "Façade Cleaning",
    ],
  },
  {
    key: "housekeeping-manpower",
    title: "Cleaning/Housekeeping Manpower Supply",
    note: "Trained people, effective supervision",
    icon: Users,
    img: facilitiesImg.url,
    items: ["Office Cleaners", "Building Cleaners", "Housekeeping Staff", "Washroom Attendants", "Cleaning Supervisors"],
  },
  {
    key: "security-manpower",
    title: "Security Manpower Supply",
    note: "Reliable protection for every property",
    icon: ShieldCheck,
    img: securityImg.url,
    items: [
      "Corporate Office Security Guards",
      "Commercial Building Security",
      "Residential Building Security",
      "Factory/Industry Security",
      "Security Supervisor",
    ],
  },
  {
    key: "integrated-support",
    title: "Integrated Facility Support",
    note: "One management platform for your facility",
    icon: Building2,
    img: heroImg.url,
    items: [
      "Daily Cleaning Management",
      "Periodic Deep Cleaning",
      "Building Housekeeping",
      "Customized Facility Management Solutions",
    ],
  },
  {
    key: "property-solutions",
    title: "Other Property Solutions",
    note: "Practical support beyond facility care",
    icon: KeyRound,
    img: heroImg.url,
    items: ["Tenancy Agreement", "Rental Agent", "Interior Design Solutions for Office, Shop & Residence"],
  },
  {
    key: "maintenance-support",
    title: "Facilities Maintenance & Technical Support",
    note: "Keep every essential system running",
    icon: Wrench,
    img: facilitiesImg.url,
    items: ["Building Maintenance", "Electrical & Plumbing Support", "Regular Maintenance & Repair", "Utility & Technical Support"],
  },
];

const WHY_US = [
  { title: "Trained & Supervised Manpower", icon: Users, text: "Skilled people backed by disciplined supervision and operational control." },
  { title: "Professional Service Standards", icon: Award, text: "Consistent quality, accountability and professional delivery at every step." },
  { title: "Customized Service Packages", icon: Settings, text: "Efficient solutions shaped around your property's unique requirements." },
  { title: "Reliable Service Delivery", icon: Handshake, text: "Dependable support built on integrity, trust and clear responsibility." },
  { title: "Competitive & Transparent Pricing", icon: Coins, text: "Cost-effective service plans with clear scope and honest communication." },
  { title: "Dedicated Client Support", icon: Headphones, text: "Responsive coordination focused on your satisfaction and long-term partnership." },
];

const VALUES = [
  { title: "Integrity", icon: ShieldCheck, text: "Transparency, honesty and ethical business practices." },
  { title: "Excellence", icon: Award, text: "Superior service quality and performance." },
  { title: "Professionalism", icon: BadgeCheck, text: "Expertise, discipline and accountability." },
  { title: "Sustainability", icon: Leaf, text: "Responsible resources and conscious operations." },
  { title: "Customer Focus", icon: HeartHandshake, text: "Your needs and satisfaction at the heart of our work." },
];

const HERO_PILLARS = [
  { title: "Clean Space", icon: Sparkles },
  { title: "Safe Environment", icon: ShieldCheck },
  { title: "Better Living", icon: Building2 },
];

const FOOTER_GROUPS = [SERVICES.slice(0, 2), SERVICES.slice(2, 4), SERVICES.slice(4, 6)];

const Crest = ({ className = "" }: { className?: string }) => (
  <span className={`crest-plate grid shrink-0 place-items-center p-1.5 shadow-lg shadow-primary/20 ring-1 ring-border ${className}`}>
    <img src={logoAsset.url} alt="PMS — Property Management Service" className="h-full w-auto" loading="eager" decoding="async" />
  </span>
);

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <Crest className="h-12 w-12 rounded-2xl" />
    <div className="leading-tight">
      <div className="font-display text-lg font-extrabold tracking-wide text-secondary">PMS</div>
      <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Property Management Service</div>
    </div>
  </div>
);

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95";
const btnPrimary = `${btn} bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-lg shadow-primary/25 hover:-translate-y-0.5 hover:shadow-primary/40`;
const btnGlass = `${btn} glass hover:border-primary/60 hover:bg-primary/10`;

export default function Index() {
  const [service, setService] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", date: "" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target))),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const bookCategory = (first: string) => {
    setService(first);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !service) return toast.error("Please add your name, phone and the service you need.");
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: "not-provided@pms.local",
      subject: `Service request: ${service}`,
      message: `Service: ${service}\nPreferred date: ${form.date || "Flexible"}`,
    });
    setSending(false);
    if (error) return toast.error("Sorry, your request couldn't be sent. Please call or WhatsApp us instead.");
    const text = `Hello PMS! I'd like to book a service.\nName: ${form.name}\nPhone: ${form.phone}\nService: ${service}\nPreferred date: ${form.date || "Flexible"}`;
    setDone(`${WA}?text=${encodeURIComponent(text)}`);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(PHONE);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const input = "w-full rounded-xl glass px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary/70 focus:ring-2 focus:ring-primary/30";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--card))_0%,hsl(var(--background))_65%)]" />
      <div aria-hidden className="orb left-[-10%] top-[4%] h-96 w-96 bg-primary" />
      <div aria-hidden className="orb right-[-8%] top-[34%] h-[28rem] w-[28rem] bg-secondary [animation-delay:-5s]" />
      <div aria-hidden className="orb bottom-[8%] left-[18%] h-72 w-72 bg-primary-glow [animation-delay:-9s]" />

      <header className="sticky top-0 z-40 border-b border-border bg-background/75 backdrop-blur-xl">
        <nav className="container flex h-16 items-center justify-between gap-4 px-4" aria-label="Main navigation">
          <a href="#top" aria-label="PMS home"><Logo /></a>
          <div className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
            {[["About", "#about"], ["Services", "#services"], ["Why PMS", "#why"], ["Book Now", "#book"]].map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-primary">{label}</a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a href={WA} target="_blank" rel="noreferrer" className={`${btnGlass} hidden xl:inline-flex`}><Phone className="h-4 w-4 text-primary" />Call / WhatsApp</a>
            <a href="#book" className={btnPrimary}>Get a Quote</a>
          </div>
        </nav>
      </header>

      <main id="top" className="relative z-10">
        <section className="container grid items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:py-28">
          <div className="reveal">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-secondary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />Established 2025 • Bangladesh
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] text-secondary sm:text-6xl">
              Integrated Facilities <span className="text-gradient-brand shimmer">Management Service</span>
            </h1>
            <p className="mt-5 text-lg font-bold text-primary">Your Trusted Partner for Cleaner, Safer & Better Managed Environment</p>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Professional cleaning, housekeeping, security manpower and integrated facility support — managed by one experienced team.
            </p>
            <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.16em] text-accent">Your Property Our Priority</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {HERO_PILLARS.map(({ title, icon: Icon }) => (
                <span key={title} className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"><Icon className="h-4 w-4 text-primary" />{title}</span>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#book" className={`${btnPrimary} px-7 py-3.5 text-base`}>Book a Service <ArrowRight className="h-4 w-4" /></a>
              <a href={WA} target="_blank" rel="noreferrer" className={`${btnGlass} px-7 py-3.5 text-base`}><MessageCircle className="h-5 w-5 text-primary" />WhatsApp: {PHONE}</a>
            </div>
          </div>

          <div className="reveal [transition-delay:150ms]">
            <div className="glass glass-hover overflow-hidden rounded-3xl shadow-2xl shadow-secondary/15">
              <div className="relative h-56 overflow-hidden">
                <img src={heroImg.url} alt="A clean, professionally managed modern commercial building" className="kenburns h-full w-full object-cover" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                <Crest className="float-slow absolute bottom-4 left-6 h-20 w-20 rounded-3xl p-2.5" />
              </div>
              <div className="p-8 pt-4">
                <h2 className="mt-6 text-2xl font-bold text-secondary">Setting a New Standard</h2>
                <p className="mt-2 text-sm text-muted-foreground">Professional expertise, skilled manpower and effective supervision for every property.</p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[["2025", "Established"], ["6", "Service categories"], ["1", "Integrated team"]].map(([number, label]) => (
                    <div key={label} className="glass rounded-2xl p-4 text-center">
                      <div className="font-display text-2xl font-extrabold text-gradient-brand">{number}</div>
                      <div className="mt-1 text-[11px] text-muted-foreground">{label}</div>
                    </div>
                  ))}
                </div>
                <ul className="mt-6 space-y-2.5 text-sm font-medium">
                  {["Trained & supervised manpower", "Customized service packages", "Dedicated client support"].map((text) => (
                    <li key={text} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{text}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="relative overflow-hidden border-y border-border bg-card/60 py-4 backdrop-blur-md">
          <div className="marquee flex w-max gap-10 text-sm font-semibold uppercase tracking-widest text-secondary">
            {[0, 1].map((copyIndex) => SERVICES.flatMap((category) => category.items).map((item) => (
              <span key={copyIndex + item} className="flex items-center gap-10">{item}<Sparkles className="h-3.5 w-3.5 text-primary" /></span>
            )))}
          </div>
        </div>

        <section id="about" className="container scroll-mt-20 px-4 py-20">
          <div className="grid items-start gap-8 lg:grid-cols-5">
            <div className="reveal lg:col-span-2">
              <p className="text-sm font-bold uppercase tracking-widest text-primary">About PMS</p>
              <h2 className="mt-3 text-3xl font-bold text-secondary sm:text-4xl">Redefining Facilities Management in Bangladesh</h2>
              <p className="mt-5 leading-7 text-muted-foreground">
                Established in 2025 by experienced and dedicated professionals, PMS introduces a higher standard of professional, integrated and innovative Facilities Management services in Bangladesh.
              </p>
              <p className="mt-4 leading-7 text-muted-foreground">
                We create better environments, support business operations and build lasting relationships through trust, professionalism and excellence.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
              <article className="reveal glass glass-hover rounded-3xl p-7">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 ring-1 ring-primary/25"><Eye className="h-6 w-6 text-primary" /></div>
                <h3 className="mt-5 text-xl font-bold text-secondary">Our Vision</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  To become one of Bangladesh's leading and most trusted Facilities Management companies, creating cleaner, safer, smarter and more sustainable environments.
                </p>
              </article>
              <article className="reveal glass glass-hover rounded-3xl p-7 [transition-delay:120ms]">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary/10 ring-1 ring-secondary/25"><Target className="h-6 w-6 text-secondary" /></div>
                <h3 className="mt-5 text-xl font-bold text-secondary">Our Mission</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  To deliver comprehensive, reliable and high-quality solutions through professional excellence, integrated services, innovation and long-term partnerships.
                </p>
              </article>
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {VALUES.map(({ title, icon: Icon, text }, index) => (
              <div key={title} className="reveal glass glass-hover rounded-2xl p-5" style={{ transitionDelay: `${index * 80}ms` }}>
                <Icon className="h-5 w-5 text-primary" />
                <h3 className="mt-3 font-bold text-secondary">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="container scroll-mt-20 px-4 py-20">
          <div className="reveal text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">Our Services</p>
            <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold text-secondary sm:text-4xl">Complete Care for Your Property, People and Operations</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Six integrated service categories, customized around your organization's requirements.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ key, title, note, icon: Icon, items, img }, index) => (
              <article key={key} className="group reveal glass glass-hover flex flex-col overflow-hidden rounded-3xl" style={{ transitionDelay: `${(index % 3) * 100}ms` }}>
                <div className="relative h-44 overflow-hidden">
                  <img src={img} alt={title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="-mt-8 flex flex-1 flex-col px-7 pb-7">
                  <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-card ring-1 ring-primary/40 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"><Icon className="h-6 w-6 text-primary" /></div>
                  <h3 className="mt-5 text-xl font-bold leading-7 text-secondary">{title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{note}</p>
                  <ul className="mt-5 flex-1 space-y-2 text-sm">
                    {items.map((item) => <li key={item} className="flex items-start gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>)}
                  </ul>
                  <button onClick={() => bookCategory(items[0])} className={`${btnPrimary} mt-6 w-full`}>Book Now</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="why" className="container scroll-mt-20 px-4 py-20">
          <div className="reveal text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">Why Choose Us?</p>
            <h2 className="mt-3 text-3xl font-bold text-secondary sm:text-4xl">Professional Care You Can Count On</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map(({ title, icon: Icon, text }, index) => (
              <article key={title} className="reveal glass glass-hover rounded-3xl p-7" style={{ transitionDelay: `${(index % 3) * 100}ms` }}>
                <div className="pulse-ring grid h-14 w-14 place-items-center rounded-full bg-primary/10 ring-1 ring-primary/30"><Icon className="h-7 w-7 text-primary" /></div>
                <h3 className="mt-5 text-xl font-bold text-secondary">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
          <div className="reveal commitment-gradient mt-10 rounded-3xl p-8 text-center text-primary-foreground shadow-xl shadow-secondary/20 sm:p-10">
            <ClipboardCheck className="mx-auto h-9 w-9" />
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em]">Our Commitment</p>
            <h3 className="mx-auto mt-3 max-w-4xl text-2xl font-bold leading-9 sm:text-3xl">To maintain clean, hygienic, safe and professionally managed environments for our valued clients.</h3>
          </div>
        </section>

        <section id="book" className="container scroll-mt-20 px-4 py-20">
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="reveal glass rounded-3xl p-7 lg:col-span-3">
              <p className="text-sm font-bold uppercase tracking-widest text-primary">Get a Quote</p>
              <h2 className="mt-2 text-2xl font-bold text-secondary sm:text-3xl">Quick Service Request</h2>
              <p className="mt-1 text-sm text-muted-foreground">Tell us what you need — our team will get back to you.</p>
              {done ? (
                <div className="mt-8 rounded-2xl border border-primary/40 bg-primary/10 p-6 text-center">
                  <Check className="mx-auto h-10 w-10 text-primary" />
                  <h3 className="mt-3 text-xl font-bold text-secondary">Request received!</h3>
                  <p className="mt-1 text-sm text-muted-foreground">For the fastest reply, send your details to us on WhatsApp too.</p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a href={done} target="_blank" rel="noreferrer" className={btnPrimary}><MessageCircle className="h-4 w-4" />Send via WhatsApp</a>
                    <button onClick={() => { setDone(null); setForm({ name: "", phone: "", date: "" }); setService(""); }} className={btnGlass}>New request</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium">Name<input className={`${input} mt-1.5`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" maxLength={100} /></label>
                  <label className="text-sm font-medium">Phone / WhatsApp<input className={`${input} mt-1.5`} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+880 ..." maxLength={30} /></label>
                  <label className="text-sm font-medium">Service Needed
                    <select className={`${input} mt-1.5 [&_option]:bg-card`} value={service} onChange={(e) => setService(e.target.value)}>
                      <option value="">Select a service</option>
                      {SERVICES.map((category) => <optgroup key={category.key} label={category.title}>{category.items.map((item) => <option key={item}>{item}</option>)}</optgroup>)}
                    </select>
                  </label>
                  <label className="text-sm font-medium">Preferred Date<input type="date" className={`${input} mt-1.5 [color-scheme:light]`} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
                  <button disabled={sending} className={`${btnPrimary} py-3.5 sm:col-span-2`}>{sending ? "Sending..." : "Request Service"}</button>
                </form>
              )}
            </div>
            <div className="reveal glass flex flex-col justify-center rounded-3xl p-7 lg:col-span-2 [transition-delay:150ms]">
              <p className="text-sm font-bold uppercase tracking-widest text-primary">Contact Us</p>
              <h3 className="mt-2 text-xl font-bold text-secondary">Call / WhatsApp</h3>
              <p className="mt-2 font-display text-3xl font-extrabold text-gradient-brand">{PHONE}</p>
              <p className="mt-5 flex items-start gap-2 text-sm leading-6 text-muted-foreground"><MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />{ADDRESS}</p>
              <div className="mt-6 grid gap-3">
                <a href={TEL} className={btnPrimary}><Phone className="h-4 w-4" />Call Now</a>
                <a href={WA} target="_blank" rel="noreferrer" className={btnGlass}><MessageCircle className="h-4 w-4 text-primary" />WhatsApp</a>
                <button onClick={copy} className={btnGlass}>{copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}{copied ? "Copied!" : "Copy Number"}</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 mt-10 overflow-hidden border-t border-border bg-card/70 backdrop-blur-xl">
        <div aria-hidden className="orb -bottom-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 bg-primary" />
        <div className="container relative px-4 pt-16">
          <div className="reveal commitment-gradient flex flex-col items-center justify-between gap-6 rounded-3xl p-8 text-center text-primary-foreground md:flex-row md:text-left">
            <div>
              <h3 className="text-2xl font-bold">Need a hand with your property?</h3>
              <p className="mt-1 text-sm text-primary-foreground/85">Call or WhatsApp us to discuss a customized service package.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={TEL} className={`${btn} bg-card text-secondary shadow-lg hover:-translate-y-0.5`}><Phone className="h-4 w-4" />Call Now</a>
              <a href={WA} target="_blank" rel="noreferrer" className={`${btn} border border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground`}><MessageCircle className="h-4 w-4" />WhatsApp</a>
            </div>
          </div>

          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
            <div className="reveal">
              <Logo />
              <p className="mt-4 font-bold text-secondary">Your Property Our Priority</p>
              <p className="mt-1 text-sm text-muted-foreground">Clean Space | Safe Environment | Better Living</p>
              <p className="mt-4 text-xs leading-5 text-muted-foreground">Established 2025<br />Redefining Facilities Management in Bangladesh.</p>
            </div>
            {FOOTER_GROUPS.map((group, groupIndex) => (
              <div key={group[0].key} className="reveal" style={{ transitionDelay: `${(groupIndex + 1) * 80}ms` }}>
                {group.map((category) => (
                  <div key={category.key} className="mb-7">
                    <h4 className="font-display text-sm font-bold leading-6 text-secondary">{category.title}</h4>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      {category.items.map((item) => <li key={item}><button onClick={() => bookCategory(item)} className="link-slide text-left hover:text-primary">{item}</button></li>)}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
            <div className="reveal [transition-delay:300ms]">
              <h4 className="font-display font-bold text-secondary">Contact</h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li><a href={TEL} className="flex items-start gap-2 hover:text-primary"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{PHONE}</a></li>
                <li><a href={WA} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary"><MessageCircle className="h-4 w-4 text-primary" />WhatsApp chat</a></li>
                <li className="flex items-start gap-2 leading-6 text-muted-foreground"><MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />{ADDRESS}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} PMS — Property Management Service. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              {[["About", "#about"], ["Services", "#services"], ["Why PMS", "#why"], ["Book Now", "#book"]].map(([label, href]) => <a key={href} href={href} className="hover:text-primary">{label}</a>)}
              <a href="#top" aria-label="Back to top" className="glass grid h-8 w-8 place-items-center rounded-full transition hover:-translate-y-1 hover:border-primary/60"><ArrowUp className="h-4 w-4 text-primary" /></a>
            </div>
          </div>
        </div>
      </footer>

      <a href={WA} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="wa-pulse fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30 transition hover:scale-110">
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}

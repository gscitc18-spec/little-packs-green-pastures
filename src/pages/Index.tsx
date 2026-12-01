import { useEffect, useState } from "react";
import { Phone, MessageCircle, Copy, Check, Sparkles, Wrench, MapPin, ArrowUp, Clock, ShieldCheck, Leaf, HeartHandshake, BadgeCheck, ArrowRight } from "lucide-react";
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

const SERVICES = [
  { key: "cleaning", title: "Professional Cleaning Services", note: "Clean Space | Healthy Life | Better Living", icon: Sparkles, img: cleaningImg.url,
    items: ["Deep Cleaning", "Bathroom Cleaning", "Water Tank Cleaning", "Safety Tank Cleaning", "Sofa Cleaning", "Glass Cleaning", "Floor Cleaning"] },
  { key: "facilities", title: "Facilities Services", note: "Keep every system running", icon: Wrench, img: facilitiesImg.url,
    items: ["Building Maintenance", "Electrical & Plumbing Support", "Regular Maintenance & Repair", "Utility & Technical Support"] },
  { key: "security", title: "Security Services", note: "Protection around the clock", icon: ShieldCheck, img: securityImg.url,
    items: ["Professional Security Guard", "Access Control & Monitoring", "24/7 Security Support", "Safety & Surveillance"] },
];

const PILLARS = [
  { title: "Clean Environment", icon: Leaf, text: "Trained crews and safe products leave homes and offices spotless, fresh and hygienic." },
  { title: "Safe Family", icon: HeartHandshake, text: "Vetted guards, access control and monitoring keep the people you love protected." },
  { title: "Trusted Service", icon: BadgeCheck, text: "One reliable team for cleaning, maintenance and security — on time, every time." },
];

const Crest = ({ className = "" }: { className?: string }) => (
  <span className={`grid shrink-0 place-items-center bg-white p-1.5 shadow-lg shadow-primary/30 ring-1 ring-white/70 ${className}`}>
    <img src={logoAsset.url} alt="PMS — Property Management Service" className="h-full w-auto" loading="eager" decoding="async" />
  </span>
);

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <Crest className="h-12 w-12 rounded-2xl" />
    <div className="leading-tight">
      <div className="font-display text-lg font-extrabold tracking-wide">PMS</div>
      <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Property Management Service</div>
    </div>
  </div>
);

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95";
const btnPrimary = `${btn} bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5`;
const btnGlass = `${btn} glass hover:border-primary/60 hover:bg-foreground/10`;

export default function Index() {
  const [service, setService] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", date: "" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const bookCategory = (first: string) => { setService(first); document.getElementById("book")?.scrollIntoView({ behavior: "smooth" }); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !service) return toast.error("Please add your name, phone and the service you need.");
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: form.name.trim(), phone: form.phone.trim(), email: "not-provided@pms.local",
      subject: `Service request: ${service}`, message: `Service: ${service}\nPreferred date: ${form.date || "Flexible"}`,
    });
    setSending(false);
    if (error) return toast.error("Sorry, your request couldn't be sent. Please call or WhatsApp us instead.");
    const text = `Hello PMS! I'd like to book a service.\nName: ${form.name}\nPhone: ${form.phone}\nService: ${service}\nPreferred date: ${form.date || "Flexible"}`;
    setDone(`${WA}?text=${encodeURIComponent(text)}`);
  };

  const copy = async () => { await navigator.clipboard.writeText(PHONE); setCopied(true); setTimeout(() => setCopied(false), 1800); };
  const input = "w-full rounded-xl glass px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary/70 focus:ring-2 focus:ring-primary/30";

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--card))_0%,hsl(var(--background))_60%)]" />
      <div aria-hidden className="orb left-[-10%] top-[5%] h-96 w-96 bg-primary" />
      <div aria-hidden className="orb right-[-8%] top-[35%] h-[28rem] w-[28rem] bg-secondary [animation-delay:-5s]" />
      <div aria-hidden className="orb bottom-[10%] left-[20%] h-72 w-72 bg-accent opacity-20 [animation-delay:-9s]" />

      <header className="sticky top-0 z-40 border-b border-border bg-background/50 backdrop-blur-xl">
        <nav className="container flex h-16 items-center justify-between gap-4 px-4">
          <a href="#top"><Logo /></a>
          <div className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            {[["Services", "#services"], ["Why PMS", "#why"], ["Book Now", "#book"]].map(([l, h]) => (
              <a key={h} href={h} className="transition hover:text-primary">{l}</a>))}
          </div>
          <div className="flex items-center gap-2">
            <a href={WA} target="_blank" rel="noreferrer" className={`${btnGlass} hidden lg:inline-flex`}><Phone className="h-4 w-4 text-primary" />Call / WhatsApp</a>
            <a href="#book" className={btnPrimary}>Get a Quote</a>
          </div>
        </nav>
      </header>

      <main id="top" className="relative z-10">
        <section className="container grid items-center gap-12 px-4 py-20 lg:grid-cols-2 lg:py-28">
          <div className="reveal">
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-muted-foreground"><span className="h-2 w-2 animate-pulse rounded-full bg-primary" />Cleaning • Facilities • Security</span>
            <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] sm:text-6xl">Your Property <span className="text-gradient-brand shimmer">Our Priority</span></h1>
            <p className="mt-5 text-lg font-semibold text-primary">Clean Space | Healthy Life | Better Living</p>
            <p className="mt-3 max-w-xl text-muted-foreground">All-in-one residential & commercial cleaning, facility maintenance, and 24/7 security services.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              {PILLARS.map(({ title, icon: I }) => <span key={title} className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm"><I className="h-4 w-4 text-primary" />{title}</span>)}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#book" className={`${btnPrimary} px-7 py-3.5 text-base`}>Book a Service <ArrowRight className="h-4 w-4" /></a>
              <a href={WA} target="_blank" rel="noreferrer" className={`${btnGlass} px-7 py-3.5 text-base`}><MessageCircle className="h-5 w-5 text-primary" />WhatsApp: {PHONE}</a>
            </div>
          </div>
          <div className="reveal [transition-delay:150ms]">
            <div className="glass glass-hover overflow-hidden rounded-3xl shadow-2xl">
              <div className="relative h-52 overflow-hidden">
                <img src={heroImg.url} alt="Well-kept modern residential building" className="kenburns h-full w-full object-cover" loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                <Crest className="float-slow absolute bottom-4 left-6 h-20 w-20 rounded-3xl p-2.5" />
              </div>
              <div className="p-8 pt-4">
              <h2 className="mt-6 text-2xl font-bold">The PMS Promise</h2>
              <p className="mt-2 text-sm text-muted-foreground">One trusted partner to keep your property clean, maintained and secure.</p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[["3", "Service lines"], ["24/7", "Security support"], ["15+", "Specialist services"]].map(([n, l]) => (
                  <div key={l} className="glass rounded-2xl p-4 text-center"><div className="font-display text-2xl font-extrabold text-gradient-brand">{n}</div><div className="mt-1 text-[11px] text-muted-foreground">{l}</div></div>))}
              </div>
              <ul className="mt-6 space-y-2.5 text-sm">
                {["Homes, offices & commercial buildings", "Trained, verified staff", "Quick booking by call or WhatsApp"].map((t) => <li key={t} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" />{t}</li>)}
              </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="relative overflow-hidden border-y border-border bg-background/30 py-4 backdrop-blur-md">
          <div className="marquee flex w-max gap-10 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            {[0, 1].map((k) => SERVICES.flatMap((c) => c.items).map((s) => <span key={k + s} className="flex items-center gap-10">{s}<Sparkles className="h-3.5 w-3.5 text-primary" /></span>))}
          </div>
        </div>

        <section id="services" className="container scroll-mt-20 px-4 py-20">
          <div className="reveal text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Our Services</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold sm:text-4xl">We Provide All Types of Cleaning, Facilities & Security Services</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.map(({ key, title, note, icon: I, items, img }, i) => (
              <div key={key} className="group reveal glass glass-hover flex flex-col overflow-hidden rounded-3xl" style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="relative h-44 overflow-hidden">
                  <img src={img} alt={title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>
                <div className="-mt-8 flex flex-1 flex-col px-7 pb-7">
                <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-card ring-1 ring-primary/40 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"><I className="h-6 w-6 text-primary" /></div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{note}</p>
                <ul className="mt-5 flex-1 space-y-2 text-sm">
                  {items.map((s) => <li key={s} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{s}</li>)}
                </ul>
                <button onClick={() => bookCategory(items[0])} className={`${btnPrimary} mt-6 w-full`}>Book Now</button>
                </div>
              </div>))}
          </div>
        </section>

        <section id="why" className="container scroll-mt-20 px-4 py-20">
          <div className="reveal text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Why PMS</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Care you can count on</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PILLARS.map(({ title, icon: I, text }, i) => (
              <div key={title} className="reveal glass glass-hover rounded-3xl p-7 text-center" style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="pulse-ring mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary/15 ring-1 ring-primary/40"><I className="h-7 w-7 text-primary" /></div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>))}
          </div>
        </section>

        <section id="book" className="container scroll-mt-20 px-4 py-20">
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="reveal glass rounded-3xl p-7 lg:col-span-3">
              <h2 className="text-2xl font-bold sm:text-3xl">Quick Service Request</h2>
              <p className="mt-1 text-sm text-muted-foreground">Tell us what you need — we'll get back to you fast.</p>
              {done ? (
                <div className="mt-8 rounded-2xl border border-primary/40 bg-primary/10 p-6 text-center">
                  <Check className="mx-auto h-10 w-10 text-primary" />
                  <h3 className="mt-3 text-xl font-bold">Request received!</h3>
                  <p className="mt-1 text-sm text-muted-foreground">For the fastest reply, send your details to us on WhatsApp too.</p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a href={done} target="_blank" rel="noreferrer" className={btnPrimary}><MessageCircle className="h-4 w-4" />Send via WhatsApp</a>
                    <button onClick={() => { setDone(null); setForm({ name: "", phone: "", date: "" }); setService(""); }} className={btnGlass}>New request</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm">Name<input className={`${input} mt-1.5`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your full name" maxLength={100} /></label>
                  <label className="text-sm">Phone / WhatsApp<input className={`${input} mt-1.5`} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+880 ..." maxLength={30} /></label>
                  <label className="text-sm">Service Needed
                    <select className={`${input} mt-1.5 [&_option]:bg-card`} value={service} onChange={(e) => setService(e.target.value)}>
                      <option value="">Select a service</option>
                      {SERVICES.map((c) => <optgroup key={c.key} label={c.title}>{c.items.map((s) => <option key={s}>{s}</option>)}</optgroup>)}
                    </select></label>
                  <label className="text-sm">Preferred Date<input type="date" className={`${input} mt-1.5 [color-scheme:dark]`} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label>
                  <button disabled={sending} className={`${btnPrimary} py-3.5 sm:col-span-2`}>{sending ? "Sending..." : "Request Service"}</button>
                </form>)}
            </div>
            <div className="reveal glass flex flex-col justify-center rounded-3xl p-7 lg:col-span-2 [transition-delay:150ms]">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Direct Contact</p>
              <h3 className="mt-2 text-xl font-bold">Call / WhatsApp</h3>
              <p className="mt-2 font-display text-3xl font-extrabold text-gradient-brand">{PHONE}</p>
              <div className="mt-6 grid gap-3">
                <a href={TEL} className={btnPrimary}><Phone className="h-4 w-4" />Call Now</a>
                <a href={WA} target="_blank" rel="noreferrer" className={btnGlass}><MessageCircle className="h-4 w-4 text-primary" />WhatsApp</a>
                <button onClick={copy} className={btnGlass}>{copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}{copied ? "Copied!" : "Copy Number"}</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 mt-10 overflow-hidden border-t border-border bg-background/40 backdrop-blur-xl">
        <div aria-hidden className="orb -bottom-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 bg-primary opacity-25" />
        <div className="container relative px-4 pt-16">
          <div className="reveal glass flex flex-col items-center justify-between gap-6 rounded-3xl p-8 text-center md:flex-row md:text-left">
            <div>
              <h3 className="text-2xl font-bold">Need a hand with your property?</h3>
              <p className="mt-1 text-sm text-muted-foreground">Call or WhatsApp us — we reply fast.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={TEL} className={btnPrimary}><Phone className="h-4 w-4" />Call Now</a>
              <a href={WA} target="_blank" rel="noreferrer" className={btnGlass}><MessageCircle className="h-4 w-4 text-primary" />WhatsApp</a>
            </div>
          </div>

          <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
            <div className="reveal">
              <Logo />
              <p className="mt-4 font-semibold">Your Property Our Priority</p>
              <p className="mt-1 text-sm text-muted-foreground">Clean Space | Healthy Life | Better Living</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {PILLARS.map(({ title, icon: I }) => <span key={title} className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px]"><I className="h-3 w-3 text-primary" />{title}</span>)}
              </div>
            </div>
            {SERVICES.slice(0, 2).map((c, i) => (
              <div key={c.key} className="reveal" style={{ transitionDelay: `${(i + 1) * 100}ms` }}>
                <h4 className="font-display font-bold">{c.title}</h4>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {c.items.map((s) => <li key={s}><button onClick={() => bookCategory(s)} className="link-slide text-left hover:text-primary">{s}</button></li>)}
                </ul>
              </div>))}
            <div className="reveal [transition-delay:300ms]">
              <h4 className="font-display font-bold">{SERVICES[2].title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {SERVICES[2].items.map((s) => <li key={s}><button onClick={() => bookCategory(s)} className="link-slide text-left hover:text-primary">{s}</button></li>)}
              </ul>
              <h4 className="mt-8 font-display font-bold">Contact</h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href={TEL} className="flex items-center gap-2 hover:text-primary"><Phone className="h-4 w-4 text-primary" />{PHONE}</a></li>
                <li><a href={WA} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary"><MessageCircle className="h-4 w-4 text-primary" />WhatsApp chat</a></li>
                <li className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4 text-primary" />24/7 security support</li>
                <li className="flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4 text-primary" />Bangladesh</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} PMS — Property Management Service. All rights reserved.</p>
            <div className="flex items-center gap-5">
              {[["Services", "#services"], ["Why PMS", "#why"], ["Book Now", "#book"]].map(([l, h]) => <a key={h} href={h} className="hover:text-primary">{l}</a>)}
              <a href="#top" aria-label="Back to top" className="glass grid h-8 w-8 place-items-center rounded-full transition hover:-translate-y-1 hover:border-primary/60"><ArrowUp className="h-4 w-4 text-primary" /></a>
            </div>
          </div>
        </div>
      </footer>

      <a href={WA} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="wa-pulse glass fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full border-primary/50 shadow-xl shadow-primary/30 transition hover:scale-110">
        <MessageCircle className="h-6 w-6 text-primary" />
      </a>
    </div>
  );
}

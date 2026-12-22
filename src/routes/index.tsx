import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COURTRESERVE_URL, regularRates, useEarlyBirdOpen } from "@/lib/naits-membership";
import heroImage from "@/assets/indoor-tennis-community.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "NAITS Membership & Westwood Indoor Tennis | Nanaimo" },
    { name: "description", content: "Membership, winter court fees and planned reopening dates for Westwood Lake indoor tennis, as reported by NAITS." },
    { property: "og:title", content: "NAITS operating agreement approved | Westwood indoor tennis" },
    { property: "og:description", content: "Track the current status, evidence, sources and next steps for year-round indoor tennis in Nanaimo." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://www.nanaimotennis.ca/" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://www.nanaimotennis.ca/" }] }),
  component: Index,
});


// Temporary celebration: expires at the start of December 22, Nanaimo time (PST).
const CELEBRATION_END = Date.parse("2026-12-22T00:00:00-08:00");
let celebrationPlayed = false;

function CelebrationFireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas || motion.matches || Date.now() >= CELEBRATION_END || celebrationPlayed) return;
    try {
      if (sessionStorage.getItem("naits-celebration-2026")) return;
    } catch { /* Storage may be unavailable; in-memory guard still applies. */ }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = 0, height = 0, raf = 0, started = 0, last = 0, burst = 0;
    let stopped = false;
    const colors = ["#F4D88C", "#E2B65B", "#FFF5DC"];
    type Particle = { x: number; y: number; vx: number; vy: number; age: number; life: number; color: string; size: number };
    let particles: Particle[] = [];
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const stop = () => {
      stopped = true;
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, width, height);
      particles = [];
    };
    const onMotion = () => { if (motion.matches) stop(); };
    const onVisibility = () => { if (document.hidden) stop(); };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", onVisibility);

    const draw = (now: number) => {
      if (stopped || motion.matches || document.hidden || Date.now() >= CELEBRATION_END) { stop(); return; }
      if (!started) {
        started = now;
        last = now;
        celebrationPlayed = true;
        try { sessionStorage.setItem("naits-celebration-2026", "1"); } catch { /* Optional persistence. */ }
      }
      const elapsed = now - started;
      if (elapsed >= 4800) { stop(); return; }
      const dt = Math.min((now - last) / 16.67, 2);
      last = now;
      ctx.clearRect(0, 0, width, height);
      const schedule = [100, 700, 1350, 2050, 2700];
      if (burst < schedule.length && elapsed >= schedule[burst]) {
        const mobile = width < 640;
        const x = width * (mobile ? [0.85, 0.18, 0.78, 0.12, 0.88][burst] : [0.82, 0.15, 0.91, 0.27, 0.76][burst]);
        const y = height * [0.23, 0.18, 0.58, 0.75, 0.37][burst];
        const count = mobile ? 24 : 44;
        for (let i = 0; i < count; i++) {
          const angle = i * Math.PI * 2 / count + (Math.random() - 0.5) * 0.16;
          const speed = (0.65 + Math.random() * 1.65) * (mobile ? 0.75 : 1);
          particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: 950 + Math.random() * 750, color: colors[i % colors.length], size: 0.8 + Math.random() * 0.9 });
        }
        burst++;
      }
      for (const p of particles) {
        p.age += dt * 16.67;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= Math.pow(0.99, dt);
        p.vy += 0.014 * dt;
        const alpha = Math.max(0, 1 - p.age / p.life) * Math.min(1, p.age / 150) * 0.75;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      particles = particles.filter(p => p.age < p.life);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      stop();
      observer.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full motion-reduce:hidden" />;
}

function Index() {
  const earlyBirdOpen = useEarlyBirdOpen();
  const rates = [["Individual","$270","$540"],["Couple","$335","$670"],["Family","$400","$800"],["Junior","$120","$240"]];
  return <>
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <img src={heroImage} alt="Community players on the Westwood indoor tennis courts" width={1920} height={1088} fetchPriority="high" loading="eager" decoding="async" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/65" />
      <div className="page-wrap relative flex items-center py-6 sm:min-h-[420px] sm:py-12">
        <CelebrationFireworks />
        <div className="relative max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F4D88C]">A new chapter for Nanaimo tennis</p>
          <h1 className="mt-2 font-serif text-[2rem] leading-[1.12] sm:text-6xl lg:text-7xl">We saved indoor tennis in Nanaimo!</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-primary-foreground/90 sm:text-lg sm:leading-7">NAITS is preparing to take over operations at Westwood Lake on January 1, 2027. CourtReserve registration is now open.</p>
          <p className="mt-2 text-sm font-semibold text-[#F4D88C] sm:text-base">Thank you to everyone who made this possible.</p>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90"><a href={COURTRESERVE_URL} target="_blank" rel="noopener noreferrer">Register on CourtReserve<ArrowUpRight /></a></Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/timeline">Our journey<ArrowRight /></Link></Button>
          </div>
        </div>
      </div>
      <div className="relative border-t border-border bg-card text-foreground">
        <div className="page-wrap grid grid-cols-2 gap-x-4 gap-y-3 py-4 sm:grid-cols-3 lg:grid-cols-5">
          {[["Dec 22","Registration open"],["Dec 27","Early Bird deadline"],["Dec 28","Member bookings"],["Dec 30","Public bookings"],["Jan 2","First bookable day"]].map(([date,label]) => <div key={date}><p className="text-sm font-bold text-primary">{date}</p><p className="text-xs leading-5 text-muted-foreground">{label}</p></div>)}
        </div>
        <div className="page-wrap pb-3 text-xs text-muted-foreground">Registration confirmed December 22; court-booking dates remain planned.</div>
      </div>
    </section>
    <section className="border-b border-border bg-secondary py-6 sm:py-8">
      <div className="page-wrap grid gap-4 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-12">
        <div>
          <p className="eyebrow">NAITS update · December 22</p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl">CourtReserve registration is open!</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Register now to get ready for indoor tennis at Westwood Lake. All players need an account, including block-booking participants.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button asChild><a href={COURTRESERVE_URL} target="_blank" rel="noopener noreferrer">Register on CourtReserve<ArrowUpRight /></a></Button>
            <Button asChild variant="outline"><Link to="/membership" hash="application">Registration instructions<ArrowRight /></Link></Button>
          </div>
        </div>
        <div className="divide-y divide-border rounded-md border border-border bg-card px-4 text-sm leading-6">
          {earlyBirdOpen && <div className="py-3"><strong>Already paid for Early Bird?</strong> Select Pay-As-You-Go. NAITS will update your plan and apply your payment.</div>}
          <div className="py-3"><strong>New members:</strong> {earlyBirdOpen ? "Choose your Early Bird plan and pay through CourtReserve." : "Choose a membership plan through CourtReserve."}</div>
          <div className="py-3"><strong>Pay-As-You-Go players:</strong> Select Pay-As-You-Go and notify Mark Chase.</div>
        </div>
      </div>
    </section>
    <section className="border-b border-border bg-[#F7F0D7] py-7 sm:py-10">
      <div className="page-wrap grid gap-5 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-12">
        <div>
          <p className="eyebrow">{earlyBirdOpen ? "Early Bird · Ends December 27" : "2027 membership"}</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">{earlyBirdOpen ? "Last chance for Early Bird membership." : "Be part of the next chapter."}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{earlyBirdOpen ? "Join at discounted transition rates before regular 2027 membership pricing takes effect. New registrations are already open through CourtReserve. Early Bird pricing ends December 27." : "Regular membership dues are spread evenly over the year. New registrations are through CourtReserve; do not send membership payments by e-transfer."}</p>
          <Button asChild className="mt-4"><Link to="/membership">Membership details<ArrowRight /></Link></Button>
        </div>
        <div>
          <div className="overflow-hidden rounded-md border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-secondary"><tr><th scope="col" className="px-3 py-2 text-left">Membership</th><th scope="col" className="px-3 py-2 text-right">{earlyBirdOpen ? "Through June" : "Per month"}</th><th scope="col" className="px-3 py-2 text-right">{earlyBirdOpen ? "Full year" : "Initial deposit"}</th></tr></thead>
              <tbody className="divide-y divide-border">{(earlyBirdOpen ? rates : regularRates.map(r => [r.name,r.monthly,r.deposit])).map(([name,price,extended]) => <tr key={name}><th scope="row" className="px-3 py-2 text-left font-medium">{name}</th><td className="px-3 py-2 text-right font-semibold tabular-nums">{price}</td><td className="px-3 py-2 text-right font-semibold tabular-nums">{extended}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{earlyBirdOpen ? "Early Bird totals, not monthly fees. Tax included." : "Deposit equals the first three months of dues."}</p>
          {earlyBirdOpen && <p className="mt-2 text-sm font-semibold text-primary">Save $252 in listed dues with a full-year individual Early Bird membership.</p>}
        </div>
      </div>
    </section>
    <section className="border-b border-border bg-background py-7 sm:py-10">
      <div className="page-wrap grid items-center gap-5 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl">Play indoor tennis at Westwood Lake.</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Everyone is welcome. Paid membership is not required for public bookings, but all players must register with CourtReserve.</p>
          <div className="mt-4 flex flex-wrap gap-2"><Button asChild><a href={COURTRESERVE_URL} target="_blank" rel="noopener noreferrer">Book Indoor Courts<ArrowUpRight /></a></Button><Button asChild variant="outline"><Link to="/membership" hash="court-booking">Booking details<ArrowRight /></Link></Button></div>
        </div>
        <div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-md border border-border bg-secondary p-4"><p className="text-sm font-semibold">NAITS members</p><p className="mt-2 font-serif text-3xl font-bold text-primary">$18<span className="text-base font-normal"> / hour</span></p></div>
            <div className="rounded-md border border-border bg-card p-4"><p className="text-sm font-semibold">General public</p><p className="mt-2 font-serif text-3xl font-bold text-primary">$35<span className="text-base font-normal"> / hour</span></p></div>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Winter rates per court. Summer and outdoor rates to be announced.</p>
        </div>
      </div>
    </section>
    <section id="fundraiser" className="border-b border-border bg-background py-7 sm:py-9">
      <div className="page-wrap flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-serif text-2xl sm:text-3xl">Help bring our courts back to life.</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Support the startup costs of reopening the Westwood tennis dome, or share the fundraiser with fellow players.</p></div><Button asChild className="w-fit shrink-0"><a href="https://gofund.me/b33ac78bc" target="_blank" rel="noopener noreferrer">Donate on GoFundMe<ArrowUpRight /></a></Button></div>
    </section>
    <section className="border-b border-border bg-secondary py-8 sm:py-12">
      <div className="page-wrap grid gap-5 lg:grid-cols-2 lg:items-center lg:gap-12">
        <div><h2 className="font-serif text-3xl sm:text-4xl">Together, we made it happen.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">Thank you to everyone who signed, spoke up, volunteered or supported the campaign, and to Nanaimo City Council and City staff for working with the community.</p><div className="mt-4 flex flex-wrap gap-2"><Button asChild variant="outline"><Link to="/timeline">Our journey<ArrowRight /></Link></Button><Button asChild variant="outline"><Link to="/sources">Media &amp; sources<ArrowRight /></Link></Button><Button asChild variant="ghost"><Link to="/evidence">Evidence<ArrowRight /></Link></Button></div></div>
        <div><div className="grid grid-cols-3 divide-x divide-border border-y border-border py-5 text-center">{[["1,200+","Petition signatures"],["2","Community protests"],["4","Indoor courts retained"]].map(([value,label])=><div key={label} className="px-2"><p className="font-serif text-3xl font-semibold text-primary sm:text-4xl">{value}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{label}</p></div>)}</div><p className="mt-2 text-xs text-muted-foreground">Campaign figures reported in <a className="underline underline-offset-2" href="https://mailchi.mp/tennisbc/tennis-bc-insider-october-2026" target="_blank" rel="noreferrer">Tennis BC Insider, October 2026</a>.</p></div>
      </div>
    </section>
    <section className="bg-primary py-7 text-primary-foreground sm:py-9"><div className="page-wrap flex flex-wrap items-center justify-between gap-4"><div><h2 className="font-serif text-2xl sm:text-3xl">See you on the courts.</h2><p className="mt-2 text-sm text-primary-foreground/80">Follow the latest reopening updates.</p></div><Button asChild className="bg-background text-foreground hover:bg-background/90"><Link to="/join">Stay informed<ArrowRight /></Link></Button></div></section>
  </>;
}

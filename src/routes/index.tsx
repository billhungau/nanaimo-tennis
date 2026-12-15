import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/indoor-tennis-community.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "NAITS Early Bird Membership & Westwood Indoor Tennis | Nanaimo" },
    { name: "description", content: "Current public record on the Westwood Lake tennis bubble with the NAITS operating agreement approved as reported by NAITS, Early Bird membership and reopening preparations." },
    { property: "og:title", content: "NAITS operating agreement approved | Westwood indoor tennis" },
    { property: "og:description", content: "Track the current status, evidence, sources and next steps for year-round indoor tennis in Nanaimo." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://www.nanaimotennis.ca/" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://www.nanaimotennis.ca/" }] }),
  component: Index,
});


function Index() {
  const rates = [["Junior","$120"],["Individual adult","$270"],["Couple","$335"],["Family","$400"],["Out of town","$180"]];
  return <>
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <img src={heroImage} alt="Community players on the Westwood indoor tennis courts" width={1920} height={1088} fetchPriority="high" loading="eager" decoding="async" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/65" />
      <div className="page-wrap relative flex min-h-[360px] items-center py-9 sm:min-h-[490px] sm:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F4D88C]">It's official · December 15, 2026</p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.08] sm:text-6xl lg:text-7xl">We saved indoor tennis in Nanaimo!</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/90 sm:text-lg">The Nanaimo Area Indoor Tennis Society (NAITS) has confirmed City approval of its operating agreement for the Westwood Lake tennis dome. Reopening preparations are underway.</p>
          <p className="mt-3 font-semibold text-[#F4D88C]">Thank you to everyone who made this possible.</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90"><Link to="/membership">Become a member<ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/timeline">Our journey<ArrowRight /></Link></Button>
          </div>
        </div>
      </div>
      <div className="relative border-t border-border bg-card text-foreground">
        <div className="page-wrap grid grid-cols-2 divide-x divide-border">
          <div className="flex items-start gap-2 py-4 pr-3 sm:gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ring"/><div><p className="text-sm font-semibold">Agreement approved</p><p className="text-xs leading-5 text-muted-foreground">NAITS · December 15</p></div></div>
          <div className="flex items-start gap-2 py-4 pl-3 sm:gap-3"><Clock3 className="mt-0.5 size-5 shrink-0 text-muted-foreground"/><div><p className="text-sm font-semibold">Reopening preparations</p><p className="text-xs leading-5 text-muted-foreground">Date to be confirmed · <Link to="/the-issue" className="underline underline-offset-2">Details</Link></p></div></div>
        </div>
      </div>
    </section>
    <section className="border-b border-border bg-[#F7F0D7] py-7 sm:py-12">
      <div className="page-wrap grid gap-5 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-12">
        <div><p className="eyebrow">Early Bird membership · Jan–Mar 2027</p><h2 className="mt-2 font-serif text-3xl sm:text-4xl">Be part of the next chapter.</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Join NAITS as we prepare to welcome players back to Westwood Lake.</p><Button asChild className="mt-4"><Link to="/membership">Membership details and application<ArrowRight /></Link></Button></div>
        <div><div className="overflow-hidden rounded-md border border-border bg-card"><table className="w-full text-sm"><thead className="border-b border-border bg-secondary"><tr><th scope="col" className="px-4 py-2 text-left">Membership</th><th scope="col" className="px-4 py-2 text-right">3 months</th></tr></thead><tbody className="divide-y divide-border">{rates.map(([name,price])=><tr key={name}><th scope="row" className="px-4 py-2 text-left font-medium">{name}</th><td className="px-4 py-2 text-right font-semibold tabular-nums">{price}</td></tr>)}</tbody></table></div><p className="mt-2 text-xs text-muted-foreground">Three-month totals, not monthly fees. Tax included.</p></div>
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

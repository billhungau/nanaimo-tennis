import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/page-elements";

const cityAnnouncementUrl = "https://www.nanaimo.ca/NewsReleases/NR261020CouncilVotesToRetainTennisBubbleAsPartOfNewLandAcquisition.html";
const cityLetterUrl = "/city-of-nanaimo-next-steps-westwood-tennis-bubble-2026-10-16.pdf";

export const Route = createFileRoute("/the-issue")({
  head: () => ({ meta: [
    { title: "Current Status | Nanaimo Tennis" },
    { name: "description", content: "Current status of the Westwood Lake indoor tennis facility after Nanaimo City Council voted to retain the tennis bubble." },
    { property: "og:title", content: "Current status of indoor tennis at Westwood Lake" },
    { property: "og:description", content: "NAITS reports City approval of its operating agreement. Reopening preparations are underway." },
    { property: "og:type", content: "article" },
    { property: "og:url", content: "https://www.nanaimotennis.ca/the-issue" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "https://www.nanaimotennis.ca/the-issue" }] }),
  component: IssuePage,
});

function IssuePage() {
  const currentSteps = [
    "Council has voted to support retaining the tennis bubble.",
    "NAITS reported on December 15 that the City had approved its operating contract.",
    "The operating arrangement is to be cost-neutral to the City.",
    "A portion of court time is to be available for public booking.",
    "The former club’s scheduled closure date was November 1, 2026.",
    "The City is scheduled to take possession December 18; NAITS is scheduled to take over operations January 1.",
    "NAITS announced winter rates and a planned CourtReserve rollout December 17.",
    "CourtReserve registration opened December 22 for members and non-members."
  ];

  const openQuestions = [
    "Will the planned member and public booking openings and first bookable day proceed as scheduled?",
    "How much court time will be allocated to public booking?",
    "What will summer indoor and outdoor court rates be?",
    "What arrangement will follow the initial operating term?",
  ];

  return <>
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <img
        src="/20260927_132803.jpg"
        alt="Indoor tennis courts inside the Westwood Lake facility"
        className="absolute inset-0 size-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-primary/78" />
      <div className="page-wrap relative py-16 sm:py-20">
        <p className="eyebrow text-primary-foreground/75">Current status</p>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">NAITS operating agreement approved.</h1>
        <div className="mt-6 max-w-3xl text-base leading-7 text-primary-foreground/88 sm:text-lg">
          <p>On December 15, 2026, the Nanaimo Area Indoor Tennis Society (NAITS) reported receiving confirmation from the City’s real estate director that its operating contract had been approved. Preparations for reopening the Westwood tennis bubble are underway.</p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90"><a href={cityLetterUrl} target="_blank" rel="noreferrer">Read the October 16 City letter<ArrowUpRight /></a></Button>
          <Button asChild size="lg" variant="outline" className="border-primary-foreground/45 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><Link to="/timeline">View timeline<ArrowRight /></Link></Button>
        </div>
      </div>
    </section>

    <section className="section-space">
      <div className="page-wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div><SectionHeading eyebrow="Where things stand" title="From retention to reopening preparations."/></div>
        <div>
          <p className="leading-8 text-muted-foreground">The City's September announcement contemplated removal of the bubble. Council has since changed direction and now supports retaining it. The City's October 16 correspondence identified NAITS as the organization it intended to work with on the draft operating agreement. On December 15, NAITS reported that the City had approved the operating contract. On December 17, NAITS announced winter court rates, regular membership pricing and its planned CourtReserve rollout.</p>
          <p className="mt-5 leading-8 text-muted-foreground">Public access will not continue uninterrupted. November 1 was the scheduled closure date for the former club. The facility is unavailable during the transition. NAITS reports that the City takes possession on December 18 and that NAITS takes over operations January 1, 2027. The first bookable tennis day is planned for January 2.</p>
        </div>
      </div>
    </section>

    <section className="section-space bg-secondary">
      <div className="page-wrap">
        <SectionHeading eyebrow="City decisions and NAITS updates" title="Key developments"/>
        <div className="mt-7 grid gap-3 md:grid-cols-2">
          {currentSteps.map((item) => <div className="flex gap-4 border border-border bg-card px-4 py-4" key={item}><span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"><Check className="size-3.5"/></span><p className="text-sm font-medium leading-6">{item}</p></div>)}
        </div>
      </div>
    </section>

    <section className="relative overflow-hidden text-primary-foreground">
      <img
        src="/20260927_132624.jpg"
        alt="Exterior of the Westwood Lake indoor tennis facility"
        className="absolute inset-0 size-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-primary/82" />
      <div className="page-wrap relative section-space grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="[&_.eyebrow]:text-primary-foreground/70 [&_h2]:text-primary-foreground">
          <SectionHeading eyebrow="What happens next" title="Preparing the facility to reopen."/>
        </div>
        <div className="space-y-5 text-base leading-8 text-primary-foreground/82">
          <p>NAITS has reported City approval of the operating contract. The original Council direction called for a cost-neutral operating model. Under Council's direction, the non-profit operator will be responsible for ongoing operating, maintenance, capital costs and liability associated with the facility.</p>
          <p>Council has also directed that a portion of court time be made available for public booking. NAITS has established winter court rental fees of $18/hour for members and $35/hour for the public. CourtReserve registration is open now; bookings are targeted to open December 28 for members and December 30 for public users, with the first bookable day January 2. Public bookings are available up to 72 hours in advance.</p>
        </div>
      </div>
    </section>

    <section className="section-space bg-background">
      <div className="page-wrap">
        <SectionHeading eyebrow="NAITS update · December 17, 2026" title="Winter court fees and booking policies"/>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {([{label:"Member winter court rate",value:"$18/hour"},{label:"Public winter court rate",value:"$35/hour"},{label:"Member booking window",value:"7 days + 1 hour"},{label:"Public booking window",value:"72 hours"}]).map((item) => <div key={item.label} className="civic-card p-4"><p className="text-xs font-semibold text-muted-foreground">{item.label}</p><p className="mt-2 font-serif text-xl font-bold">{item.value}</p></div>)}
        </div>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">The Board also approved regular block-booking rules and an independent-contractor coaching model. Summer and outdoor court rates are still pending. Outdoor fees require written City approval. The start of booking and coaching services remains subject to operational readiness.</p>
        <Button asChild variant="outline" className="mt-4"><Link to="/membership" hash="court-booking">Court rates and Membership FAQs<ArrowRight /></Link></Button>
      </div>
    </section>
    <section className="section-space bg-secondary">
      <div className="page-wrap grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
        <div><SectionHeading eyebrow="Still unresolved" title="Important details remain to be determined."/><Button asChild className="mt-8"><Link to="/evidence">See the evidence<ArrowRight /></Link></Button></div>
        <div className="border-t border-border">{openQuestions.map((item) => <article key={item} className="border-b border-border py-6"><p className="text-sm leading-6 text-muted-foreground">{item}</p></article>)}</div>
      </div>
    </section>

    <section className="section-space">
      <div className="page-wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <SectionHeading eyebrow="How we got here" title="The earlier campaign remains part of the public record."/>
        <div>
          <p className="leading-8 text-muted-foreground">The September announcement, community petition, media coverage, candidate questionnaire and public advocacy documented concerns about removing Nanaimo's only indoor tennis facility before alternatives were assessed. Those materials remain available in the Timeline, Evidence and Sources sections as historical context.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="outline"><Link to="/timeline">View timeline<ArrowRight /></Link></Button>
            <Button asChild variant="ghost"><Link to="/sources">Browse sources<ArrowRight /></Link></Button>
          </div>
        </div>
      </div>
    </section>
  </>;
}

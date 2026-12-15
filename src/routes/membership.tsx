import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const rates = [
  { name: "Junior", detail: "Under age 19", amount: "$120", extended: "$240" },
  { name: "Individual adult", detail: "Includes one junior", amount: "$270", extended: "$540" },
  { name: "Couple", detail: "Couples without junior players in their immediate family", amount: "$335", extended: "$670" },
  { name: "Family", detail: "Includes unlimited juniors", amount: "$400", extended: "$800" },
  { name: "Out of town", detail: "Outside the Regional District of Nanaimo", amount: "$180", extended: "$360" },
];

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Early Bird Membership | Nanaimo Area Indoor Tennis Society" },
      { name: "description", content: "NAITS Early Bird memberships for January–March 2027, with an optional October–December extension, tax-inclusive prices, application methods and refund terms." },
      { property: "og:title", content: "NAITS Early Bird Membership · January–March 2027" },
      { property: "og:description", content: "Help support year-round indoor tennis in Nanaimo. See founding membership rates and current terms." },
      { property: "og:url", content: "https://www.nanaimotennis.ca/membership" },
    ],
    links: [{ rel: "canonical", href: "https://www.nanaimotennis.ca/membership" }],
  }),
  component: MembershipPage,
});

const earlyBirdFaq = [
  { question: "How much does membership cost, and is it charged monthly?", answer: "Each advertised Early Bird fee is the total for January 1–March 31, 2027 (three months), not a monthly payment. Tax is included." },
  { question: "When does the Early Bird offer end?", answer: "Assuming operations begin January 1, 2027, the offer ends no later than December 31, 2026. NAITS may withdraw it earlier without advance notice." },
  { question: "Can I pay for six months instead of three?", answer: "Yes. Pay twice the listed three-month fee to cover January–March AND October–December 2027. These are non-consecutive periods: April–September is not included. Indicate the six-month selection on your application." },
  { question: "Does Couple membership include juniors?", answer: "No. The Couple category is intended for couples without junior tennis players in their immediate family. Individual adult membership includes one junior; Family membership includes unlimited juniors." },
  { question: "Why does an Individual adult membership include a junior?", answer: "NAITS has retained the historical Westwood approach of including one junior with an adult membership to encourage youth participation. The Early Bird offer does not list a separate adult-only price." },
  { question: "How do I submit my application and payment?", answer: "Complete both the Membership Application and Waiver. You can email completed files and send an e-transfer to pmt.NAITS@outlook.com, scan and email printed forms with an e-transfer, or mail printed forms with a cheque or money order. Full instructions and PDF links are in the How to Join section above." },
  { question: "What if my mailed application arrives after the deadline?", answer: "NAITS has said it will honour the Early Bird price if you email pmt.NAITS@outlook.com when you mail the forms, even if they arrive just after the offer ends." },
  { question: "What are the Early Bird refund terms?", answer: "The original Early Bird offer promised a full refund if NAITS could not conclude a satisfactory operating contract by December 31, 2026. NAITS reported City approval of the contract on December 15. Other cancellation terms have not been specified." },
];

const preliminaryFaq = [
  { question: "What advantages are members expected to receive?", answer: "The Board has approved a seven-day-plus-one-hour booking window and proposed a member court rental rate of $18/hour. Court booking fees remain under negotiation with the City and are not final. Other possible benefits, including leagues, clinics, tournaments, lessons, socials and a ball machine, are not all finalized." },
  { question: "Can non-members book courts?", answer: "Yes. The Board approved a public booking window of up to 72 hours (three days) in advance and proposed a public court rate of $38/hour, benchmarked against Victoria public facilities. Court booking fees remain under negotiation with the City and are not final. The exact allocation of court time for public bookings and the booking platform are still to be finalized." },
  { question: "Will there be separate singles and doubles courts?", answer: "No separate singles-only or doubles-only courts are proposed. NAITS has approved a 1:1 or higher member-to-non-member booking ratio: for example, a member cannot book a doubles court for three or four non-members, or a singles court for two non-members. The booking system's final implementation remains to be announced." },
  { question: "Can a regular group reserve the same time every week?", answer: "The Board has adopted a block-booking policy for established regular groups, with a designated coordinator and player roster. Up to three courts may be reserved for a block, subject to limitations and cancellation rules. Spare players may be members or public users, with non-members charged the non-member rate for their share. Contact NAITS before assuming a block reservation is confirmed." },
  { question: "Will lessons and coaching be available?", answer: "NAITS has approved a proposed independent-contractor coaching model, including an approved-coach list and provision for individual and group lessons. The details of coaching accounts, monthly dues, rental rates and coach participation are still being finalized. Lessons are not yet open for booking." },
  { question: "Will the courts and bubble be maintained or improved?", answer: "The NAITS budget team has included a proposed maintenance allowance. The intention is to improve conditions gradually, subject to board approval, available funds and the length and terms of the City's agreement. No specific upgrade schedule is confirmed." },
  { question: "Is January 1, 2027 the confirmed opening date?", answer: "No. January 1 is the anticipated operating transition date. NAITS has reported approval of the operating agreement. The reopening date still depends on operational readiness and has not been confirmed." },
];

function MembershipPage() {
  return <>
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <img src="/20260927_132803.jpg" alt="Westwood indoor tennis courts" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-primary/85" />
      <div className="page-wrap relative py-6 sm:py-14">
        <p className="text-[10px] font-bold uppercase tracking-[.10em] text-primary-foreground/75 sm:text-xs sm:tracking-[.14em]">Nanaimo Area Indoor Tennis Society · NAITS</p>
        <h1 className="mt-2 max-w-4xl font-serif text-3xl leading-tight sm:mt-4 sm:text-6xl">Early Bird Membership</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-primary-foreground/85 sm:mt-5 sm:text-lg sm:leading-8">Help build year-round indoor tennis in Nanaimo.</p>
        <div className="mt-4 inline-flex border border-primary-foreground/30 bg-primary-foreground/10 px-3 py-2 text-xs font-semibold sm:mt-6 sm:px-4 sm:text-sm">January 1 – March 31, 2027</div>
        <div className="mt-4 flex flex-wrap gap-2 sm:mt-6"><Button asChild size="sm" className="bg-background text-foreground hover:bg-background/90"><a href="#application">Application forms<ArrowRight /></a></Button><Button asChild size="sm" variant="outline" className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"><a href="#rates">See rates</a></Button><Button asChild size="sm" variant="outline" className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"><a href="#faq">Member FAQs</a></Button><Button asChild size="sm" variant="outline" className="border-primary-foreground/50 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"><a href="#volunteer">Volunteer commitment</a></Button></div>
      </div>
    </section>
    <section id="rates" className="scroll-mt-24 bg-background py-6 sm:py-12">
      <div className="page-wrap max-w-5xl">
        <h2 className="font-serif text-2xl leading-tight sm:text-4xl">Early Bird membership rates</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">NAITS has confirmed City approval of its operating agreement and is preparing to reopen the four-court Westwood Lake air dome.</p>
        <p className="mt-4 text-sm font-semibold leading-6">All prices are total membership fees, not monthly payments. Tax included.</p>
        <div className="mt-3 overflow-hidden rounded-md border border-border bg-card">
          <table className="w-full table-fixed text-left">
            <colgroup><col className="w-[52%]"/><col className="w-[24%]"/><col className="w-[24%]"/></colgroup>
            <thead className="border-b border-border bg-secondary text-xs font-semibold">
              <tr><th scope="col" className="px-3 py-2.5 sm:px-5">Membership</th><th scope="col" className="px-2 py-2.5 text-right sm:px-5">3 months<span className="block font-normal text-muted-foreground">Jan–Mar</span></th><th scope="col" className="px-2 py-2.5 text-right sm:px-5">6 months<span className="block font-normal text-muted-foreground">Optional</span></th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rates.map((rate) => <tr key={rate.name}>
                <th scope="row" className="px-3 py-2.5 align-middle sm:px-5 sm:py-3"><span className="block text-sm font-semibold sm:text-base">{rate.name}</span><span className="mt-0.5 block text-xs font-normal leading-4 text-muted-foreground">{rate.detail}</span></th>
                <td className="px-2 py-2.5 text-right align-middle font-semibold tabular-nums sm:px-5 sm:text-lg">{rate.amount}</td>
                <td className="px-2 py-2.5 text-right align-middle text-sm tabular-nums sm:px-5 sm:text-base">{rate.extended}</td>
              </tr>)}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">Optional 6 months:</strong> covers January–March and October–December 2027, not April–September. Select six months on your application. No April–September or post-2027 membership options are currently offered.</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Assuming a January 1 opening, Early Bird pricing ends by December 31, 2026, and may be withdrawn earlier without notice. Regular membership fees will exclude tax.</p>
      </div>
    </section>
    <section id="volunteer" className="scroll-mt-24 border-t border-border bg-background py-6 sm:py-9">
      <div className="page-wrap">
        <h2 className="font-serif text-2xl sm:text-3xl">Member volunteer commitment</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">Members are asked to volunteer <strong className="text-foreground">12 hours per year</strong> or contribute <strong className="text-foreground">$20 per remaining hour</strong>. Junior members are exempt.</p>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">Volunteer work preparing the club for reopening in 2026 counts toward 2027 hours. Donations made to the club in 2026 can also count toward the commitment.</p>
      </div>
    </section>

    <section id="court-booking" className="scroll-mt-24 border-t border-border bg-background py-6 sm:py-10">
      <div className="page-wrap max-w-5xl">
        <h2 className="font-serif text-2xl sm:text-3xl">Court booking and rental rates</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Court booking fees remain under negotiation with the City and are not final. Courts are not yet open for booking.</p>
        <div className="mt-3 overflow-hidden rounded-md border border-border bg-card">
          <table className="w-full table-fixed text-sm"><colgroup><col className="w-[36%]"/><col className="w-[32%]"/><col className="w-[32%]"/></colgroup><thead className="border-b border-border bg-secondary"><tr><th scope="col" className="px-3 py-2 text-left">Booking</th><th scope="col" className="px-2 py-2 text-left">Members</th><th scope="col" className="px-2 py-2 text-left">Public</th></tr></thead><tbody className="divide-y divide-border"><tr><th scope="row" className="px-3 py-3 text-left font-medium">Proposed rate</th><td className="px-2 py-3 font-semibold">$18/hour</td><td className="px-2 py-3 font-semibold">$38/hour</td></tr><tr><th scope="row" className="px-3 py-3 text-left font-medium">Advance booking</th><td className="px-2 py-3">7 days + 1 hour</td><td className="px-2 py-3">72 hours</td></tr></tbody></table>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">The Board has approved booking windows, block-booking rules and a coaching framework. Public court-time allocation and booking-system rollout remain to be finalized. <a href="#faq" className="font-semibold underline underline-offset-2">See FAQs.</a></p>
      </div>
    </section>
    <section id="application" className="scroll-mt-24 border-t border-border py-6 sm:py-12">
      <div className="page-wrap max-w-5xl">
        <h2 className="font-serif text-2xl sm:text-4xl">How to join</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Complete both required forms and choose a payment and submission method below.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild><a href="/NAITS%20Membership%20Application.pdf" target="_blank" rel="noreferrer">Membership Application<ArrowRight /></a></Button>
          <Button asChild variant="outline"><a href="/NAITS%20Waiver%20and%20Release%20Agreement%20Final.pdf" target="_blank" rel="noreferrer">Waiver<ArrowRight /></a></Button>
        </div>
        <div className="mt-5 divide-y divide-border border-y border-border text-sm leading-6">
          <div className="py-3"><h3 className="font-semibold">1. Paperless</h3><p className="mt-1 text-muted-foreground">Complete and save both PDFs. Email the files and send an e-transfer to <a className="underline break-all" href="mailto:pmt.NAITS@outlook.com">pmt.NAITS@outlook.com</a>.</p></div>
          <div className="py-3"><h3 className="font-semibold">2. Print, scan and email</h3><p className="mt-1 text-muted-foreground">Print and complete both forms, scan them into a PDF, then email and send an e-transfer to the same address above.</p></div>
          <div className="py-3"><h3 className="font-semibold">3. Postal mail</h3><p className="mt-1 text-muted-foreground">Mail both completed forms with a cheque or money order payable to <strong>Nanaimo Area Indoor Tennis Society</strong>. Record the cheque or money-order number on the signup sheet.</p><address className="mt-2 not-italic">NAITS, c/o Mark Chase<br />5756 Brookwood Dr, Nanaimo, BC V9T 5P2</address><p className="mt-2 text-muted-foreground">Email <a className="underline break-all" href="mailto:pmt.NAITS@outlook.com">pmt.NAITS@outlook.com</a> when mailing the forms. NAITS will honour the Early Bird price if they arrive just after the deadline, provided you emailed when you sent them.</p></div>
        </div>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">For questions about forms or access, email <a className="underline break-all" href="mailto:pmt.NAITS@outlook.com">pmt.NAITS@outlook.com</a>.</p>
      </div>
    </section>
    <section id="faq" className="border-t border-border bg-secondary scroll-mt-24 py-6 sm:py-10">
      <div className="page-wrap max-w-5xl">
        <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Membership FAQs</h2>
        <h3 className="mt-5 font-serif text-xl">Early Bird offer and applications</h3>
        <div className="mt-3 divide-y divide-border border-y border-border bg-card">
          {earlyBirdFaq.map((item) => <details key={item.question} className="group px-3 py-3 sm:px-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold leading-6 [&::-webkit-details-marker]:hidden">{item.question}<span aria-hidden="true" className="text-xl leading-6 text-ring group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{item.answer}</p></details>)}
        </div>
        <h3 className="mt-6 font-serif text-xl">Court bookings, coaching and benefits</h3>
        <div className="mt-3 divide-y divide-border border-y border-border bg-card">
          {preliminaryFaq.map((item) => <details key={item.question} className="group px-3 py-3 sm:px-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold leading-6 [&::-webkit-details-marker]:hidden">{item.question}<span aria-hidden="true" className="text-xl leading-6 text-ring group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">{item.answer}</p></details>)}
        </div>
        <div className="mt-5 border-t border-border pt-4">
          <h3 className="font-serif text-xl">Questions?</h3><p className="mt-2 text-sm leading-6">Mark Chase · <a className="underline break-all" href="mailto:mark.chase.66@gmail.com">mark.chase.66@gmail.com</a> · <a className="underline" href="tel:+12507139128">250-713-9128</a></p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">You can also ask questions in the FITIN community discussion group.</p>
          <Button asChild variant="outline" className="mt-4"><a href="https://groups.google.com/g/fitin2" target="_blank" rel="noreferrer">Ask in the FITIN Google Group<ArrowRight /></a></Button>
        </div>
      </div>
    </section>
    <section className="bg-accent py-5"><div className="page-wrap flex flex-wrap items-center justify-between gap-4"><p className="font-serif text-xl text-accent-foreground">Stay informed or <a href="https://gofund.me/b33ac78bc" target="_blank" rel="noopener noreferrer" className="underline">support the startup fundraiser</a>.</p><Button asChild><Link to="/join">Stay informed<ArrowRight /></Link></Button></div></section>
  </>;
}

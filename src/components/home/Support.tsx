import SectionHeading from "../ui/SectionHeading";
import { PRICING, SUPPORT, shillings } from "../../lib/pricing";

const Support = () => (
  <section className="border-y border-brown-900/10 bg-sand-100/70 px-4 py-24 sm:px-6 md:py-32 lg:px-8">
    <div className="container mx-auto max-w-3xl">
      <SectionHeading centered title="Support after launch" className="!mb-8" />
      <div className="space-y-5 text-center text-lg leading-relaxed text-brown-700/80">
        <p>
          Automation jobs include {SUPPORT.automationHours} support hours in the first year. A full
          system includes {SUPPORT.fullHoursPerYear} support hours a year for {SUPPORT.fullYears}{" "}
          years. Faults in what we built are fixed free for {SUPPORT.warrantyDays} days after handover
          and do not use up those hours.
        </p>
        <p>
          Need more? Extra hours are {shillings(PRICING.extraHour)} each, and we agree them with you
          first. Hosting and third-party services are paid directly by you, so you always see the real
          cost.
        </p>
      </div>
    </div>
  </section>
);

export default Support;

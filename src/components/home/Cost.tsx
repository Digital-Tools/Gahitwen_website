import { ArrowRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { PRICING, formatRange } from "../../lib/pricing";

const Cost = () => (
  <section className="px-4 py-24 sm:px-6 md:py-32 lg:px-8">
    <div className="container mx-auto flex max-w-3xl flex-col items-center text-center">
      <SectionHeading centered title="What it costs" className="!mb-6" />
      <p className="text-lg leading-relaxed text-brown-700/80">
        You pay once for the system. There is no monthly licence and no fee per user.
      </p>
      <p className="mt-3 text-lg leading-relaxed text-brown-950">
        Automating one task starts at {formatRange(PRICING.automation.one, "TZS")}. Full systems start
        at {formatRange(PRICING.fullSystemMinimum, "TZS")}.
      </p>
      <Button to="/pricing" size="lg" className="mt-8 !h-auto min-h-12 !whitespace-normal py-3 text-center">
        Get a price range in one minute
        <ArrowRight size={18} className="flex-shrink-0" />
      </Button>
    </div>
  </section>
);

export default Cost;

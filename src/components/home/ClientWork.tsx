import { ArrowRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import SystemsGrid from "../systems/SystemsGrid";

const ClientWork = () => {
  return (
    <section className="px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <div className="container mx-auto">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            title={
              <>
                Work we have <span className="accent">done</span>
              </>
            }
            eyebrow="Client work"
            subtitle="Systems we designed and built for our clients."
            className="!mb-0"
          />
          <Button to="/systems" variant="outline" className="self-start md:self-auto">
            See all our work
            <ArrowRight size={16} />
          </Button>
        </div>

        <div className="mt-12 md:mt-16">
          <SystemsGrid />
        </div>
      </div>
    </section>
  );
};

export default ClientWork;

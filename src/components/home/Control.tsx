import SectionHeading from "../ui/SectionHeading";

const Control = () => (
  <section className="relative isolate overflow-hidden bg-brown-950 px-4 py-24 text-white sm:px-6 md:py-32 lg:px-8">
    <div className="absolute inset-0 -z-10 bg-grid-dark mask-fade-radial" aria-hidden="true" />
    <div className="container mx-auto max-w-3xl">
      <SectionHeading dark centered title="Your system. Your data. Your control." className="!mb-8" />
      <div className="space-y-5 text-center text-lg leading-relaxed text-white/65">
        <p>
          Most business software keeps your records on a platform shared with thousands of other
          companies. When that provider is attacked, its customers can be caught up in it.
        </p>
        <p>
          We build you a separate system, in accounts your company owns. It does not share a database
          with our other clients. Your team decides who has access, and we train them to run it.
        </p>
        <p>
          Security is part of the build: access controls, backups, activity logs and testing before
          launch.
        </p>
      </div>
    </div>
  </section>
);

export default Control;

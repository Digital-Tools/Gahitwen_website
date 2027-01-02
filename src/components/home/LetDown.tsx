import SectionHeading from "../ui/SectionHeading";

const promises = [
  ["A fixed scope and price.", "Any change is quoted and approved by you before work starts on it."],
  ["Working software you can see.", "You get regular demos of the real system, not progress reports."],
  ["Payment tied to delivery.", "You pay in stages, as agreed pieces are delivered."],
  ["A named person in Tanzania.", "You know who to call, and they can come to your site."],
  ["No lock-in.", "The code, data and documentation are handed to you."],
];

const LetDown = () => (
  <section className="border-y border-brown-900/10 bg-sand-100/70 px-4 py-24 sm:px-6 md:py-32 lg:px-8">
    <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <SectionHeading title="If software has let you down before" className="!mb-0" />
        <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-brown-700/80">
          <p>
            Maybe the project ran months late. Maybe the price kept moving, or the developer stopped
            answering. Maybe your team tried building it with AI, and it worked until real customers
            and real money went through it.
          </p>
          <p>You are right to be careful. So we put our promises in the contract:</p>
        </div>
      </div>

      <ul className="space-y-3">
        {promises.map(([title, body]) => (
          <li key={title} className="rounded-2xl border border-brown-900/10 bg-white p-6 shadow-card">
            <p className="leading-relaxed text-brown-600">
              <strong className="font-semibold text-brown-950">{title}</strong> {body}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default LetDown;

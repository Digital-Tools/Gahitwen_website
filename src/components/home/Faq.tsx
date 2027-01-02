import SectionHeading from "../ui/SectionHeading";

const questions = [
  [
    "Why not use Odoo or Zoho?",
    "If one of them fits, we will tell you. We make sense when you would have to change how you work to suit the software, or when your information is stuck across several tools.",
  ],
  [
    "What if we stop working with you?",
    "You keep the code, the data and the documentation. Another team can take over.",
  ],
  ["Can we keep QuickBooks?", "Usually, yes. We can connect to it instead of replacing it."],
];

const Faq = () => (
  <section className="px-4 py-24 sm:px-6 md:py-32 lg:px-8">
    <div className="container mx-auto max-w-3xl">
      <SectionHeading centered title="Questions companies ask" />
      <div className="space-y-3">
        {questions.map(([question, answer]) => (
          <div key={question} className="rounded-2xl border border-brown-900/10 bg-white p-6 shadow-card md:p-8">
            <h3 className="text-xl text-brown-950">{question}</h3>
            <p className="mt-2 leading-relaxed text-brown-600">{answer}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;

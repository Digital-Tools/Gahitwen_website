import { motion } from "framer-motion";
import { ClipboardList, MessagesSquare, FileText, MapPin, Rocket, KeyRound } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const steps = [
  {
    title: "Tell us about the problem",
    body: "Fill in a short form. We reply either way.",
    icon: ClipboardList,
  },
  {
    title: "Discovery session",
    body: "One hour online with the people who feel the problem every day.",
    icon: MessagesSquare,
  },
  {
    title: "Discovery brief",
    body: "A short document with the problem as we understand it, what we would build, a price range and a timeline. It is yours to keep, even if you hire someone else.",
    icon: FileText,
  },
  {
    title: "On-site study",
    body: "For projects going ahead, we visit, watch how the work is done and agree the final scope. This is paid, and credited to your project.",
    icon: MapPin,
  },
  {
    title: "Build and demo",
    body: "You see working software throughout and correct us early.",
    icon: Rocket,
  },
  {
    title: "Handover",
    body: "We move in your data, train your team and hand over the system.",
    icon: KeyRound,
  },
];

const Process = () => {
  return (
    <section className="border-y border-brown-900/10 bg-sand-100/70 px-4 py-24 sm:px-6 md:py-32 lg:px-8">
      <div className="container mx-auto">
        <SectionHeading
          title={
            <>
              How it <span className="accent">works</span>
            </>
          }
          centered
        />

        <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl border border-brown-900/10 bg-white p-7 shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brown-950 text-yellow-400">
                  <step.icon size={20} />
                </span>
                <span className="font-mono text-sm text-brown-300">0{index + 1}</span>
              </div>
              <h3 className="mt-6 text-xl text-brown-950">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-brown-600">{step.body}</p>
            </motion.li>
          ))}
        </ol>

        <p className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-brown-700">
          <strong className="font-semibold text-brown-950">Smaller jobs:</strong> To automate a few
          tasks, describe them in the form. We reply with a fixed quote and do the work online, without
          a discovery session or site visit.
        </p>
      </div>
    </section>
  );
};

export default Process;

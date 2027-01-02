import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

const Hero = () => {
  return (
    <section className="relative overflow-hidden px-4 pt-32 sm:px-6 md:pt-40 lg:px-8">
      {/* Backdrop: engineering grid */}
      <div className="absolute inset-0 bg-grid mask-fade-radial" aria-hidden="true" />

      <div className="container relative mx-auto">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.h1
            {...fadeUp(0)}
            className="text-[2.5rem] leading-[1.02] text-brown-950 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Business systems built around your company.{" "}
            <span className="accent text-brown-800">Owned by your company.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.08)}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-brown-700/80 sm:text-xl"
          >
            We design and build custom operations, sales, HR and finance systems for established
            companies in East Africa. You agree the scope and price before we start, and the finished
            system is yours.
          </motion.p>

          <motion.div
            {...fadeUp(0.16)}
            className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <Button to="/quote" size="lg">
              Request a discovery session
              <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-0.5" />
            </Button>
            <Button to="/pricing" variant="outline" size="lg">
              Estimate your price
            </Button>
          </motion.div>

          <motion.p {...fadeUp(0.24)} className="mt-6 max-w-xl text-sm leading-relaxed text-brown-600">
            One hour, online, free for full-system projects that qualify. You leave with a written
            discovery brief. Only need one task automated? Ask for a fixed quote.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

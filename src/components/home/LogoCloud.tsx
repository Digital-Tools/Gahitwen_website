import Marquee from "../ui/Marquee";
import { clientSystems } from "../../lib/systems";

// One entry per client, in first-seen order.
const clients = clientSystems
  .map((system) => system.client)
  .filter((client, index, all) => all.findIndex((c) => c.name === client.name) === index);

const LogoCloud = () => {
  return (
    <section className="px-4 pt-20 pb-8 sm:px-6 md:pt-24 lg:px-8">
      <div className="container mx-auto">
        <p className="text-center font-mono text-xs uppercase tracking-[0.16em] text-brown-500">
          Systems built for teams at
        </p>

        <Marquee className="mt-8" duration={30}>
          {[...clients, ...clients].map((client, index) => (
            <a
              key={`${client.name}-${index}`}
              href={client.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
            >
              <img
                src={client.logo}
                alt=""
                className="h-9 w-auto max-w-[120px] object-contain"
                loading="lazy"
              />
              <span className="whitespace-nowrap text-lg font-semibold tracking-tight text-brown-900">
                {client.name}
              </span>
            </a>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default LogoCloud;

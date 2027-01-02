import { useLocation } from 'react-router-dom';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import Estimator from '../components/pricing/Estimator';
import { organizationSchema } from '../lib/structuredData';

const Pricing = () => {
  const { search } = useLocation();

  return (
    <>
      <Seo
        title="Pricing"
        description="Get a price range in one minute, from one automated task to a full company system. You pay once, with no monthly licence and no fee per user."
        path="/pricing"
        jsonLd={[organizationSchema]}
      />

      <PageHero
        eyebrow="Pricing"
        title={
          <>
            What would your project <span className="accent">cost?</span>
          </>
        }
        subtitle="From one automated task to a full company system. Answer a few questions for a price range. You pay once, with no monthly licence and no fee per user."
      />

      <section className="px-4 pb-24 sm:px-6 md:pb-32 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <Estimator key={search} />
        </div>
      </section>
    </>
  );
};

export default Pricing;

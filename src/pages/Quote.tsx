import { useLocation } from 'react-router-dom';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import QuoteForm from '../components/quote/QuoteForm';
import { organizationSchema } from '../lib/structuredData';

const Quote = () => {
  const { search } = useLocation();

  return (
    <>
      <Seo
        title="Request a discovery session"
        description="Tell us what is going wrong. We offer free discovery sessions for full-system projects that qualify, and fixed quotes for smaller jobs."
        path="/quote"
        jsonLd={[organizationSchema]}
      />

      <PageHero
        eyebrow="Discovery session or fixed quote"
        title={
          <>
            Request a <span className="accent">discovery session</span>
          </>
        }
        subtitle="Tell us what is going wrong. For full systems, we offer a limited number of free discovery sessions each month, so we can prepare properly for each one. For smaller jobs, we reply with a fixed quote."
      />

      <section className="px-4 pb-24 sm:px-6 md:pb-32 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          {/* Remount when the query changes so the estimator answers apply. */}
          <QuoteForm key={search} />
        </div>
      </section>
    </>
  );
};

export default Quote;

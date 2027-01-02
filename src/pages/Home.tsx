import Seo from "../components/ui/Seo";
import Hero from "../components/home/Hero";
import LogoCloud from "../components/home/LogoCloud";
import LetDown from "../components/home/LetDown";
import ClientWork from "../components/home/ClientWork";
import Control from "../components/home/Control";
import Prototype from "../components/home/Prototype";
import Process from "../components/home/Process";
import Cost from "../components/home/Cost";
import Support from "../components/home/Support";
import Faq from "../components/home/Faq";
import ProductsOverview from "../components/home/ProductsOverview";
import CallToAction from "../components/home/CallToAction";
import { organizationSchema } from "../lib/structuredData";

const Home = () => {
  return (
    <>
      <Seo
        title="Custom business systems for East African companies | Gahitwen"
        description="We build sales, operations, HR and finance systems around how your company works. Fixed scope and price, and you own the finished system."
        path="/"
        jsonLd={organizationSchema}
      />

      <Hero />
      <LogoCloud />
      <LetDown />
      <ClientWork />
      <Control />
      <Prototype />
      <Process />
      <Cost />
      <Support />
      <Faq />
      <ProductsOverview />
      <CallToAction />
    </>
  );
};

export default Home;

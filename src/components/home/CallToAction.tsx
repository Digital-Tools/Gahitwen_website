import CTASection from "../ui/CTASection";

const CallToAction = () => {
  return (
    <CTASection
      title={
        <>
          Bring us the problem that <span className="accent text-yellow-400">keeps coming back.</span>
        </>
      }
      subtitle="In one hour we will work out what is causing it and whether software is the right fix. If it is not, we will say so."
      secondary={null}
    />
  );
};

export default CallToAction;

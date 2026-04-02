
import HeroSliderOne from "@components/Slider/HeroSliderOne/HeroSliderOne";
import AboutSectionWrapper from "@components/AboutContent/AboutSectionWrapper";
import FutureEvents from "@components/FutureEvents/FutureEvents";
import FeatureSection from "@components/FeatureSection/FeatureSection";
import Videos from "@/components/Videos/Videos";
import BrandsSponsor from "@components/BrandsSponsor/BrandsSponsor";
import TextScrollSlider from "@/components/TextScrollSlider/TextScrollSlider";
import ContactFormContent from "@components/ContactForm/ContactFormContent";

const Home: React.FC = () => {
  return (
    <>
      <HeroSliderOne />
      <AboutSectionWrapper />
      <FeatureSection />
      <FutureEvents />
      <Videos />
      <BrandsSponsor />
      <TextScrollSlider />
      <ContactFormContent />
    </>
  );
};

export default Home;

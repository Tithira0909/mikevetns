import React from "react";
import OnlineConferenceHero from "@components/OnlineConferenceHero/OnlineConferenceHero";
import TextScrollSlider from "@components/TextScrollSlider/TextScrollSlider";
import OnlineConfFutureEvent from "@components/FutureEvents/OnlineConfFutureEvents";
import AboutConference from "@components/AboutContent/AboutConference";
import SponsorsSlider from "@components/Slider/SponsorsSlider/SponsorsSlider";
import VideoCountdown from "@components/VideoCountdown/VideoCountdown";
import AccordionSection from "@components/Accordion/AccordionSection";

const OnlineConference: React.FC = () => {
  return (
    <>
      <OnlineConferenceHero />
      <TextScrollSlider styleTwo="style2" />
      <OnlineConfFutureEvent />
      <AboutConference />
      <SponsorsSlider />
      <VideoCountdown />
      <AccordionSection />
    </>
  );
};
export default OnlineConference;

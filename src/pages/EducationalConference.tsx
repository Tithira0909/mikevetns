import React from "react";
import bgUrl from "/assets/img/bg/white-shadow.png";
import bgImages from "/assets/img/bg/edu-con-video-section-bg.png";

import EducationalConferenceSlider from "@components/Slider/EducationalConference/EducationalConferenceSlider";
import AboutEducationConference from "@components/AboutContent/AboutEducationConference";
import BenefitsSection from "@components/AboutContent/BenefitsSection";

import BackgroundImgSet from "@components/BackgroundImgSet/BackgroundImgSet";
import FunFactStyleTwo from "@components/FunFact/FunFactStyleTwo";
import SponsorsSlider from "@components/Slider/SponsorsSlider/SponsorsSlider";
import EduConFutureEvents from "@components/FutureEvents/EduConFutureEvents";
import ConferenceContact from "@components/ContactForm/ConferenceContact";
import TextScrollSlider from "@/components/TextScrollSlider/TextScrollSlider";
import VideoCountdown from "@/components/VideoCountdown/VideoCountdown";

const EducationalConference: React.FC = () => {
  return (
    <>
      <EducationalConferenceSlider />
      <BackgroundImgSet bgUrl={bgUrl}>
        <AboutEducationConference />
        <BenefitsSection />
      </BackgroundImgSet>
      <FunFactStyleTwo />
      <VideoCountdown styleTwo="style2" bgImage={bgImages} />
      <SponsorsSlider />
      <EduConFutureEvents />
      <TextScrollSlider styleTwo="style2" />
      <ConferenceContact />
    </>
  );
};

export default EducationalConference;

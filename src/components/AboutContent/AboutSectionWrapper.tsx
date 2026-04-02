import React from "react";
import AboutContent from "./AboutContent";
import FunFactStyleOne from "../FunFact/FunFactStyleOne";

interface AboutData {
  subtitleTop: string;
  title: string;
  highlight: string;
  titleRest: string;
  subtitleBottom: string;
  buttonText: string;
  buttonLink: string;
  phone: string;
  phoneIconClass: string;
}

const aboutData: AboutData = {
  subtitleTop: "Uniting Creative Minds",
  title: "Pioneering the future of",
  highlight: "innovation",
  titleRest:
    "and design. Where creativity meets collaboration at global forums.",
  subtitleBottom: "Let me know if you’d like any refinements!",
  buttonText: "READ MORE",
  buttonLink: "/contact-us",
  phone: "070 7787880",
  phoneIconClass: "flaticon-telephone",
};

const AboutSectionWrapper: React.FC = () => {
  return (
    <section className="container">
      <div className="tm-height-150 tm-height-lg-80"></div>
      <AboutContent {...aboutData} />
      <div className="tm-height-150 tm-height-lg-80"></div>
      <FunFactStyleOne />
      <div className="tm-height-150 tm-height-lg-80"></div>
    </section>
  );
};

export default AboutSectionWrapper;

import React from "react";
import Breadcrumb from "@components/Breadcrumb/Breadcrumb";
import AboutEducationConference from "@components/AboutContent/AboutEducationConference";
import SponsorsSlider from "@components/Slider/SponsorsSlider/SponsorsSlider";
import Videos from "@/components/Videos/Videos";
import TextScrollSlider from "@/components/TextScrollSlider/TextScrollSlider";
import InstagramGallery from "@components/Slider/Gallery/InstagramGallery";
import AboutSectionWrapper from "@components/AboutContent/AboutSectionWrapper";

interface BreadcrumbLink {
  label: string;
  path?: string;
}

interface BreadcrumbData {
  title: string;
  image: string;
  links: BreadcrumbLink[];
}

const AboutUs: React.FC = () => {
  const breadcrumbData: BreadcrumbData = {
    title: "About Us",
    image: "/assets/img/hero/about-breadcrumb.png",
    links: [{ label: "Home", path: "/" }, { label: "About Us" }],
  };

  return (
    <>
      <Breadcrumb breadcrumbData={breadcrumbData} />
      <AboutSectionWrapper />
      <AboutEducationConference styleTwo="style2" />
      <Videos />
      <TextScrollSlider styleTwo="style2" />
      <SponsorsSlider />
      <InstagramGallery />
    </>
  );
};

export default AboutUs;

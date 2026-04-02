import React from "react";
import { Link } from "react-router-dom";
import AnimateOnScroll from "../AnimateOnScroll/AnimateOnScroll";

interface ConferenceContactData {
  title: string;
  description: string;
  addressTitle: string;
  address: string;
  phoneTitle: string;
  phone: string;
  emailTitle: string;
  email: string;
  mapSrc: string;
}

const conferenceContactData: ConferenceContactData = {
  title: "Conference Contact",
  description:
    "Join leading educators, researchers, and policymakers in a global dialogue on the future of learning.",
  addressTitle: "Address:",
  address: "No 5/1/2, Galle Road, Panadura",
  phoneTitle: "Phone:",
  phone: "070 7787880",
  emailTitle: "Email:",
  email: "info@email.com",
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.6!2d79.9014!3d6.7139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2474a4e5d4f5b%3A0x1234567890abcdef!2sGalle+Road%2C+Panadura%2C+Sri+Lanka!5e0!3m2!1sen!2slk!4v1700000000000!5m2!1sen!2slk",
};

const ConferenceContact: React.FC = () => {
  const {
    title,
    description,
    addressTitle,
    address,
    phoneTitle,
    phone,
    emailTitle,
    email,
    mapSrc,
  } = conferenceContactData;
  return (
    <>
      <div className="tm-height-150 tm-height-lg-80"></div>
      <div className="container">
        <div className="conference-contact">
          <div className="conference-contact__wapper">
            <div className="conference-contact__content fade-up">
              <h3 className="conference-contact__title">{title}</h3>
              <p className="conference-contact__desp">{description}</p>

              <div className="conference-contact__address-info">
                <p className="address-info-title">{addressTitle}</p>
                <p className="address-info-desp">{address}</p>
              </div>

              <div className="conference-contact__phone-email">
                <div className="conference-contact__phone">
                  <p className="conference-contact__phone-subtitle">
                    {phoneTitle}
                  </p>
                  <Link
                    to={`tel:${phone}`}
                    className="conference-contact__phone-number"
                  >
                    {phone}
                  </Link>
                </div>
                <div className="conference-contact__email">
                  <p className="conference-contact__email-subtitle">
                    {emailTitle}
                  </p>
                  <Link
                    to={`mailto:${email}`}
                    className="conference-contact__email-number"
                  >
                    {email}
                  </Link>
                </div>
              </div>

              <div className="conference-contact__btn">
                <Link to={"/contact-us"} className="primary__btn">
                  REGISTER NOW
                </Link>
              </div>
            </div>

            <AnimateOnScroll className="conference-contact__map" delay={0.2}>
              <div className="tm-google-map tm-bg">
                <iframe
                  className="map"
                  src={mapSrc}
                  allowFullScreen
                  loading="lazy"
                  title="Conference Location"
                ></iframe>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
      <div className="tm-height-150 tm-height-lg-80"></div>
    </>
  );
};

export default ConferenceContact;

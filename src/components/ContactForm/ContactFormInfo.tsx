import React from "react";
import ContactForm from "./ContactForm";

interface ContactInfo {
  title: string;
  description: string;
  phones: string[];
  email: string;
  address: string;
  recruiting: {
    message: string;
    email: string;
  };
}

const ContactFormInfo: React.FC = () => {
  const contactInfo: ContactInfo = {
    title: "Get Started Right Now!",
    description: "The sooner you start, The quicker you will have it ready",
    phones: ["070 7787880"],
    email: "contact@example.com",
    address: `No 5/1/2, Galle Road, Panadura`,
    recruiting: {
      message: "To join our team!",
      email: "contact@example.com",
    },
  };

  return (
    <>
      <div className="tm-height-50 tm-height-lg-0"></div>
      <div className="container">
        <div className="contact-form-content style2">
          <div className="contact-form-info__wapper">
            {/* Contact Links */}
            <div className="contact-form-info__link">
              {contactInfo.phones.map((phone, index) => (
                <div className="contact-form-info__phn" key={index}>
                  <a href={`tel:${phone}`}>{phone}</a>
                </div>
              ))}

              <div className="contact-form-info__email">
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </div>

              <p className="contact-form-info__desp w-75">
                {contactInfo.address}
              </p>
            </div>

            {/* Recruiting Section */}
            <div className="contact-form-info__recruiting">
              <p className="contact-form-info__recruiting-desp">
                {contactInfo.recruiting.message}
              </p>
              <div className="contact-form-info__recruiting-emial">
                <a href={`mailto:${contactInfo.recruiting.email}`}>
                  {contactInfo.recruiting.email}
                </a>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <div>
              <h3 className="contact-title">{contactInfo.title}</h3>
              <p className="contact-desp">{contactInfo.description}</p>
              <div className="tm-height-50 tm-height-lg-30"></div>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactFormInfo;

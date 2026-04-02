import React from "react";
import SubscribeForm from "./SubscribeForm";

import logo from "/assets/img/icon/logo.svg";

const FooterAbout: React.FC = () => {
  const companyLogo = {
    text: "Pellentesque nec tempor sapien. Pellentesque vel placerat nibh. Suspendisse venenatis.",
  };

  return (
    <div className="footer__left">
      <div className="footer__about">
        <img
          src={logo}
          alt="Company Logo"
          className="footer__logo"
          loading="lazy"
        />
        <p className="footer__description">{companyLogo.text}</p>
      </div>
      <SubscribeForm />
    </div>
  );
};

export default FooterAbout;

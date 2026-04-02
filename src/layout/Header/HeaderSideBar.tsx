
import React from "react";
import { Offcanvas, Button, Form } from "react-bootstrap";

interface HeaderSideBarProps {
  show: boolean;
  onHide: () => void;
}

const HeaderSideBar: React.FC<HeaderSideBarProps> = ({ show, onHide }) => {
  return (
    <Offcanvas show={show} onHide={onHide} placement="end" className="style-1">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>CLOSE</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <div className="offcanvas-body__coustom-style">
          <div className="offcanvas-body__content">
            <div className="offcanvas-body__info">
              <a href="tel:+94707787880" className="offcanvas-body__phone">
                070 7787880
              </a>
              <a href="tel:+94707787880" className="offcanvas-body__phone">
                070 7787880
              </a>
              <a href="mailto:contact@example.com" className="offcanvas-body__email">
                contact@example.com
              </a>
              <p className="offcanvas-body__desp">
                No 5/1/2, Galle Road, Panadura
              </p>
            </div>

            <div className="offcanvas-body__email-social">
              {/* Email Subscribe */}
              <Form className="offcanvas-body__input d-flex">
                <Form.Control
                  type="email"
                  placeholder="Enter Your Email Address"
                  className="offcanvas-body__input__email"
                />
                <Button type="submit" className="offcanvas-body__input__btn">
                  Subscribe
                </Button>
              </Form>

              <div className="tm-height-40 tm-height-lg-30"></div>

              {/* Social Links */}
              <div className="offcanvas-body__social social">
                <ul className="social__items">
                  <li className="social__item">
                    <a href="https://www.facebook.com/" className="social__link">
                      <i className="flaticon-facebook"></i>
                    </a>
                  </li>
                  <li className="social__item">
                    <a href="https://www.linkedin.com/login" className="social__link">
                      <i className="flaticon-linkedin"></i>
                    </a>
                  </li>
                  <li className="social__item">
                    <a href="https://x.com/?lang=en" className="social__link">
                      <i className="flaticon-twitter"></i>
                    </a>
                  </li>
                  <li className="social__item">
                    <a href="https://www.instagram.com/accounts/login" className="social__link">
                      <i className="flaticon-instagram"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default HeaderSideBar;

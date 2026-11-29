import React from "react";
import CustomSection from "../shared/components/customSection/CustomSection";
import contactSupportImg from "../shared/img/contact_support.jpg";
import { contacts } from "../data/ContactService";
import Icon from "../shared/components/icon/Icon";
import "./ContactUs.css";

const ContactUs = () => {
  return (
    <CustomSection heading="Contact Us">
      <div className="container my-4 pb-4">
        <div className="contact-card-shell">
          <div className="row g-0">
            <div className="col-lg-6 col-md-12 contact-img-col">
              <img
                src={contactSupportImg}
                alt="Ivaas Outsourcing visa consultation desk"
                className="contact-hero-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="col-lg-6 col-md-12 contact-info-col">
              <span className="contact-eyebrow">Get In Touch</span>
              <h2 className="contact-title">Ivaas Outsourcing</h2>
              <p className="contact-desc">
                Trusted immigration and visa consultants offering PR, study,
                tourist, dependent, and business visa guidance for Canada, Hong
                Kong, USA, UK, Australia, and Schengen Europe.
              </p>

              <div className="contact-methods">
                <a
                  href={`tel:${contacts.cl_call}`}
                  className="contact-method-item"
                >
                  <span className="contact-method-icon">
                    <Icon name="phone-alt" size="18" />
                  </span>
                  <span>
                    <span className="contact-method-label">Call Us</span>
                    <span className="contact-method-value">
                      +91-{contacts.cl_call}
                    </span>
                  </span>
                </a>

                <a
                  href={`https://wa.me/${contacts.cl_whatsapp}?text=Hey!%20Ivaas%20Outsourcing,%20I%20am%20interested%20in%20your%20services`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-method-item"
                >
                  <span className="contact-method-icon">
                    <Icon name="whatsapp" size="20" />
                  </span>
                  <span>
                    <span className="contact-method-label">WhatsApp</span>
                    <span className="contact-method-value">
                      +91-{contacts.cl_whatsapp}
                    </span>
                  </span>
                </a>

                <a
                  href={`mailto:${contacts.cl_email}`}
                  className="contact-method-item"
                >
                  <span className="contact-method-icon">
                    <Icon name="envelope" size="18" />
                  </span>
                  <span>
                    <span className="contact-method-label">Email</span>
                    <span className="contact-method-value">
                      {contacts.cl_email}
                    </span>
                  </span>
                </a>
              </div>

              <div className="contact-social-row">
                <span className="contact-social-label">Follow Us:</span>
                <a
                  href={contacts.cl_instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn"
                  aria-label="Ivaas Outsourcing Instagram"
                >
                  <Icon name="instagram" size="18" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CustomSection>
  );
};

export default ContactUs;

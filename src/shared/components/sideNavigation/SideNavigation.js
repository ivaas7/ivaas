import React from "react";
import Icon from "../icon/Icon";
import "./SideNavigation.css";

const SideNavigation = ({ whatsapp }) => {
  return (
    <div className="sticky-side-bar">
      <a
        href={`https://wa.me/${whatsapp}?text=Hey!%20Ivaas%20Outsourcing,%20I%20have%20a%20Query`}
        className="whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        title="Enquire on WhatsApp"
      >
        <Icon name="whatsapp" size="22" className="whatsapp-icon" />
        <span className="whatsapp-label">Enquiry Now</span>
      </a>
    </div>
  );
};

export default SideNavigation;

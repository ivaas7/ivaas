import React from "react";
import "./MinorBanner.css";

const MinorBanner = ({ banner, title }) => {
  return (
    <header id="home" className="minor-banner">
      <img
        src={banner}
        alt={title}
        className="minor-banner-bg"
        fetchPriority="high"
        decoding="async"
      />
      <div className="minor-banner-scrim" aria-hidden="true" />
      <div className="minor-banner-content">
        <span className="minor-banner-badge">Ivaas Outsourcing • Visa Guide</span>
        <h1 className="minor-banner-title">{title}</h1>
      </div>
    </header>
  );
};

export default MinorBanner;

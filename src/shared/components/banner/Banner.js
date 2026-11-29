import React from "react";
import { Link } from "react-router-dom";
import Typed from "typed.js";
import banner from "../../img/close-up-hands-holding-tickets.jpg";
import { AtTheTop } from "../../utility/HelperMethod";
import "./Banner.css";

const Banner = () => {
  const el = React.useRef(null);

  React.useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ["Empowering Journeys, ^1000", "Simplifying Visas.^3000"],
      typeSpeed: 50,
      loopCount: Infinity,
      loop: true,
      showCursor: true,
      cursorChar: "|",
      autoInsertCss: true,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <header id="home" className="main-content hero-banner">
      <img
        src={banner}
        alt="Travel passports and boarding passes"
        className="hero-bg-img"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="hero-banner-inner">
        <span className="hero-eyebrow">
          Trusted Immigration &amp; Visa Consultants
        </span>
        <h1 className="hero-title">Ivaas Outsourcing</h1>
        <p className="hero-subtitle">
          <span id="ivaas-banner-title" ref={el} />
        </p>
        <div className="hero-actions">
          <Link
            to="/contact-us"
            className="hero-cta-btn"
            onClick={() => AtTheTop()}
          >
            Book Free Consultation &rarr;
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Banner;

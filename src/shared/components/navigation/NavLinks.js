import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  AtTheTop,
  RemoveDash,
  WindowPosition,
} from "../../utility/HelperMethod";
import emblem from "../../img/ivaas_outsourcing_emblem.png";
import wordmark from "../../img/ivaas_outsourcing_wordmark.png";
import Icon from "../icon/Icon";
import "./NavLinks.css";
import {
  business,
  dependent,
  immigration,
  study,
  tourist,
} from "./SubNavLinks";

const ChevronDown = ({ rotated = false }) => (
  <svg
    className={`nav-chevron ${rotated ? "rotated" : ""}`}
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M2.5 4.5L6 8L9.5 4.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DROPDOWN_MENUS = [
  {
    key: "immigration",
    label: "Immigration",
    items: immigration.map((x) => ({
      to: `/immigration-visa/${x}`,
      text: `${RemoveDash(x)} PR Visa`,
    })),
  },
  {
    key: "study-visa",
    label: "Study Visa",
    items: study.map((x) => ({
      to: `/study-visa/${x}`,
      text: `${x} Study Visa`,
    })),
  },
  {
    key: "tourist-visa",
    label: "Tourist Visa",
    items: tourist.map((x) => ({
      to: `/tourist-visa/${x}`,
      text: `${x} Tourist Visa`,
    })),
  },
  {
    key: "dependent-visa",
    label: "Dependent Visa",
    items: dependent.map((x) => ({
      to: `/dependent-visa/${x}`,
      text: `${x} Dependent Visa`,
    })),
  },
  {
    key: "business-visa",
    label: "Business Visa",
    items: business.map((x) => ({
      to: `/business-visa/${x}`,
      text: `${x} Business Visa`,
    })),
  },
];

const NavLinks = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [showNavbar, setShowNavbar] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setShowNavbar(false);
    setOpenDropdown(null);
    AtTheTop();
  };

  const toggleMobileDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const styles = { position: "fixed" };
  return (
    <header
      className="header bg-light"
      style={WindowPosition() > 100 ? styles : null}
    >
      <div className="container p-0">
        <nav>
          <div id="logo">
            <h1>
              <NavLink
                className="navbar-brand navbar-brand-wrap"
                to="/"
                onClick={() => handleNavClick("home")}
              >
                <img
                  id="loading"
                  className="navbar-logo-img"
                  src={emblem}
                  alt="Ivaas Outsourcing logo"
                />
                <img
                  className="navbar-wordmark-img"
                  src={wordmark}
                  alt="Ivaas Outsourcing"
                />
              </NavLink>
            </h1>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={showNavbar ? "Close menu" : "Open menu"}
            aria-expanded={showNavbar}
            onClick={() => setShowNavbar((prev) => !prev)}
          >
            <Icon name={showNavbar ? "times" : "bars"} size="24" />
          </button>

          <ul className={`menu border-radius-class ${showNavbar ? "mobile-open" : ""}`}>
            <li className={activeTab === "home" ? "active" : ""}>
              <NavLink to="/" onClick={() => handleNavClick("home")}>
                Home
              </NavLink>
            </li>

            {DROPDOWN_MENUS.map((group) => {
              const isOpen = openDropdown === group.key;
              return (
                <li
                  key={group.key}
                  className={`dropdown ${activeTab === group.key ? "active" : ""} ${
                    isOpen ? "mobile-sub-open" : ""
                  }`}
                >
                  <button
                    type="button"
                    className="mobile-dropdown-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleMobileDropdown(group.key)}
                  >
                    <span>{group.label}</span>
                    <ChevronDown rotated={isOpen} />
                  </button>

                  <NavLink
                    to="/"
                    className="desktop-dropdown-link"
                    onClick={() => handleNavClick(group.key)}
                  >
                    {group.label} <ChevronDown />
                  </NavLink>

                  <ul className="sub-dropdown-menu">
                    {group.items.map((item, i) => (
                      <li key={`${group.key}_${i}`}>
                        <NavLink
                          to={item.to}
                          onClick={() => handleNavClick(group.key)}
                        >
                          {item.text}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}

            <li className={activeTab === "contact-us" ? "active" : ""}>
              <NavLink
                className="highlight-box"
                to="/contact-us"
                onClick={() => handleNavClick("contact-us")}
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default NavLinks;

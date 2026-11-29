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

const ChevronDown = () => (
  <svg
    className="nav-chevron"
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

const NavLinks = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [showNavbar, setShowNavbar] = useState(false);

  const handleActiveTab = (tab) => {
    setActiveTab(tab);
  };

  const handleShowNavbar = () => {
    setShowNavbar(!showNavbar);
  };

  const handleActiveClass = (tab) => {
    return activeTab === tab ? "active" : "";
  };
  const styles = { position: "fixed" };
  return (
    <>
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
                  onClick={() => {
                    AtTheTop();
                  }}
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
            <label htmlFor="drop" className="toggle" onClick={handleShowNavbar}>
              <Icon name={!showNavbar ? "bars" : "times"} size="24" />
            </label>
            <input type="checkbox" id="drop" />
            <ul className="menu border-radius-class">
              <li
                className={handleActiveClass("home")}
                onClick={() => handleActiveTab("home")}
              >
                <NavLink
                  to="/"
                  onClick={() => {
                    AtTheTop();
                  }}
                >
                  Home
                </NavLink>
              </li>
              <li
                className={`dropdown ${handleActiveClass("immigration")}`}
                onClick={() => handleActiveTab("immigration")}
              >
                <label htmlFor="drop-2" className="toggle">
                  Immigration <ChevronDown />
                </label>
                <NavLink
                  to="/"
                  onClick={() => {
                    AtTheTop();
                  }}
                >
                  Immigration <ChevronDown />
                </NavLink>
                <input type="checkbox" id="drop-2" />
                <ul className="sub-dropdown-menu">
                  {immigration.map((x, i) => (
                    <li key={"immigration_" + i}>
                      <NavLink
                        to={`/immigration-visa/${x}`}
                        onClick={() => {
                          AtTheTop();
                        }}
                      >
                        {RemoveDash(x)} PR Visa
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li
                className={`dropdown ${handleActiveClass("study-visa")}`}
                onClick={() => handleActiveTab("study-visa")}
              >
                <label htmlFor="drop-3" className="toggle">
                  Study Visa <ChevronDown />
                </label>
                <NavLink
                  to="/"
                  onClick={() => {
                    AtTheTop();
                  }}
                >
                  Study Visa <ChevronDown />
                </NavLink>
                <input type="checkbox" id="drop-3" />
                <ul className="sub-dropdown-menu">
                  {study.map((x, i) => (
                    <li key={"study_" + i}>
                      <NavLink
                        to={`/study-visa/${x}`}
                        onClick={() => {
                          AtTheTop();
                        }}
                      >
                        {x} Study Visa
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li
                className={`dropdown ${handleActiveClass("tourist-visa")}`}
                onClick={() => handleActiveTab("tourist-visa")}
              >
                <label htmlFor="drop-4" className="toggle">
                  Tourist Visa <ChevronDown />
                </label>
                <NavLink
                  to="/"
                  onClick={() => {
                    AtTheTop();
                  }}
                >
                  Tourist Visa <ChevronDown />
                </NavLink>
                <input type="checkbox" id="drop-4" />
                <ul className="sub-dropdown-menu">
                  {tourist.map((x, i) => (
                    <li key={"tourist_" + i}>
                      <NavLink
                        to={`/tourist-visa/${x}`}
                        onClick={() => {
                          AtTheTop();
                        }}
                      >
                        {x} Tourist Visa
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li
                className={`dropdown ${handleActiveClass("dependent-visa")}`}
                onClick={() => handleActiveTab("dependent-visa")}
              >
                <label htmlFor="drop-5" className="toggle">
                  Dependent Visa <ChevronDown />
                </label>
                <NavLink
                  to="/"
                  onClick={() => {
                    AtTheTop();
                  }}
                >
                  Dependent Visa <ChevronDown />
                </NavLink>
                <input type="checkbox" id="drop-5" />
                <ul className="sub-dropdown-menu">
                  {dependent.map((x, i) => (
                    <li key={"dependent_" + i}>
                      <NavLink
                        to={`/dependent-visa/${x}`}
                        onClick={() => {
                          AtTheTop();
                        }}
                      >
                        {x} Dependent Visa
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li
                className={`dropdown ${handleActiveClass("business-visa")}`}
                onClick={() => handleActiveTab("business-visa")}
              >
                <label htmlFor="drop-6" className="toggle">
                  Business Visa <ChevronDown />
                </label>
                <NavLink
                  to="/"
                  onClick={() => {
                    AtTheTop();
                  }}
                >
                  Business Visa <ChevronDown />
                </NavLink>
                <input type="checkbox" id="drop-6" />
                <ul className="sub-dropdown-menu">
                  {business.map((x, i) => (
                    <li key={"business_" + i}>
                      <NavLink
                        to={`/business-visa/${x}`}
                        onClick={() => {
                          AtTheTop();
                        }}
                      >
                        {x} Business Visa
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
              <li
                className={handleActiveClass("contact-us")}
                onClick={() => handleActiveTab("contact-us")}
              >
                <NavLink
                  className="highlight-box"
                  to="/contact-us"
                  onClick={() => {
                    AtTheTop();
                  }}
                >
                  Contact Us
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

export default NavLinks;

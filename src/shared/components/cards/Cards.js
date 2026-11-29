import React from "react";
import { Link } from "react-router-dom";
import { AtTheTop, Capitalization } from "../../utility/HelperMethod";
import Icon from "../icon/Icon";
import "./Cards.css";

const Cards = ({
  data,
  boxes = 4,
  icon = "fas fa-check",
  hasDetail = true,
}) => {
  return (
    <div className="special-festival-banner">
      <div className="container heading-style">
        <div className="row g-4">
              {data.map((card, i) => (
                <div
                  key={"cards_" + i}
                  className={`col-lg-${boxes} col-md-6 col-sm-12`}
                >
                  <Link
                    to={card.link || "/contact-us"}
                    className="card-link-wrapper"
                    onClick={() => AtTheTop()}
                  >
                    {!hasDetail ? (
                      <div className="visa-program-card">
                        <div className="visa-flag-wrap">
                          <img
                            src={card.src}
                            alt={card.alt}
                            className="visa-flag-img"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="visa-card-body">
                          <div>
                            <h4 className="visa-card-title">
                              {Capitalization(card.heading)}
                            </h4>
                            {card.subtitle && (
                              <p className="visa-card-subtitle">
                                {card.subtitle}
                              </p>
                            )}
                          </div>
                          <span className="visa-card-cta" aria-hidden="true">
                            Explore &rarr;
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="service-card">
                        <div className="service-img-wrap">
                          <img
                            src={card.src}
                            alt={card.alt}
                            className="service-card-img"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="service-card-body">
                          <h4 className="service-card-heading">
                            <Icon name="check-circle" size="16" className="service-card-icon" />
                            <span>{card.heading}</span>
                          </h4>
                          <p className="service-card-desc">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    )}
                  </Link>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default Cards;

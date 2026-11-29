import React from "react";
import { contacts } from "../../../data/ContactService";
import Icon from "../icon/Icon";
const SocialLinks = (props) => {
  return (
    <>
      <nav className="navbar navbar-light bg-light">
        <div className="container">
          <ul className="top-right-info">
            <li className="mr-1">
              <a href={`tel:${contacts.cl_call}`} className="text-muted">
                <Icon name="phone-alt" className="top-nav-icon" />&nbsp;
                {contacts.cl_call}
              </a>
            </li>
            <li className="mobile-view">
              <a href={`mailto:${contacts.cl_email}`} className="text-muted">
                <Icon name="envelope" className="top-nav-icon" />&nbsp;
                {contacts.cl_email}
              </a>
            </li>
          </ul>
          <div className="d-flex mobile-nav-social">
            <ul className="top-right-info d-inline">
              {contacts.cl_facebook !== "/" && (
                <li className="mr-1">
                  <a
                    href={contacts.cl_facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="facebook-f" />
                  </a>
                </li>
              )}
              {contacts.cl_twitter !== "/" && (
                <li>
                  <a
                    href={contacts.cl_twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="twitter" />
                  </a>
                </li>
              )}
              {contacts.cl_linkedin !== "/" && (
                <li className="mx-1">
                  <a
                    href={contacts.cl_linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="linkedin-in" />
                  </a>
                </li>
              )}
              {contacts.cl_instagram !== "/" && (
                <li>
                  <a
                    href={contacts.cl_instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="instagram" />
                  </a>
                </li>
              )}
              {contacts.cl_youtube !== "/" && (
                <li>
                  <a
                    href={contacts.cl_youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="youtube" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default SocialLinks;

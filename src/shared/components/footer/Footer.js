import React from "react";
import { Link } from "react-router-dom";
import FooterLinks from "./FooterLinks";
import { AtTheTop } from "../../utility/HelperMethod";
import "./Footer.css";
const Footer = () => {
  return (
    <>
      <footer className="kilimanjaro_area view-box">
        <div className="foo_top_header_one section_padding_100_70">
          <div className="container">
            <div className="row">
              <div className="col-12 col-md-6 col-lg-4">
                <FooterLinks AboutUs Title={"About Us"} />

                <FooterLinks SocialLinks Title="Social Links" />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <FooterLinks ImpLinks Title="Important Links" />
                <FooterLinks VisaWidget Title="Visa Widget" />
              </div>
              {/* <div className="col-12 col-md-6 col-lg-3">
                <FooterLinks LatestBlogs Title="Latest Blogs" />
              </div> */}
              <div className="col-12 col-md-6 col-lg-4">
                <FooterLinks ContactLinks Title="Quick Contact" />

                <FooterLinks LatestTrips Title="Latest Trips" />
              </div>
            </div>
          </div>
        </div>
        <div className="kilimanjaro_bottom_header_one section_padding_50">
          <div className="container">
            <div className="footer-bottom-bar">
              <p className="mb-0">
                © {new Date().getFullYear()} Ivaas Outsourcing. All rights
                reserved | Design by&nbsp;
                <a href="https://ivaasoutsourcing.com">Ivaas Outsourcing</a>
              </p>
              <div className="footer-bottom-links">
                <Link to="/privacy-policy" onClick={() => AtTheTop()}>
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

import React from "react";

const CustomSection = (props) => {
  return (
    <section className="common-section" id="common-section">
      <div className="container">
        <div className="inner-sec-w3pvt">
          <h3 className="tittle text-center heading-bottom-line">
            {props.heading}
          </h3>
          {props.children}
        </div>
      </div>
    </section>
  );
};

export default CustomSection;

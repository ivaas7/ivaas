import React from "react";
import { sanitizeHtml } from "../../utility/sanitizeHtml";

const SubHeadingHtml = ({ subHeading }) => {
  return (
    <>
      <h2
        className="html-text-sub-heading"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(subHeading) }}
      ></h2>
    </>
  );
};

export default SubHeadingHtml;

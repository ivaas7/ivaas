import React from "react";
import { sanitizeHtml } from "../../utility/sanitizeHtml";
import "./HtmlText.css";
const HeadingHtml = ({ heading }) => {
  return (
    <>
      <h2
        className="html-text-heading"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(heading) }}
      />
    </>
  );
};

export default HeadingHtml;

import React from "react";
import { sanitizeHtml } from "../../utility/sanitizeHtml";
import "./HtmlText.css";

const ParaHtml = ({ paras }) => {
  return (
    <>
      {paras.map((para, i) => (
        <p
          key={"paraHtml_" + i}
          className="html-text-paragraph"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(para) }}
        />
      ))}
    </>
  );
};

export default ParaHtml;

import React from "react";
import { sanitizeHtml } from "../../utility/sanitizeHtml";
import "./HtmlText.css";

const OrderHtml = ({ isOrder, orderList }) => {
  return (
    <>
      <ul className={`html-text-${isOrder ? "order" : "unorder"}-list`}>
        {orderList.map((u, i) => (
          <li
            key={"unorder_list_" + i}
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(u) }}
          ></li>
        ))}
      </ul>
    </>
  );
};

export default OrderHtml;

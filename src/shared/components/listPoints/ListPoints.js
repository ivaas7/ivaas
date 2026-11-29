import React from "react";
import Icon from "../icon/Icon";
import { sanitizeHtml } from "../../utility/sanitizeHtml";

const ListPoints = (props) => {
  return (
    <>
      <div className="feature-grids row text-center">
        {props.data.map((point, i) => (
          <div key={"ListPoint-" + i} className="col-lg-3" data-aos="fade-up">
            <div className="bottom-gd px-3">
              <span className="feature-icon-wrap" aria-hidden="true">
                <Icon name={point.icon} size="2.2em" />
              </span>
              <h3 className="my-4">{point.title}</h3>
              <p dangerouslySetInnerHTML={{ __html: sanitizeHtml(point.para) }} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ListPoints;

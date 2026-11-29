import React from "react";
import { Carousel } from "react-responsive-carousel";
import { Capitalization } from "../../utility/HelperMethod";
import { sanitizeHtml } from "../../utility/sanitizeHtml";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./Testimonial.css";
const Testimonial = ({ data }) => {
  return (
    <Carousel
      showArrows={true}
      infiniteLoop={true}
      showThumbs={false}
      showStatus={false}
      autoPlay={true}
      interval={6100}
      className="testimonial-main-box"
    >
      {data.map((review, i) => (
        <div key={"testimonial_" + i} className="container">
          <div className="testimonial-card">
            <img
              className="testimonial-images"
              src={review.img}
              alt={review.name}
              loading="lazy"
              decoding="async"
            />
            <div className="myCarousel">
              <h3>{Capitalization(review.name)}</h3>
              <span
                className="testimonial-visa-tag"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(review.visa) }}
              />
              <p dangerouslySetInnerHTML={{ __html: sanitizeHtml(review.para) }} />
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  );
};

export default Testimonial;

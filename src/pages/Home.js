import React, { Suspense, lazy } from "react";
import Banner from "../shared/components/banner/Banner";
import ListPoints from "../shared/components/listPoints/ListPoints";
import CustomSection from "../shared/components/customSection/CustomSection";
import Cards from "../shared/components/cards/Cards";
import { ourServices } from "../data/OurServices";
import { whyChooseUs } from "../data/WhyChooseUs";
import { testimonials } from "../data/Testimonial";
import { visaServices } from "../data/VisaServices";

const Testimonial = lazy(() =>
  import("../shared/components/testimonial/Testimonial")
);

const Home = () => {
  return (
    <>
      <Banner />
      <CustomSection heading="Visa Programs">
        <Cards data={visaServices} boxes={4} hasDetail={false} />
      </CustomSection>
      <CustomSection heading="Services">
        <Cards data={ourServices} hasDetail={true} />
      </CustomSection>
      <CustomSection heading="Why Choose Us">
        <ListPoints data={whyChooseUs} />
      </CustomSection>
      <CustomSection heading="Testimonial">
        <Suspense fallback={<div className="py-4 text-center">Loading testimonials...</div>}>
          <Testimonial data={testimonials} />
        </Suspense>
      </CustomSection>
    </>
  );
};

export default Home;

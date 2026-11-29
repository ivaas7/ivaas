import React, { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import NavLinks from "./shared/components/navigation/NavLinks";
import Footer from "./shared/components/footer/Footer";
import SideNavigation from "./shared/components/sideNavigation/SideNavigation";
import "./shared/css/style.css";

const Home = lazy(() => import("./pages/Home"));
const CanadaImmigration = lazy(() => import("./pages/immigration/Canada"));
const HongKong = lazy(() => import("./pages/immigration/HongKong"));
const CanadaStudy = lazy(() => import("./pages/study/Canada"));
const CanadaTourist = lazy(() => import("./pages/tourist/Canada"));
const UKTourist = lazy(() => import("./pages/tourist/UK"));
const USATourist = lazy(() => import("./pages/tourist/USA"));
const SchengenTourist = lazy(() => import("./pages/tourist/Europe"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const Policy = lazy(() => import("./pages/Policy"));

function App() {
  return (
    <>
      <NavLinks />
      <SideNavigation whatsapp={"9769601410"} />
      <Suspense fallback={<div className="container py-5 text-center">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* canada routes */}
          <Route
            path="/immigration-visa/canada"
            element={<CanadaImmigration />}
          />
          <Route path="/tourist-visa/canada" element={<CanadaTourist />} />
          <Route path="/study-visa/canada" element={<CanadaStudy />} />

          {/* hong kong routes */}
          <Route path="/immigration-visa/hong_kong" element={<HongKong />} />
          {/* UK routes */}
          <Route path="/tourist-visa/uk" element={<UKTourist />} />

          {/* USA routes */}
          <Route path="/tourist-visa/usa" element={<USATourist />} />

          {/*  Schengen routes */}
          <Route path="/tourist-visa/schengen" element={<SchengenTourist />} />

          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/privacy-policy" element={<Policy />} />
          <Route path="*" element={<ContactUs />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default App;

import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import ContactUs from "@/components/contact/ContactUs";
import Hero from "@/components/contact/Hero";
import OpenPositions from "@/components/contact/OpenPositions";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import React from "react";

const page = () => {
  return (
    <div className="overflow-hidden">
      <div className="bg-pricing-hero bg-center bg-cover lg:bg-full bg-no-repeat">
        <Navbar />
        <Hero />
      </div>
      <ContactUs />
      <OpenPositions/>
      <FastTrack />
      <Faq />
      <Footer />
      <BackToTop/>
    </div>
  );
};

export default page;

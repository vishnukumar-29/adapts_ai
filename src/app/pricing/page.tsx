import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import AdaptsPricing from "@/components/pricing/AdaptsPricing";
import Hero from "@/components/pricing/Hero";
import React from "react";

const page = () => {
  return (
    <div className="overflow-hidden">
      <div className="bg-bootstrapper-hero bg-center bg-cover bg-no-repeat">
        <Navbar />
        <Hero />
      </div>
      <AdaptsPricing />
      <Faq />
      <Footer />
      <BackToTop/>
    </div>
  );
};

export default page;

import Footer from "@/components/common/Footer";
import Heading from "@/components/common/Heading";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import AdaptsPricing from "@/components/pricing/AdaptsPricing";
import Hero from "@/components/pricing/Hero";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="overflow-hidden bg-pricing-hero bg-center bg-cover bg-no-repeat">
        <Navbar />
        <Hero/>
      </div>
      <div>
        <Heading className="text-white mt-20">
          Coming <span>Soon....</span>
        </Heading>
      </div>
      {/* <AdaptsPricing /> */}
      <Faq />
      <Footer />
    </div>
  );
};

export default page;

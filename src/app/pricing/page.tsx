
import AdaptsPricing from "@/components/pricing/AdaptsPricing";
import Hero from "@/components/pricing/Hero";
import React from "react";

const page = () => {
  return (
    <div className="overflow-hidden">
      <div className="bg-pricing-hero bg-center bg-cover bg-no-repeat">
        <Hero />
      </div>
      <AdaptsPricing />
    </div>
  );
};

export default page;

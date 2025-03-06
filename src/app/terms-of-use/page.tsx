import Navbar from "@/components/common/Navbar";
import Hero from "@/components/terms-of-use/Hero";
import TermsContent from "@/components/terms-of-use/TermsContent";
import React from "react";

const page = () => {
  return (
    <div className="overflow-hidden">
      <div className="bg-bootstrapper-hero bg-center bg-cover bg-no-repeat">
        <Navbar />
        <Hero/>
          </div>
          <TermsContent/>
    </div>
  );
};

export default page;
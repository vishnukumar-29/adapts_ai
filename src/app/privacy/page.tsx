
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import AllContent from "@/components/privacy/AllContent";
import Content from "@/components/privacy/Content";
import Hero from "@/components/privacy/Hero";
import React from "react";

const page = () => {
  return (
    <div className="overflow-hidden">
      <div className="bg-bootstrapper-hero bg-center bg-cover bg-no-repeat">
        <Navbar />
        <Hero/>
      </div>
      <AllContent />
      <Footer/>
    </div>
  );
};

export default page;

import Navbar from "@/components/common/Navbar";
import ContactUs from "@/components/contact/ContactUs";
import Hero from "@/components/contact/Hero";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="overflow-hidden bg-pricing-hero bg-center bg-cover lg:bg-full bg-no-repeat">
        <Navbar />
        <Hero />
      </div>
      <ContactUs />
    </div>
  );
};

export default page;

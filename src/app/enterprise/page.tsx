import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Heading from "@/components/common/Heading";
import Navbar from "@/components/common/Navbar";
import Card from "@/components/enterprise/Card";
import Hero from "@/components/enterprise/Hero";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import React from "react";

export default function Home() {
  return (
    <div className="">
      <div className="overflow-hidden ">
        <div className="bg-pricing-hero bg-center bg-cover bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
      </div>
      <Card />
      <FastTrack />
      <Faq />
      <Footer />
      <BackToTop />
    </div>
  );
}

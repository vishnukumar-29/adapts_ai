import Cards from "@/components/bootstrapper/Cards";
import Hero from "@/components/bootstrapper/Hero";
import CustomCards from "@/components/common/CustomCards";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import React from "react";

export default function Home() {
  return (
    <div className="">
      <div className="overflow-hidden bg-bootstrapper-hero bg-center bg-cover bg-no-repeat">
        <Navbar />
        <Hero />
      </div>
      <Cards />
      {/* <CustomCards/> */}
      <FastTrack />
      <Faq />
      <Footer />
    </div>
  );
}

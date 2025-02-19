import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import React from "react";
import Cards from "@/components/genAi/Cards";
import Hero from "@/components/genAi/Hero";

export default function Home() {
  return (
    <div className="">
      <div className="overflow-hidden">
        <Navbar />
        <Hero/>
      </div>
     <Cards/>
      <FastTrack/>
      <Faq />
      <Footer />
    </div>
  );
}

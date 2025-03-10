import React from "react";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import Hero from "@/components/genAi/Hero";
import Cards from "@/components/genAi/Cards";
import BackToTop from "@/components/common/BackToTop";
// import Cards from "@/components/genai/Cards";
// import Hero from "@/components/genai/Hero";

export default function Home() {
  return (
    <div className="">
      <div className="overflow-hidden">
        <Navbar />
        <Hero />
      </div>
      <Cards />
      <FastTrack />
      <Faq />
      <Footer />
      <BackToTop />
    </div>
  );
}

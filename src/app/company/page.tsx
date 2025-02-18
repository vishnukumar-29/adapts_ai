import Hero from "@/components/bootstrapper/Hero";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import MeetLeaders from "@/components/company/MeetLeaders";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import React from "react";

export default function Home() {
  return (
    <div className="">
      <div className="overflow-hidden">
        <Navbar />
        <Hero />
      </div>
      <MeetLeaders />
      <FastTrack/>
      <Faq />
      <Footer />
    </div>
  );
}

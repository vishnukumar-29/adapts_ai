import Footer from "@/components/common/Footer";
import Heading from "@/components/common/Heading";
import Navbar from "@/components/common/Navbar";
import Hero from "@/components/company/Hero";
import MeetLeaders from "@/components/company/MeetLeaders";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import React from "react";

export default function Home() {
  return (
    <div className="">
      <div className="overflow-hidden">
        <Navbar />
        <Hero/>
      </div>
      <div >
          <Heading className="text-white mt-20">Coming <span>Soon....</span></Heading>

        </div>
      {/* <MeetLeaders /> */}
      <FastTrack/>
      <Faq />
      <Footer />
    </div>
  );
}

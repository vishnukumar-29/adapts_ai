import Hero from "@/components/company/Hero";
import MeetLeaders from "@/components/company/MeetLeaders";
import FastTrack from "@/components/FastTrack";
import React from "react";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <div className="bg-pricing-hero bg-center bg-cover bg-no-repeat">
        <Hero/>
      </div>
      <MeetLeaders />
      <FastTrack/>
    </div>
  );
}

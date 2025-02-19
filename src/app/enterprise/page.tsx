import Card from "@/components/enterprise/Card";
import Hero from "@/components/enterprise/Hero";
import FastTrack from "@/components/FastTrack";
import React from "react";

export default function Home() {
  return (
    <div className="">
      <div className="overflow-hidden">
        <Hero/>
      </div>
      <Card/>
      <FastTrack/>
    </div>
  );
}

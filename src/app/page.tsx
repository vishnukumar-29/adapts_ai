import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import Hero from "@/components/Hero";
import Teams from "@/components/Teams";
import TransformingSecure from "@/components/TransformingSecure";
import Image from "next/image";
import React from "react";

export default function Home() {
  return (
    <div className="">
      <div className="overflow-hidden">
        <Navbar />
        <Hero />
      </div>
      <Teams />
      <TransformingSecure />
      <FastTrack />
      <Faq />
      <Footer />
    </div>
  );
}

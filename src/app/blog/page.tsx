import React from "react";
import BlogCards from "@/components/blog/BlogCards";
import Featured from "@/components/blog/Featured";
import Hero from "@/components/blog/Hero";
import Newsletter from "@/components/blog/Newsletter";
import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <div className="">
        <div className="bg-pricing-hero bg-center bg-cover bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
      </div>
      <Featured />
      <BlogCards />
      <Newsletter />
      <FastTrack />
      <Faq />
      <Footer />
      <BackToTop />
    </div>
  );
}

import Hero from "@/components/blog/Hero";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";

export default function Home() {
  return (
    <div>
      <div className="overflow-hidden">
        <Navbar />
        <Hero />
      </div>
      <FastTrack />
      <Faq />
      <Footer />
    </div>
  );
}

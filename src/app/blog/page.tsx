import Hero from "@/components/blog/Hero";
import Footer from "@/components/common/Footer";
import Heading from "@/components/common/Heading";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";

export default function Home() {
  return (
    <div>
      <div className="overflow-hidden">
        <Navbar />
        <Hero />
        <div >
          <Heading className="text-white mt-20">Coming <span>Soon....</span></Heading>

        </div>
      </div>
      <FastTrack />
      <Faq />
      <Footer />
    </div>
  );
}

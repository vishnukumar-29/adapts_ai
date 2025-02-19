import BlogCards from "@/components/blog/BlogCards";
import Featured from "@/components/blog/Featured";
import Hero from "@/components/blog/Hero";
import Newsletter from "@/components/blog/Newsletter";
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
      </div>
      <Featured />
      <BlogCards />
      <Newsletter />
      <FastTrack />
      <Faq />
      <Footer />
    </div>
  );
}

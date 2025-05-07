import BackToTop from "@/components/common/BackToTop";
import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Faq from "@/components/Faq";
import FastTrack from "@/components/FastTrack";
import Hero from "@/components/Hero";
import Teams from "@/components/Teams";
import TransformingSecure from "@/components/TransformingSecure";
import CookieConsent from "@/components/CookieConsent";

export default function Home() {
  return (
    <div className="overflow-clip relative">
      <div className="bg-hero-mobile sm:bg-hero-bg bg-cover bg-center bg-no-repeat">
        <Navbar />
        <Hero />
      </div>

      <Teams />
      <TransformingSecure />
      <FastTrack />
      <Faq />
      <Footer />
      <BackToTop />
      <CookieConsent />
    </div>
  );
}

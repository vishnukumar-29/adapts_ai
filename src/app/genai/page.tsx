import FastTrack from "@/components/FastTrack";
import Cards from "@/components/genai/Cards";
import Hero from "@/components/genai/Hero";

export default function Home() {
  return (
    <div className="">
      <div className="overflow-hidden">
        <Hero />
      </div>
      <Cards />
      <FastTrack />
    </div>
  );
}

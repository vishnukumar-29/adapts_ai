import Head from "next/head";
import React from "react";
import Heading from "./common/Heading";
import Cta from "./common/Cta";

const Hero = () => {
  return (
    <div className="text-white">
      <Heading>
        Built for Teams That <span>Lead the</span> Market
      </Heading>
      <Cta>Sign Up</Cta>
    </div>
  );
};

export default Hero;

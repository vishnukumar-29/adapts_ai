import Head from "next/head";
import React from "react";
import Heading from "./common/Heading";
import Cta from "./common/Cta";
import Paragraph from "./common/Paragraph";

const Hero = () => {
  return (
    <div className="text-white">
      <Heading>
        Built for Teams That <span>Lead the</span> Market
      </Heading>
      <Paragraph>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint quasi
        veniam placeat obcaecati
      </Paragraph>
      <Cta>Sign Up</Cta>
      <Cta variant="outline">Sign Up</Cta>
    </div>
  );
};

export default Hero;

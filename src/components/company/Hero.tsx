import React from "react";
import Icons from "../common/Icons";
import Image from "next/image";
import PrimaryHeading from "../common/PrimaryHeading";
import HeadingBox from "../common/HeadingBox";

const Hero = () => {
  return (
    <div className="pt-[50px] lg:mb-3 relative z-10">
      <Image
        width={146}
        height={624}
        src="/assets/images/pricing/webp/gradient-left-layer.webp"
        alt="gradient-left-layer"
        className="max-w-[146px] w-full h-[624px] z-10 pointer-events-none rotate-[60deg] right-0 absolute -top-[70%]"
      />
      <Image
        width={146}
        height={624}
        src="/assets/images/pricing/webp/gradient-right-layer.webp"
        alt="gradient-left-layer"
        className="max-w-[146px] w-full h-[624px] z-10 pointer-events-none -rotate-[60deg] left-0 absolute -top-[70%]"
      />
      <div className="container max-w-[1164px] mx-auto">
         <PrimaryHeading className="my-4">
              There’s a Better Path to <HeadingBox> Modern Application</HeadingBox>
        </PrimaryHeading>
        <p className="max-w-[666px] text-alabaster text-opacity-90 text-base md:text-xl !leading-normal text-center mx-auto font-normal">
          <span className="text-light-pink font-bold"> Our Mission:</span>{" "}
          Empower organizations to accelerate innovation by automating
          maintenance and modernization of existing systems.
        </p>
      </div>
    </div>
  );
};

export default Hero;

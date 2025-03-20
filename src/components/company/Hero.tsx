import React from "react";
import Icons from "../common/Icons";
import Image from "next/image";
import PrimaryHeading from "../common/PrimaryHeading";
import HeadingBox from "../common/HeadingBox";

const Hero = () => {
  return (
    <div className="pt-32 sm:pt-36 md:pt-48 pb-24 lg:pb-[140px] lg:mb-3 relative z-10">
      <Image
        src="/assets/images/bootstrapper/webp/hero-top-right-ellipse.webp"
        alt="hero-top-right"
        className="pointer-events-none lg:top-[-20%] opacity-85 bottom-1/4 right-0 absolute"
        width={524}
        height={177}
      />
      <Image
        width={546}
        height={240}
        src="/assets/images/blog/webp/left-blog-ellipse.webp"
        alt="gradient-left-layer"
        className="z-10 pointer-events-none opacity-85 left-[-10%] absolute -top-[40%]"
      />{" "}
      <div className="container max-w-[1164px] mx-auto">
        <PrimaryHeading className="mb-4">
          There’s a Better Path to
          <HeadingBox className="pl-[10px]"> Modern Application</HeadingBox>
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

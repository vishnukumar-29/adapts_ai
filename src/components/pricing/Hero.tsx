import React from "react";
import Paragraph from "../common/Paragraph";
import Cta from "../common/Cta";
import Image from "next/image";
import PrimaryHeading from "../common/PrimaryHeading";
import HeadingBox from "../common/HeadingBox";

const Hero = () => {
  return (
    <div className="pt-32 sm:pt-36 md:pt-48 lg:mb-3 relative z-10">
      <Image
        width={146}
        height={624}
        src="/assets/images/pricing/webp/gradient-right-layer.webp"
        alt="gradient-left-layer"
        className="pointer-events-none -top-[40%] -left-[50%] absolute w-full h-full rotate-[45deg]"
      />
      <Image
        src="/assets/images/bootstrapper/webp/hero-top-right-ellipse.webp"
        alt="hero-top-right"
        className="pointer-events-none lg:top-[-26%] bottom-1/4 -right-[10%] absolute"
        width={624}
        height={177}
      />
      <div className="container max-w-[1164px] mx-auto">
        <PrimaryHeading className="mb-4">
          AdaptsAI<HeadingBox> Pricing</HeadingBox>
        </PrimaryHeading>
        <Paragraph className="!text-center text-base md:!text-xl !leading-normal mb-2 md:!mb-[10px]">
          Lightspeed modernization with enterprise quality
        </Paragraph>
        <Paragraph className="!text-center text-base md:!text-xl !leading-normal">
          Take the leap to transform software development lifecycle
        </Paragraph>
        <a href="/contact">
          <Cta className="!mx-auto flex !mt-6 md:!mt-8 !h-[49px] md:!h-[52px]">
            Contact Us
          </Cta>
        </a>
      </div>
    </div>
  );
};

export default Hero;

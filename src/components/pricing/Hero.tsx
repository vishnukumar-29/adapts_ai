import React from "react";
import Icons from "../common/Icons";
import Paragraph from "../common/Paragraph";
import Cta from "../common/Cta";
import Image from "next/image";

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
        <h1 className="text-white montserrat font-semibold text-custom-2xl md:text-custom-xl text-center leading-121 mb-4">
          AdaptsAI&nbsp;
          <span className="text-gradient inline-block pl-2 pe-2 max-sm:my-1 sm:pe-1 border-gradient-heading relative">
            <Icons
              className="absolute z-50 top-0 left-0 -translate-y-1/2 -translate-x-1/2"
              icon="headingBoxElapses"
            />
            <Icons
              className="absolute z-50 top-0 right-0 -translate-y-1/2 translate-x-1/2"
              icon="headingBoxElapses"
            />
            <Icons
              className="absolute z-50 bottom-0 left-0 translate-y-1/2 -translate-x-1/2"
              icon="headingBoxElapses"
            />
            <Icons
              className="absolute z-50 bottom-0 right-0 translate-y-1/2 translate-x-1/2"
              icon="headingBoxElapses"
            />
            Pricing
          </span>
        </h1>
        <Paragraph className="!text-center text-base md:!text-xl !leading-normal mb-2 md:!mb-[10px]">
          Lightspeed modernization with enterprise quality
        </Paragraph>
        <Paragraph className="!text-center text-base md:!text-xl !leading-normal">
          Take the leap to transform software development lifecycle
        </Paragraph>
        <Cta className="!mx-auto flex !mt-6 md:!mt-8 !h-[49px] md:!h-[52px]">
          Contact Us
        </Cta>
      </div>
    </div>
  );
};

export default Hero;

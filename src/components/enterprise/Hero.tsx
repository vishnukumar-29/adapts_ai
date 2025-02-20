import React from "react";
import Paragraph from "../common/Paragraph";
import Icons from "../common/Icons";
import Image from "next/image";

const Hero = () => {
  return (
    <div className="pt-[50px] lg:mb-3 relative z-10">
      <Image
             width={146}
             height={624}
             src="/assets/images/pricing/webp/gradient-right-layer.webp"
             alt="gradient-left-layer"
             className="pointer-events-none top-0 -left-[45%] absolute w-full h-full rotate-[45deg]"
           />
                 <Image src="/assets/images/bootstrapper/webp/hero-top-right-ellipse.webp" alt="hero-top-right" className="pointer-events-none lg:top-[-20%] bottom-1/4 right-0 absolute" width={624} height={177}/>
      <div className="container max-w-[1164px] mx-auto">
        <h1 className="text-white montserrat font-semibold text-custom-2xl md:text-custom-xl text-center leading-121">
          Adapting AI to Meet
          <span className="text-gradient mx-auto !w-fit block pl-2 pe-2 max-sm:my-1 sm:pe-1 border-gradient-heading relative">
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
            Enterprise Needs
          </span>
        </h1>
        <Paragraph className="text-center mb-24 md:mb-[120px] lg:mb-[160px] xl:mb-[200px] lg:!leading-150 mt-4 lg:!text-xl">
          Use AI with confidence and full control over your code
        </Paragraph>
      </div>
    </div>
  );
};

export default Hero;

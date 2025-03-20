import React from "react";
import Paragraph from "../common/Paragraph";
import Icons from "../common/Icons";
import Image from "next/image";
import PrimaryHeading from "../common/PrimaryHeading";
import HeadingBox from "../common/HeadingBox";

const Hero = () => {
  return (
    <div className="pt-32 sm:pt-36 md:pt-48 lg:mb-3 pb-24 md:pb-[120px] lg:pb-[160px] xl:pb-[200px] relative z-10">
      <Image
        width={646}
        height={240}
        src="/assets/images/blog/webp/left-blog-ellipse.webp"
        alt="gradient-left-layer"
        className="z-10 pointer-events-none left-[-6%] absolute -top-[80%]"
      />
      <Image
        src="/assets/images/bootstrapper/webp/hero-top-right-ellipse.webp"
        alt="hero-top-right"
        className="pointer-events-none lg:top-[-20%] bottom-1/4 right-0 absolute"
        width={624}
        height={177}
      />
      <div className="container max-w-[1164px] mx-auto">
        <PrimaryHeading className="mb-4">
          Adapting AI to Meet<HeadingBox> Enterprise Needs</HeadingBox>
        </PrimaryHeading>
        <Paragraph className="text-center  lg:!leading-150 mt-4 lg:!text-xl">
          Use AI with confidence and full control over your code
        </Paragraph>
      </div>
    </div>
  );
};

export default Hero;

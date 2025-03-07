"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Badge from "./common/Badge";
import Cta from "./common/Cta";
import GradientCard from "./common/GradientCard";
import Icons from "./common/Icons";
import Paragraph from "./common/Paragraph";
import PrimaryHeading from "./common/PrimaryHeading";
import HeadingBox from "./common/HeadingBox";
import dynamic from "next/dynamic";
import HeroLottie from "../../public/assets/json/Hero-lottie.json";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });


const Hero = () => {
  const HERO_CARD_LIST = [
    "Reverse engineer application code into detailed specs and diagrams.",
    "Up-to-date wiki for maintenance and modernization requirements.",
    "Generate modern application with confidence of complete coverage.",
  ];
  return (
    <div className="relative z-50">
      <Image
        src="/assets/images/webp/hero-layer.webp"
        alt="circle"
        width={606}
        height={510}
        className="absolute opacity-60 bottom-[10%] start-0 z-0 pointer-events-none"
      />
      <Image
        src="/assets/images/webp/right-ellipse-hero.webp"
        alt="circle"
        width={606}
        height={126}
        className="absolute top-[-16%] right-0 z-0 pointer-events-none"
      />
      <div className="text-white pt-10 sm:pt-12 md:pt-16 pb-[100px] sm:pb-24 md:pb-28 lg:pb-36 xl:pb-[185px] max-w-[1180px] px-10 sm:px-5 mx-auto">
        <div className="relative">
          <Image
            src="/assets/images/webp/hero-elipse-circ.webp"
            alt="circle"
            width={533}
            height={276}
            className="absolute -bottom-3 left-1/2 max-sm:min-h-[165px] -translate-x-1/2 z-0 translate-y-1/2"
          />

          <Badge className="max-w-[170px] sm:max-w-[230px]">
            AI-POWERED modernization
          </Badge>

          <PrimaryHeading className="my-4">
            Deconstructing Code to<HeadingBox>Modernize</HeadingBox> with
            Confidence
          </PrimaryHeading>

          <Paragraph className="text-center max-sm:max-w-[360px] mx-auto">
            Our GenAI-powered engine can save over 80% effort by understanding
            your existing code and driving modernization.
          </Paragraph>
          <div className="mt-8 flex gap-4 items-center justify-center max-sm:flex-col max-sm:max-w-[340px] mx-auto max-sm:px-2">
            <Cta className="max-sm:w-full text-nowrap max-sm:!text-sm max-md:!py-3.5 max-md:h-[49px] ">
              Book A Demo!
            </Cta>
            <Cta
              variant="outline"
              className="max-sm:w-full py-3.5 max-sm:!text-sm md:!py-[15px] hover:!text-white max-md:h-[49px] md:h-[51.37px] !flex items-center gap-x-2.5 relative justify-center"
            >
              Watch the Video
            </Cta>
          </div>
        </div>
        <div className="pt-14 mt-1 relative z-10 max-sm:-mx-2">
          <Image
            src="/assets/images/webp/hero-logo.webp"
            alt="circle"
            width={106}
            height={106}
            sizes="100vw"
            className="mx-auto max-sm:size-16 max-lg:size-24 size-[106px] relative z-10"
          />
          <div className="flex flex-wrap pt-8 sm:pt-12 md:pt-16 lg:pt-20 relative justify-center gap-y-4 md:gap-y-6 z-0">
            <Image
              src="/assets/images/svg/hero-border-line-straight.svg"
              alt="circle"
              width={2}
              height={8}
              className="absolute block sm:hidden top-0 left-1/2 -translate-x-1/2  max-sm:-translate-y-1/2 max-sm:-top-1"
            />
            <Image
              src="/assets/images/svg/hero-border-line-straight.svg"
              alt="circle"
              width={2}
              height={8}
              className="absolute top-0 left-1/2 -translate-x-1/2 translate-y-full hidden sm:block lg:hidden"
            />
            {/* <Image
              src="/assets/images/svg/hero-border-line.svg"
              alt="circle"
              width={762}
              height={81}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] lg:w-[700px] xl:w-[762px] h-auto hidden sm:block"
            /> */}

            <div className="absolute -top-[20px] lg:-top-[30px] xl:-top-[40px] left-1/2 -translate-x-1/2 w-[500px] lg:w-[700px] xl:w-[762px] h-auto hidden sm:block">
              <Lottie animationData={HeroLottie} className="" loop />
            </div>
            <div className="flex flex-col gap-4 sm:gap-0 sm:flex-row">
              <div className="w-full sm:w-6/12 lg:w-4/12 sm:px-1 md:px-3 lg:px-4 relative z-10 xl:mt-[1px] table_data">
                <GradientCard
                  index={0}
                  className="h-full !text-sm flex items-center justify-center bg-[#407BFF1A]"
                >
                  Reverse engineer application code into detailed specs and
                  diagrams.
                </GradientCard>
              </div>

              <div className="w-full sm:w-6/12 lg:w-4/12 sm:px-1 md:px-3 lg:px-4 relative z-10 xl:mt-[1px] table_data">
                <GradientCard
                  index={1}
                  className="h-full flex items-center justify-center bg-[#407BFF1A] box-2"
                >
                  Up-to-date wiki for maintenance and modernization
                  requirements.
                </GradientCard>
              </div>

              <div className="w-full sm:w-6/12 lg:w-4/12 sm:px-1 md:px-3 lg:px-4 relative z-10 xl:mt-[1px] table_data">
                <GradientCard
                  index={2}
                  className="h-full flex items-center justify-center bg-[#407BFF1A] box-3"
                >
                  Generate modern application with confidence of complete
                  coverage.
                </GradientCard>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

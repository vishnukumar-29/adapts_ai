import React from "react";
import Icons from "../common/Icons";
import Paragraph from "../common/Paragraph";
import {
  HERO_ARCHITECTURE_DATA_LIST,
  HERO_GIT_DATA_LIST,
  HERO_SOCIAL_DATA_LIST,
} from "@/utils/helper";
import Image from "next/image";
import Link from "next/link";
import PrimaryHeading from "../common/PrimaryHeading";
import HeadingBox from "../common/HeadingBox";

interface ArchitectureData {
  title: string;
  description: string;
}

interface SocialData {
  url: string;
  icon: string;
}
const Hero: React.FC = () => {
  return (
    <div className="relative z-10">
      <Image
        src="/assets/images/bootstrapper/webp/hero-top-right-ellipse.webp"
        alt="hero-top-right"
        className="pointer-events-none lg:top-[-20%] bottom-1/4 right-0 absolute"
        width={604}
        height={177}
      />
       <Image
              width={606}
              height={240}
              src="/assets/images/blog/webp/left-blog-ellipse.webp"
              alt="gradient-left-layer"
              className="z-10 pointer-events-none left-[-6%] absolute -top-[26%]"
            />
      <div className="container max-w-[1140px] md:px-5 sm:px-3 xl:px-0">
        <div className="pt-10 sm:pt-12 md:pt-16 pb-24">
          <PrimaryHeading className="mb-4">
            Your Code <HeadingBox>Explained in Wiki</HeadingBox>
          </PrimaryHeading>
          <Paragraph className="text-center lg:mb-[104px] lg:!leading-normal mt-4 mb-12 lg:!text-xl">
            Code reverse engineered into detailed specifications and diagrams
          </Paragraph>

          <div className="max-w-[1050px] flex md:flex-row w-full max-md:gap-16 flex-col items-center justify-between mx-auto">
            <div className="relative z-30 mt-7 max-h-[199px] md:max-w-[76px] max-w-[200px] max-md:mx-auto border-gradient-color h-full sm:py-6 flex justify-center items-center py-3 px-8 md:px-[15px] bg-light-sky-blue after:!rounded-[99px] rounded-full after:border-2">
              <div className="flex md:flex-col flex-row gap-2">
                {HERO_SOCIAL_DATA_LIST.map(
                  (data: SocialData, index: number) => (
                    <Link
                      target="blank"
                      href={data.url}
                      key={index}
                      className="border-[1.08px] group bg-light-sky-blue border-dark-purple rounded-full min-w-[46px] h-[46px] flex justify-center items-center"
                    >
                      <Image
                        src={data.icon}
                        height={12}
                        width={26}
                        className="group-hover:scale-110 duration-300"
                        alt={data.icon}
                      />
                    </Link>
                  )
                )}
              </div>
            </div>
              <div className="border-[1.03px] rounded-full size-11 w-11 h-11 bg-off-black-bg flex justify-center items-center border-off-sky-blue">
              <Image
                        src="/assets/images/svg/circle-svg.svg"
                        height={28}
                        width={23}
                        className="group-hover:scale-110 duration-300"
                        alt="circle"
                      />
            </div>
            <div className="flex flex-col lg:max-w-[255px] max-md:max-w-full  max-md:mx-auto items-center justify-center w-full relative z-10 gap-3 sm:gap-2 md:gap-[13px]">
              <Image
                src="/assets/images/webp/hero-logo.webp"
                alt="circle"
                width={106}
                height={106}
                className="mx-auto size-10 absolute -top-[36%] sm:top-[-28%] left-1/2 pointer-events-none -translate-x-1/2 translate-y-full md:hidden z-10"
              />
              <Image
                src="/assets/images/svg/hero-border-line-straight.svg"
                alt="circle"
                width={2}
                height={20}
                className="absolute top-[-56%] sm:top-[-50%] left-1/2 -translate-x-1/2 pointer-events-none translate-y-full block md:hidden"
              />
              <Image
                src="/assets/images/webp/hero-logo.webp"
                alt="circle"
                width={106}
                height={106}
                className="mx-auto size-10 pointer-events-none absolute top-[90%] sm:top-[92%] left-1/2 -translate-x-1/2 translate-y-full md:hidden z-10"
              />
              {/* <Image
                src="/assets/images/bootstrapper/webp/bootstrapper-left-arrow.webp"
                alt="circle"
                width={270}
                height={267}
                className=" pointer-events-none md:block hidden absolute top-1/2 bottom-1/2 -translate-y-1/2 right-[-16%] min-[840px]:right-[-10%] max-custom-lg:max-w-[260px] custom-lg:right-[-10%] lg:-right-full"
              />
              <Image
                src="/assets/images/bootstrapper/webp/bootstrapper-right-arrow.webp"
                alt="circle"
                width={270}
                height={267}
                className=" pointer-events-none md:block hidden absolute top-1/2 bottom-1/2 -translate-y-1/2 left-[-16%] min-[840px]:left-[-10%] max-custom-lg:max-w-[260px] custom-lg:left-[-10%] lg:-left-full"
              /> */}
              <Image
                src="/assets/images/svg/hero-border-line-straight.svg"
                alt="circle"
                width={2}
                height={50}
                className="absolute sm:top-[70%] top-[62%] left-1/2 pointer-events-none -translate-x-1/2 translate-y-full block md:hidden"
              />
              {HERO_ARCHITECTURE_DATA_LIST.map(
                (data: ArchitectureData, index: number) => (
                  <div
                    key={index}
                    className="border-2 relative z-10 px-1 max-w-[255px] flex-col w-full flex justify-center items-center min-h-14 sm:min-h-[76px] border-off-sky-blue rounded-full bg-light-sky-blue"
                  >
                    <Paragraph className="!font-semibold max-md:!text-sm text-nowrap">
                      {data.title}
                    </Paragraph>
                    <Paragraph className="text-nowrap max-md:!text-sm">
                      {data.description}
                    </Paragraph>
                  </div>
                )
              )}
            </div>
            <div className="border-[1.03px] rounded-full size-11 w-11 h-11 bg-off-black-bg flex justify-center items-center border-off-sky-blue">
              <Image
                        src="/assets/images/svg/circle-svg.svg"
                        height={28}
                        width={23}
                        className="group-hover:scale-110 duration-300"
                        alt="circle"
                      />
            </div>
            <div className="relative z-20 border-gradient-color-hero max-md:mx-auto bg-light-sky-blue after:!rounded-[99px] after:border-2 max-w-[230px] min-h-14 sm:h-[61px] flex justify-center px-4 items-center w-full rounded-full">
              <div className="flex">
                <p className="!text-sm flex text-white font-Poppins font-semibold">
                  Developer Wiki with Onboarding Buddy{" "}
                  <Link
                    target="blank"
                    href="/"
                    className="border-[1.08px] group ml-1.5 bg-light-sky-blue border-dark-purple rounded-full min-w-[46px] w-14 h-[46px] flex justify-center items-center"
                  >
                    <Image
                      src="/assets/images/bootstrapper/svg/mouse-select.svg"
                      height={12}
                      width={26}
                      className="group-hover:scale-110 duration-300"
                      alt="mouse"
                    />
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

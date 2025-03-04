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
        src="/assets/images/bootstrapper/webp/hero-left-bootom-ellipse.webp"
        alt="hero-bottom-left"
        className="pointer-events-none lg:-bottom-1/4 bottom-0 -left-[10%] absolute"
        width={604}
        height={177}
      />
      <Image
        src="/assets/images/bootstrapper/webp/hero-left-top-ellipse.webp"
        alt="hero-top-left"
        className="pointer-events-none top-0 -left-[10%] absolute"
        width={604}
        height={177}
      />
      <Image
        src="/assets/images/bootstrapper/webp/hero-top-right-ellipse.webp"
        alt="hero-top-right"
        className="pointer-events-none lg:top-[-20%] bottom-1/4 right-0 absolute"
        width={624}
        height={177}
      />
      <div className="container max-w-[1140px] md:px-5 sm:px-3 xl:px-0">
        <div className="md:pt-20 pt-10 lg:pb-24 pb-14 md:pb-[121px]">
           <PrimaryHeading className="mb-4">
            Your Code <HeadingBox>Explained in Wiki</HeadingBox>
          </PrimaryHeading>
          <Paragraph className="text-center lg:mb-[107px] lg:!leading-normal mt-4 mb-12 lg:!text-xl">
            Code reverse engineered  into detailed specifications and diagrams
          </Paragraph>

            <div className="flex lg:flex-row flex-col gap-24 items-center justify-between">
            <div className="flex lg:flex-col sm:flex-row flex-col lg:max-w-[255px] sm:max-w-full max-w-[255px] max-lg:justify-center w-full relative z-10 gap-3 sm:gap-2 md:gap-[13px]">
              <Image
                src="/assets/images/bootstrapper/webp/architecture-left-arrow.webp"
                alt="left"
                height={176}
                width={135}
                className="absolute pointer-events-none -z-10 lg:top-1/2 top-[10%] lg:block hidden -right-1/2  -translate-y-1/2"
              />
              <Image
                src="/assets/images/webp/hero-logo.webp"
                alt="circle"
                width={106}
                height={106}
                className="mx-auto size-10 pointer-events-none absolute sm:top-[80%] top-[96%] left-1/2 -translate-x-1/2 translate-y-full lg:hidden z-10"
              />
              <Image
                src="/assets/images/svg/hero-border-line-straight.svg"
                alt="circle"
                width={2}
                height={50}
                className="absolute sm:top-0 top-[62%] left-1/2 pointer-events-none -translate-x-1/2 translate-y-full block lg:hidden"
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
            <div className="relative z-20 border-gradient-color-hero bg-light-sky-blue after:!rounded-[99px] after:border-2 max-w-[200px] lg:max-w-[121px] min-h-14 sm:h-[61px] text-center flex justify-center items-center w-full rounded-full">
              <Image
                src="/assets/images/webp/hero-logo.webp"
                alt="circle"
                width={106}
                height={106}
                className="mx-auto size-10 absolute top-[80%] left-1/2 pointer-events-none -translate-x-1/2 translate-y-full lg:hidden z-10"
              />
              <Image
                src="/assets/images/svg/hero-border-line-straight.svg"
                alt="circle"
                width={2}
                height={20}
                className="absolute top-[-18%] left-1/2 -translate-x-1/2 pointer-events-none translate-y-full block lg:hidden"
              />
              <Paragraph className="!text-sm font-semibold">
                Architecture Design
              </Paragraph>
            </div>
            <div className="flex lg:flex-col sm:flex-row flex-col xl:mr-10 max-lg:justify-center lg:max-w-[255px] sm:max-w-full max-w-[255px] relative z-10 w-full gap-3 sm:gap-1.5 md:gap-[13px]">
              <Image
                src="/assets/images/webp/hero-logo.webp"
                alt="circle"
                width={106}
                height={106}
                className="mx-auto size-10 absolute sm:top-[80%] top-[96%] pointer-events-none left-1/2 -translate-x-1/2 translate-y-full lg:hidden z-10"
              />
              <Image
                src="/assets/images/svg/hero-border-line-straight.svg"
                alt="circle"
                width={2}
                height={20}
                className="absolute sm:top-0 top-[62%] left-1/2 -translate-x-1/2 pointer-events-none translate-y-full block lg:hidden"
              />
              <Image
                src="/assets/images/bootstrapper/webp/architecture-right-arrow.webp"
                alt="right"
                height={176}
                width={135}
                className="absolute pointer-events-none -z-10 md:top-1/2 top-[90%] lg:block hidden -left-1/2 -translate-y-1/2"
              />
              <Image
                src="/assets/images/bootstrapper/webp/hero-social-icon-arrow.webp"
                alt="left"
                height={146}
                width={174}
                className="absolute pointer-events-none xl:h-[186px] lg:block hidden -z-10 max-lg:-top-1/2 top-1/2 xl:-right-[65%] -right-1/2 -translate-y-1/2"
              />
              {HERO_GIT_DATA_LIST.map((data: string, index: number) => (
                <div
                  key={index}
                  className="border-2 border-dark-purple rounded-full max-w-[255px] flex-col w-full flex justify-center items-center min-h-14 sm:min-h-[76px] bg-light-sky-blue"
                >
                  <Paragraph className="!font-semibold">{data}</Paragraph>
                  <Image
                    src="/assets/images/bootstrapper/svg/git-icon.svg"
                    width={40}
                    height={16}
                    className="w-10 sm:mt-2 h-4"
                    alt="git-icon"
                  />
                </div>
              ))}
            </div>
            <div className="relative z-30 border-gradient-color h-full sm:py-6 py-3 px-8 lg:px-[15px] bg-light-sky-blue after:!rounded-[99px] rounded-full after:border-2">
              <div className="flex lg:flex-col flex-row gap-2">
                {HERO_SOCIAL_DATA_LIST.map(
                  (data: SocialData, index: number) => (
                    <Link
                      target="blank"
                      href={data.url}
                      key={index}
                      className="border-[1.08px] group bg-light-sky-blue border-dark-purple rounded-full w-[46px] h-[46px] flex justify-center items-center"
                    >
                      <Image
                        src={data.icon}
                        height={12}
                        width={21}
                        className="group-hover:scale-110 duration-300"
                        alt={data.icon}
                      />
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>

            {/* <div className="max-w-[755px] flex justify-between mx-auto">
              <div className="relative z-30 mt-7 max-h-[199px] max-w-[76px] border-gradient-color h-full sm:py-6 py-3 px-8 lg:px-[15px] bg-light-sky-blue after:!rounded-[99px] rounded-full after:border-2">
                <div className="flex md:flex-col flex-row gap-2">
                  {HERO_SOCIAL_DATA_LIST.map((data: SocialData, index: number) => (
                    <Link
                      target="blank"
                      href={data.url}
                      key={index}
                      className="border-[1.08px] group bg-light-sky-blue border-dark-purple rounded-full w-[46px] h-[46px] flex justify-center items-center"
                    >
                      <Image
                        src={data.icon}
                        height={12}
                        width={26}
                        className="group-hover:scale-110 duration-300"
                        alt={data.icon}
                      />
                    </Link>
                  ))}
                </div>
            </div>
            <div className="flex md:flex-col sm:flex-row flex-col lg:max-w-[255px] sm:max-w-full max-w-[255px] max-lg:justify-center w-full relative z-10 gap-3 sm:gap-2 md:gap-[13px]">
              <Image
                src="/assets/images/webp/hero-logo.webp"
                alt="circle"
                width={106}
                height={106}
                className="mx-auto size-10 pointer-events-none absolute sm:top-[80%] top-[96%] left-1/2 -translate-x-1/2 translate-y-full md:hidden z-10"
              />
               <Image
                src="/assets/images/bootstrapper/webp/bootstrapper-left-arrow.webp"
                alt="circle"
                width={110}
                height={267}
                className=" pointer-events-none absolute top-1/2 bottom-1/2 -translate-y-1/2 -left-[40%]"
              />
              <Image
                src="/assets/images/svg/hero-border-line-straight.svg"
                alt="circle"
                width={2}
                height={50}
                className="absolute sm:top-0 top-[62%] left-1/2 pointer-events-none -translate-x-1/2 translate-y-full block lg:hidden"
              />
              {HERO_ARCHITECTURE_DATA_LIST.map((data: ArchitectureData, index: number) => (
                <div
                  key={index}
                  className="border-2 relative z-10 px-1 max-w-[255px] flex-col w-full flex justify-center items-center min-h-14 sm:min-h-[76px] border-off-sky-blue rounded-full bg-light-sky-blue"
                >
                  <Paragraph className="!font-semibold max-md:!text-sm text-nowrap">{data.title}</Paragraph>
                  <Paragraph className="text-nowrap max-md:!text-sm">{data.description}</Paragraph>
                </div>
              ))}
            </div>
             <div className="relative z-20 border-gradient-color-hero bg-light-sky-blue after:!rounded-[99px] after:border-2 max-w-[226px] lg:mt-24 min-h-14 sm:h-[61px] flex justify-center px-4 items-center w-full rounded-full">
             <Image
                src="/assets/images/webp/hero-logo.webp"
                alt="circle"
                width={106}
                height={106}
                className="mx-auto size-10 absolute top-[80%] left-1/2 pointer-events-none -translate-x-1/2 translate-y-full lg:hidden z-10"
              />
              <Image
                src="/assets/images/svg/hero-border-line-straight.svg"
                alt="circle"
                width={2}
                height={20}
                className="absolute top-[-18%] left-1/2 -translate-x-1/2 pointer-events-none translate-y-full block lg:hidden"
              />
              <div className="flex">
                <p className="!text-sm flex text-white font-Poppins font-semibold">
                 Developer Wiki with Onboarding Buddy  <Link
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
            </div> */}
        </div>
      </div>
    </div>
  );
};

export default Hero;

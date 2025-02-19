import Icons from "../common/Icons";
import Paragraph from "../common/Paragraph";
import {
  HERO_ARCHITECTURE_DATA_LIST,
  HERO_GIT_DATA_LIST,
  HERO_SOCIAL_DATA_LIST,
  AI_SOCIAL_DATA_LIST,
} from "@/utils/helper";
import Image from "next/image";
import Link from "next/link";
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
        <h1 className="text-white montserrat font-medium text-custom-2xl md:text-custom-xl text-center leading-121 mb-3 md:mb-6">
          Faster Modernization&nbsp;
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
            with GenAI
          </span>
        </h1>
        <p className="max-w-[666px] text-alabaster mb-20 lg:mb-[127px] text-opacity-90 text-base md:text-xl !leading-normal text-center mx-auto font-normal">
          Legacy code to requirements to modern stack, saving 90% effort!
        </p>

        {/* table */}

        <div className="flex lg:flex-row flex-col gap-16 xl:gap-20 items-center justify-between">
          <div className="relative z-30 border-gradient-color h-full py-5 px-8 lg:px-3.5 bg-light-sky-blue after:!rounded-[99px] rounded-full after:border-2">
            <div className="flex lg:flex-col flex-row gap-2">
            <Image
              src="/assets/images/webp/hero-logo.webp"
              alt="circle"
              width={106}
              height={106}
              className="mx-auto size-10 absolute sm:top-[80%] top-[66%]  left-1/2 -translate-x-1/2 translate-y-full lg:hidden z-10"
            />
            <Image
              src="/assets/images/svg/hero-border-line-straight.svg"
              alt="circle"
              width={2}
              height={20}
              className="absolute sm:top-0 top-[52%] -z-20 left-1/2 -translate-x-1/2  translate-y-full block lg:hidden"
            />
            <Image
              src="/assets/images/svg/hero-border-line-straight.svg"
              alt="circle"
              width={2}
              height={20}
              className="absolute sm:top-[-27px] top-[52%] -z-20 left-[150%] rotate-90 -translate-x-1/2  translate-y-full hidden lg:block xl:hidden"
            />
            <Image
              src="/assets/images/webp/genai-hero-icon.png"
              alt="right"
              height={176}
              width={135}
              sizes="100vw"
              className="absolute min-w-[115px]  h-[200px] z-0 md:top-[54%] top-[90%] xl:block hidden lg:left-[75%] xl:left-[98%] -translate-y-1/2"
            />

              {AI_SOCIAL_DATA_LIST.map((data, index) => (
                <Link
                  target="blank"
                  href={data.url}
                  key={index}
                  className="border-[1.08px] group bg-light-sky-blue border-off-sky-blue rounded-full w-[46px] h-[46px] flex justify-center items-center"
                >
                  <Image
                    src={data.icon}
                    height={12}
                    width={21}
                    className="group-hover:scale-110 duration-300"
                    alt={data.icon}
                  />
                </Link>
              ))}
            </div>
          </div>
          <div className="flex lg:flex-col xl:ms-7 sm:flex-row flex-col lg:max-w-[255px] sm:max-w-full max-w-[255px] max-lg:justify-center w-full relative z-10 gap-3 sm:gap-2 md:gap-[13px]">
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
              className="absolute sm:top-0 top-[72%] left-1/2 pointer-events-none -translate-x-1/2 translate-y-full block lg:hidden"
            />
            {HERO_ARCHITECTURE_DATA_LIST.map((data, index) => (
              <div
                key={index}
                className="border-2 relative z-30 px-1 max-w-[255px] flex-col w-full flex justify-center items-center min-h-[76px] border-off-sky-blue rounded-full bg-light-sky-blue"
              >
                <Paragraph className="!font-semibold max-md:!text-sm text-nowrap">
                  {data.title}
                </Paragraph>
                <Paragraph className="text-nowrap max-md:!text-sm">
                  {data.description}
                </Paragraph>
              </div>
            ))}
          </div>
          <div className="relative z-20 border-gradient-color bg-light-sky-blue after:!rounded-[99px] after:border-2 max-w-[200px] lg:max-w-[121px] h-[61px] text-center flex justify-center items-center w-full rounded-full">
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
          <div className="flex lg:flex-col sm:flex-row flex-col max-lg:justify-center lg:max-w-[255px] sm:max-w-full max-w-[255px] relative z-10 w-full gap-3 sm:gap-1.5 md:gap-[13px]">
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
              className="absolute sm:top-0 top-[72%] left-1/2 -translate-x-1/2 pointer-events-none translate-y-full block lg:hidden"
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
              height={176}
              width={154}
              className="absolute lg:block hidden -z-10 max-lg:-top-1/2 top-1/2 xl:-right-[42%] -right-1/2 -translate-y-1/2"
            />
            {HERO_GIT_DATA_LIST.map((data, index) => (
              <div
                key={index}
                className="border-2 border-dark-purple rounded-full max-w-[255px] flex-col w-full flex justify-center items-center min-h-[76px] bg-light-sky-blue"
              >
                <Paragraph className="!font-semibold">{data}</Paragraph>
                <Image
                  src="/assets/images/bootstrapper/svg/git-icon.svg"
                  width={40}
                  height={16}
                  className="w-10 mt-2 h-4"
                  alt="git-icon"
                />
              </div>
            ))}
          </div>
          <div className="relative z-30 border-gradient-color h-full py-5 px-8 lg:px-3.5 bg-light-sky-blue after:!rounded-[99px] rounded-full after:border-2">
            <div className="flex lg:flex-col flex-row gap-2">
              {HERO_SOCIAL_DATA_LIST.map((data, index) => (
                <Link
                  target="blank"
                  href={data.url}
                  key={index}
                  className="border-[1.08px] group bg-light-sky-blue border-off-sky-blue rounded-full w-[46px] h-[46px] flex justify-center items-center"
                >
                  <Image
                    src={data.icon}
                    height={12}
                    width={21}
                    className="group-hover:scale-110 duration-300"
                    alt={data.icon}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

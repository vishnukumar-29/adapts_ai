"use client";
import React, { useState, useEffect, useLayoutEffect } from "react";
import Heading from "./common/Heading";
import Paragraph from "./common/Paragraph";
import Image from "next/image";
import Icons from "./common/Icons";
import { TAB_DATA_LIST } from "@/utils/helper";
import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const TransformingSecure = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [percentages, setPercentages] = useState([13, 38, 63, 78]);
  useEffect(() => {
    const updatePercentages = () => {
      if (window.innerWidth < 576) {
        setPercentages([0, 36, 64, 90]);
      } else if (window.innerWidth < 769) {
        setPercentages([0, 38, 67, 97]);
      } else if (window.innerWidth < 1280) {
        setPercentages([0, 37, 67, 98]);
      } else {
        setPercentages([0, 36, 68, 100]);
      }
    };
    updatePercentages();
    window.addEventListener("resize", updatePercentages);
    return () => window.removeEventListener("resize", updatePercentages);
  }, []);
  const width = percentages[activeIndex] || 0;

  return (
    <div className="text-white pt-16 xl:pt-5 relative ">
      <div className="size-[150px] rounded-full bg-button-linear absolute end-0 top-0 translate-x-1/2 blur-[100px] pointer-events-none"></div>
      <Heading className="max-w-[830px] px-5 text-center mx-auto mb-8 md:mb-12 lg:mb-[60px]">
        Transforming Secure, Modern <span>Development</span> with AdaptsAI
      </Heading>
      <div className="parent-scroll">
        <div className="flex flex-col items-center justify-between max-sm:overflow-auto">
          <div className="flex w-full justify-between max-md:ps-5 px-5 xl:px-0 items-center max-w-[1140px] mx-auto relative max-sm:min-w-[500px] max-sm:overflow-visible max-sm:h-16">
            <div
              className="h-[2px] max-sm:-translate-y-2 bg-[#407bff] rounded-full transition-all duration-300 ease-in-out  absolute bottom-[calc(0%_-_18px)] z-50 left-12 md:left-6"
              style={{
                width: `calc(${width}% - 46px)`,
              }}
            />
            {TAB_DATA_LIST.map((tab, index) => (
              <div key={index} className="flex items-center relative">
                <div
                  className={`before:pointer-events-none p-3 rounded-md border border-off-blue size-12 md:size-[58px] flex justify-center items-center cursor-pointer transition-all duration-300 ease-in-out transform  ${
                    activeIndex === index
                      ? "before:absolute before:top-0 before:left-0 before:w-full before:h-full   before:bg-button-linear-revert before:rounded-md "
                      : "border-off-blue bg-[#0b0b0b] "
                  }`}
                  onClick={() => setActiveIndex(index)}>
                  <Icons
                    className="relative z-[200]"
                    icon={tab.icon}
                    pathClass={`${
                      activeIndex === index
                        ? "fill-white relative z-[200] "
                        : "fill-[url(#paint0_linear_520_424)] "
                    }`}
                    pathClassStroke={` relative z-[200]   ${
                      activeIndex === index
                        ? "stroke-white"
                        : "stroke-[url(#paint0_linear_520_424)] "
                    }`}
                  />
                </div>
                <div
                  className={`size-3 start-[40%] rounded-full absolute bottom-[-47%] md:bottom-[-40%]  transition-all duration-300 ease-linear z-50 ${
                    activeIndex > index && " !scale-0 !opacity-0 "
                  } ${
                    activeIndex === index
                      ? "before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-button-linear-revert before:rounded-full before:z-20 before:transition-all before:duration-300 before:ease-linear"
                      : "border-[#212121] border bg-off-black z-30 "
                  }`}
                  onClick={() => setActiveIndex(index)}></div>
              </div>
            ))}
          </div>
          <div className="w-full h-[2px] bg-[#343434] rounded-full mt-4 relative  max-sm:-translate-y-2">
            <div className="w-full h-[2px] bg-[#343434] rounded-full mt-4  max-sm:-translate-y-2 absolute -top-2 sm:hidden right-0 translate-x-20"></div>
            <div className="h-[2px] bg-[#407bff] rounded-full transition-all duration-300 ease-in-out z-50 max-sm:relative md:left-6 w-[49px] min-[1200px]:w-20 xl:w-[calc((100vw_-_1090px)/2)]" />
          </div>
        </div>

        <div className="container !max-w-[1140px] mt-8 md:mt-10 lg:mt-[60px]">
          <div className="flex flex-row items-center justify-between flex-wrap">
            <div className="w-full lg:w-[45%] min-h-[305px] lg:min-h-[470px] flex flex-col justify-center">
              <Image
                width={297}
                height={182}
                sizes="100vw"
                alt="number img"
                className={` ${
                  activeIndex === 0
                    ? "max-lg:mx-auto max-w-[145px] md:max-w-[217px] -mb-2 lg:max-w-[281px] lg:h-[199px] w-full max-md:max-h-[110px] max-lg:max-h-[160px]"
                    : "max-lg:mx-auto max-w-[145px] md:max-w-[217px] -mb-2 lg:max-w-[297px] w-full max-md:max-h-[110px] max-lg:max-h-[160px]"
                } flex justify-center items-center`}
                src={TAB_DATA_LIST[activeIndex].imgSmall}
              />

              <Heading className="max-w-[330px] md:max-w-[460px] mb-2.5 !font-bold md:mb-4 !text-xl max-lg:mx-auto lg:text-start md:!text-custom-2xl">
                {TAB_DATA_LIST[activeIndex].title}
                {activeIndex === 0 && <span>apps</span>}
              </Heading>
              <Paragraph className="max-w-[580px] max-md:!text-sm max-sm:mx-1 lg:max-w-[461px] max-lg:text-center max-lg:mx-auto">
                {TAB_DATA_LIST[activeIndex].description}
              </Paragraph>
              {[1, 3].includes(activeIndex) &&
                TAB_DATA_LIST[activeIndex].descriptionSecond && (
                  <Paragraph className="max-w-[580px] max-md:!text-sm max-sm:mx-1 mt-4 lg:max-w-[461px] max-lg:text-center max-lg:mx-auto">
                    {TAB_DATA_LIST[activeIndex].descriptionSecond}
                  </Paragraph>
                )}
            </div>
            <div
              className="w-full lg:w-[55%] mt-8 md:mt-10 lg:mt-0 max-w-[614px] border-tab-content relative overflow-hidden rounded-xl mx-auto"
              style={{ aspectRatio: "16/11.15" }}>
              <Image
                width={614}
                height={396}
                alt="code img"
                sizes="100vw"
                className="max-lg:mx-auto flex shadow-tab max-w-[617px]  justify-center items-center absolute top-0 left-0 object-cover h-full w-full"
                src={TAB_DATA_LIST[activeIndex].imgLarge}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TransformingSecure;

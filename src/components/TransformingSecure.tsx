"use client";
import React, { useState } from "react";
import Heading from "./common/Heading";
import Paragraph from "./common/Paragraph";
import Image from "next/image";
import Icons from "./common/Icons";
import { TAB_DATA_LIST } from "@/utils/helper";


const TransformingSecure = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const percentages = [13, 38, 63, 88]; 
  const width = percentages[activeIndex] || 0; 
  
  return (
    <div className="text-white">
      <Heading className="max-w-[830px] px-5 text-center mx-auto mb-8 md:mb-12 lg:mb-[60px]">
        Transforming Secure, Modern <span>Development</span> with AdaptsAI
      </Heading>
      <div className="flex flex-col max-sm:w-[500px] scroll-none items-center justify-between">
        <div className="flex w-full justify-between max-md:ps-5 px-5 xl:px-0 items-center max-w-[1140px] mx-auto">
          {TAB_DATA_LIST.map((tab, index) => (
            <div
              key={index}
              className={`flex items-center max-w-[1140px] relative ${
                index !== TAB_DATA_LIST.length - 1 ? "mr-4" : ""
              }`}
            >

              <div
                key={index}
                className={`p-4 rounded-md border border-off-blue size-[58px] flex justify-between items-center relative cursor-pointer transition-all ${
                  activeIndex === index
                    ? "after:absolute before:absolute before:bg-button-linear-revert before:rounded-md"
                    : "border-off-blue"
                }`}
                onClick={() => setActiveIndex(index)}
              >
                <Icons
                  icon={tab.icon}
                  fill={
                    activeIndex === index
                      ? "white"
                      : "url(#paint0_linear_520_424)"
                  }
                />
              </div>
              <div
                className={`size-3 start-[40%] rounded-full absolute bottom-[-40%] flex items-center justify-center transition-all ${
                  activeIndex === index
                    ? " before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-button-linear-revert before:rounded-full before:z-20 before:transition-all before:duration-300 before:ease-linear "
                    : "border-gray-300 border text-gray-600 bg-off-black z-20"
                }`}
                onClick={() => setActiveIndex(index)}
              ></div>
            </div>
          ))}
        </div>

        <div className="w-full h-[2px] bg-gray-400 rounded-full mt-4 relative">
          <div
            className="h-[2px] bg-blue-500 rounded-full transition-all duration-300"
            style={{
              width: `${width}%`,
            }}
          />
        </div>
      </div>

      <div className="container !max-w-[1140px] mt-[60px]">
        <div className="flex flex-row items-center justify-between flex-wrap">
          <div className="w-full lg:w-[45%] xl:w-1/2">
            <Image
              width={297}
              height={182}
              alt="number img"
              className="max-lg:mx-auto max-w-[145px] md:max-w-[217px] lg:max-w-[297px] w-full max-md:max-h-[110px] max-lg:max-h-[160px] flex justify-center items-center"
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
          <div className="w-full lg:w-1/2 mt-8 md:mt-10 lg:mt-0">
            <Image
              width={614}
              height={396}
              alt="code img"
              className="max-lg:mx-auto flex max-sm:max-w-[327px] w-full max-w-[617px] max-sm:h-[227px] max-lg:h-[330px] justify-center items-center"
              src={TAB_DATA_LIST[activeIndex].imgLarge}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransformingSecure;

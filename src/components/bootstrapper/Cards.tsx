import Image from "next/image";
import React from "react";
import Heading from "../common/Heading";
import Paragraph from "../common/Paragraph";
import { BOOTSTRAPPER_CARD_DATA } from "@/utils/helper";
interface data {
  title: string;
  gradientTitle?: string;
  about: string;
  image: string;
  secondText?: string;
}


const Cards = () => {
  return (
    <div className="z-30 relative xl:pt-[140px] pt-10 !overflow-hidden">
      <div className="container !max-w-[1138px]">
        <div className="flex flex-col xl:gap-[140px] lg:gap-[140px] md:gap-20 sm:gap-16 gap-12">
          {BOOTSTRAPPER_CARD_DATA.map((obj:data, index) => (
            <div
              key={index}
              className={`flex flex-row items-center justify-between flex-wrap lg:gap-0 md:gap-12 sm:gap-10 gap-8 ${
                index % 2 ? "lg:!flex-row-reverse" : ""
              }`}
            >
              <div
                className={`w-full lg:w-[45%] xl:w-1/2 ${
                  index % 2 ? "flex justify-end" : ""
                }`}
              >
                <div
                  className={` lg:m-0 mx-auto ${
                    index % 2
                      ? "lg:max-w-[461px] max-w-[580px]"
                      : "lg:max-w-[515px] max-w-[580px]"
                  }`}
                >
                  <Heading className="max-w-[330px] md:max-w-[515px] mb-2.5 !font-bold md:mb-4 !text-xl max-lg:mx-auto lg:text-start md:!text-custom-2xl text-white !leading-140">
              {index === 1  && obj.secondText}
                          <span> {obj.gradientTitle}</span>  {obj.title}  
                  </Heading>
                  <Paragraph className="opacity-80 max-w-[580px] max-md:!text-sm max-sm:mx-1 !leading-150 lg:max-w-[461px] max-lg:text-center max-lg:mx-auto">
                    {obj.about}
                  </Paragraph>
                </div>
              </div>
              <div
                className={`w-full lg:w-1/2 ${
                  index % 2 ? "flex justify-start" : "flex justify-end"
                }`}
              >
                <Image
                  width={558}
                  height={340}
                  alt="cards"
                  sizes="100vw"
                  className="max-lg:mx-auto flex shadow-tab max-sm:max-w-[327px] w-full sm:h-[265px] sm:max-w-[460px] lg:max-w-[558px] lg:h-[340px] max-sm:h-[227px] justify-center items-center"
                  src={obj.image}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-[69px] blur-[110px] h-[199px] bg-button-linear-revert absolute top-[0%] z-10 left-0 pointer-events-none"></div>
      <div className="w-[69px] blur-[110px] h-[199px] bg-button-linear-revert absolute top-[35%] z-10 right-0 pointer-events-none"></div>
       <Image src="/assets/images/bootstrapper/webp/bootstrapper-img.webp" className="max-w-[1140px] lg:h-[424px] h-[360px] w-full lg:mt-[142px] md:mt-24 mt-16 rounded-xl xl:px-0 px-4 mx-auto" alt="bootatrapper" width={1140} height={424}/>
    </div>
  );
};

export default Cards;

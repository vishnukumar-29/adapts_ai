import React from "react";
import { PRICING_DATA } from "@/utils/helper";
import Image from "next/image";

type PricingItem = {
  icon: string;
  title: string;
}
const AdaptsPricing: React.FC = () => {
  return (
    <div className="relative pt-24 md:pt-[140px]">
      <div className="absolute w-[199px] h-[199px] rounded-full bg-off-blue-100 bg-opacity-50 lg:bg-opacity-70 blur-[100px] -left-[8%] bottom-0 pointer-events-none"></div>
      <div className="absolute w-[199px] h-[199px] rounded-full bg-off-blue-100 bg-opacity-50 lg:bg-opacity-70 blur-[120px] -left-[8%] -bottom-[120px] pointer-events-none"></div>
      <div className="container max-w-[1140px] xl:px-0 mx-auto">
        <div className="grid gap-x-10 gap-y-[15px] sm:grid-cols-2 justify-center">
          {PRICING_DATA.map((obj: PricingItem, index: number) => (
            <div className="w-full">
              <div
                key={index}
                className="p-[9px] md:h-[75px] hover:shadow-sm flex items-center rounded-xl border-[2px] border-skyblue group border-solid max-w-[550px] w-full bg-off-blue-300"
              >
                <div className="flex gap-3 md:gap-5 items-center">
                  <div className="w-12 max-md:min-w-12 md:w-[58px] h-12 md:h-[58px] rounded-md bg-off-white border border-off-blue-400 group-hover:border-skyblue transition-all ease-linear duration-300 backdrop-blur-[100px] flex justify-center items-center ">
                    <Image
                      src={obj.icon}
                      alt="icons"
                      width={32}
                      height={32}
                      className="md:size-8 size-6"
                    />
                  </div>
                  <p className="text-alabaster text-sm font-Poppins font-normal leading-normal sm:text-base">
                    {obj.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdaptsPricing;

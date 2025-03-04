import React from "react";
import CustomCards from "../common/CustomCards";
import { BOOTSTRAPPER_CARD_DATA } from "@/utils/helper";
import Image from "next/image";

const Cards = () => {
  return (
    <div>
      <div className="relative z-30 xl:pt-[140px] pt-6">
        <CustomCards data={BOOTSTRAPPER_CARD_DATA} />
        <div className="!w-[199px] blur-[160px] opacity-65 h-[199px] bg-button-linear-revert absolute -top-20 z-10 !left-[-100px] pointer-events-none"></div>
        <div className="w-[199px] blur-[145px] opacity-65 h-[199px] bg-button-linear-revert absolute bottom-24 z-10 -left-[100px] pointer-events-none"></div>
      </div>
      <Image src="/assets/images/bootstrapper/webp/bootstrapper-img.webp" className="max-w-[1140px] lg:h-[424px] h-[360px] w-full lg:mt-[142px] md:mt-24 mt-16 rounded-xl xl:px-0 px-4 mx-auto" alt="bootatrapper" width={1140} height={424}/>
    </div>
  );
};

export default Cards;

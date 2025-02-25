import React from "react";
import CustomCards from "../common/CustomCards";
import { BOOTSTRAPPER_CARD_DATA } from "@/utils/helper";

const Cards = () => {
  return (
    <div className="relative z-30 xl:pt-[140px] md:pt-[120px] pt-[100px]">
      <CustomCards data={BOOTSTRAPPER_CARD_DATA} />
      <div className="!w-[199px] blur-[160px] opacity-65 h-[199px] bg-button-linear-revert absolute -top-20 z-10 !left-[-100px] pointer-events-none"></div>
      <div className="w-[199px] blur-[145px] opacity-65 h-[199px] bg-button-linear-revert absolute bottom-24 z-10 -left-[100px] pointer-events-none"></div>
    </div>
  );
};

export default Cards;

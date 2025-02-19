import React from "react";
import CustomCards from "../common/CustomCards";
import { ENTERPRISE_CARD_DATA } from "@/utils/helper";

const Card = () => {
    return (
        <div className="xl:pt-[140px] md:pt-[70px] pt-[30px] relative z-30">
            <CustomCards data={ENTERPRISE_CARD_DATA} />
            <div className="!w-[199px] blur-[160px] h-[199px] bg-button-linear-revert absolute top-[21%] z-10 !left-[-100px] pointer-events-none"></div>
            <div className="!w-[199px] blur-[160px] h-[199px] bg-button-linear-revert absolute bottom-1/4 z-10 !left-[-100px] pointer-events-none"></div>
            <div className="w-[69px] blur-[100px] h-[199px] bg-button-linear-revert absolute bottom-[-90px] z-10 right-0 pointer-events-none"></div>
        </div>
    );
};

export default Card;

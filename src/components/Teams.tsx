import React from "react";
import Heading from "./common/Heading";
import { TEAMS_DATA_LISTS } from "@/utils/helper";
import Image from "next/image";

const Teams = () => {
  return (
    <div className="overflow-hidden text-white max-w-[1920px] mx-auto pb-8 md:pb-10 xl:pb-[120px] px-5">
      <Heading className="max-sm:max-w-[290px] mx-auto">
        Trusted by leaders that <span>Prioritize</span> efficiency
      </Heading>
      <div className="relative w-full overflow-hidden">
        <div className="slide_container flex whitespace-nowrap mt-4 sm:mt-6 md:mt-8 xl:mt-10">
          {[...TEAMS_DATA_LISTS, ...TEAMS_DATA_LISTS].map((image, i) => (
            <div
              key={i}
              className="mx-3.5 md:mx-[27px] flex items-center shrink-0"
            >
              <Image
                loading="lazy"
                width={200}
                height={100}
                src={image}
                alt="companies-logo"
                className="cursor-pointer object-contain max-w-[102px] sm:max-w-[170px] md:max-w-[200px]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Teams;

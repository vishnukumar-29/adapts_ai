"use client"; // <-- Add this line

import React from "react";
import Heading from "./common/Heading";
import { TEAMS_DATA_LISTS } from "@/utils/helper";
import Image from "next/image";

const Teams = () => {
  return (
    <div className="overflow-hidden text-white w-full mx-auto pb-8 md:pb-10 xl:pb-[120px]">
      <Heading className="max-sm:max-w-[290px] mx-auto">
        Trusted by leaders that <span>Prioritize</span> efficiency
      </Heading>
      <div className="relative w-full overflow-hidden max-w-[2500px] mx-auto">
        <div className="flex whitespace-nowrap mt-4 sm:mt-6 md:mt-8 xl:mt-10">
          <div className="slide-track flex items-center">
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
      <style jsx>{`
        .slide-track {
          display: flex;
          animation: scroll 15s linear infinite;
          width: max-content;
        }

        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};

export default Teams;

import React from "react";
import Heading from "./common/Heading";
import Paragraph from "./common/Paragraph";
import Cta from "./common/Cta";
import Image from "next/image";

const FastTrack = () => {
  return (
    <div className="mt-24 sm:mt-36 px-6 relative">
      <Image
        className="absolute left-0 bottom-0"
        src={"/assets/images/png/fast-track-left-ellipse.png"}
        alt="footer-right-ellipse"
        height={42}
        width={228}
      />
      <div className="container max-w-[1140px] bg-[length:100%_100%] bg-track bg-no-repeat flex items-center py-[30px] sm:py-[72px] justify-center">
        <div className="text-center">
          <Heading className=" font-semibold text-white">
            Fast-track Your <br />
            Modernization Plans
          </Heading>
          <Paragraph className="text-lavender-pinocchio max-w-[525px] mt-5 text-sm sm:text-base">
            Bootstrap new apps, modernize existing apps or maintain existing
            apps at blazing fast turnaround times.
          </Paragraph>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
            <input
              type="email"
              placeholder="you@example.com"
              className="px-4 py-[13px] w-full sm:w-2/3 bg-baltic-sea placeholder-white border-white border text-white rounded-md focus:outline-none"
            />
            <Cta className="w-full sm:w-[194px]">Book A Demo!</Cta>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FastTrack;

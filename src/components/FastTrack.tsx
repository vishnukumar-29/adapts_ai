"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Heading from "./common/Heading";
import Paragraph from "./common/Paragraph";
import Cta from "./common/Cta";
import Image from "next/image";
import leftToRight from "../../public/assets/json/Left to Right.json";
import Icons from "./common/Icons";
import Link from "next/link";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

const FastTrack = () => {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<boolean>(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && emailRegex.test(email)) {
      setEmail("");
      setError(false);
      return;
    }
    setError(true);
  };

  return (
    <div className="mt-[100px] lg:mt-[140px] px-6 relative">
      <Image
        className="absolute left-0 hidden bottom-0"
        src="/assets/images/png/fast-track-left-ellipse.png"
        alt="footer-right-ellipse"
        height={42}
        width={228}
      />
      <Image
        width={199}
        height={199}
        alt="number img"
        className="absolute end-0 top-[-57%] pointer-events-none md:hidden"
        src="/assets/images/webp/tab-vactor.webp"
      />
      <div className="bg-ellipse absolute start-[-25%] bottom-[-70%] md:bottom-[-4%] md:start-[-8%] z-30 rounded-full blur-[100px] max-md:blur-[150px] size-[200px]" />

      <div className="container max-w-[1140px] bg-[length:100%_100%] rounded-xl bg-track bg-no-repeat max-sm:!px-4 flex items-center py-[30px] sm:py-[74px] justify-center relative">
        <div className="absolute left-0 top-[4%] md:top-[34px]">
          <Lottie
            animationData={leftToRight}
            className="w-11 h-8 md:w-24 md:h-16 lg:w-[160px] lg:h-[115px]"
            loop
          />
        </div>

        <div className="absolute right-0 bottom-[160px] md:bottom-[44px]">
          <Lottie
            animationData={leftToRight}
            className="w-11 h-8 md:w-24 md:h-16 lg:w-[160px] lg:h-[115px]"
            loop
          />
        </div>

        <div className="text-center">
          <Heading className="text-white">
            Help Your Developers <br />
            Ramp-Up Faster
          </Heading>

          <Paragraph className="text-alabaster max-w-[525px] mt-5 text-sm sm:text-base">
            Reverse engineer existing code to wiki, leading to faster ramp-up
            and lower impact of key-people attrition.
          </Paragraph>

          <Link href="/contact">
            <Cta className="w-full mt-10 xl:min-w-[180px] text-nowrap max-sm:!text-sm sm:w-[194px]">
              Book A Demo!
            </Cta>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FastTrack;

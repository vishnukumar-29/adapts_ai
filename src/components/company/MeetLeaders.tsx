import React from "react";
import Heading from "../common/Heading";
import Icons from "../common/Icons";
import Image from "next/image";
import Cta from "../common/Cta";
import Link from "next/link";

const MeetLeaders = () => {
  return (
    <div className="relative pt-24 lg:pt-[140px]">
      <Image
        width={199}
        height={199}
        alt="number img"
        className="absolute end-0 top-[-1%] max-md:hidden pointer-events-none "
        src={"/assets/images/webp/meet-vactor.png"}
      />
      <Image
        width={199}
        height={199}
        alt="number img"
        className="absolute start-0 top-[32%] max-md:hidden rotate-180 pointer-events-none "
        src={"/assets/images/webp/meet-vactor.png"}
      />
      <Image
        width={199}
        height={199}
        alt="number img"
        className="absolute end-0 bottom-[-18%] md:bottom-[-30%] pointer-events-none "
        src={"/assets/images/webp/meet-vactor.png"}
      />
      <div className="container">
        <Heading className="text-white !font-bold mb-7 md:mb-10">
          Meet the <span> leaders</span>{" "}
        </Heading>
        <div className="flex  max-sm:flex-col sm:gap-x-8 max-sm:gap-y-7 md:gap-x-11 mb-16 md:mb-20 lg:mb-[140px] items-center justify-center">
          <div className="border-2 hover:shadow-lg hover:shadow-off-blue-200 duration-300 flex flex-col items-center w-[411px] max-w-full justify-center border-off-blue-200 p-7 rounded-xl bg-opacity-10 bg-off-blue-100">
            <Image
              className="rouned-full size-[130px] md:size-[151px]"
              src={"/assets/images/webp/leader-founder.png"}
              alt="founder"
              height={151}
              width={151}
            />
            <p className="text-center text-alabaster mt-6 text-base md:text-lg font-bold !leading-150">
              Vivek Sheel
            </p>
            <p className="text-center text-alabaster text-base md:text-lg font-normal mb-3.5 !leading-150">
              Founder | CEO
            </p>
            <Link className="hover:scale-105 duration-300" href="https://www.linkedin.com/" target="_blank">
              <Icons
                className="mx-auto flex items-center justify-center"
                icon="linkdinMeet"
              />
            </Link>
          </div>
          <div className="border-2 hover:shadow-lg hover:shadow-off-blue-200 duration-300 flex flex-col items-center w-[411px] max-w-full justify-center border-off-blue-200 p-7 rounded-xl bg-opacity-10 bg-off-blue-100">
            <Image
              className="rouned-full size-[130px] md:size-[151px]"
              src={"/assets/images/webp/leader-co-founder.png"}
              alt="founder"
              height={151}
              width={151}
            />
            <p className="text-center text-alabaster mt-6 text-base md:text-lg font-bold !leading-150">
              Sharad Agrawal
            </p>
            <p className="text-center text-alabaster text-base md:text-lg font-normal mb-3.5 !leading-150">
              Co-Founder | CPO
            </p>
            <Link className="hover:scale-105 duration-300" href="https://www.linkedin.com/" target="_blank">
              <Icons
                className="mx-auto flex items-center justify-center"
                icon="linkdinMeet"
              />
            </Link>
          </div>
        </div>
        <Heading className="mb-7 md:mb-10 text-alabaster">
          Let’s build AdaptsAI <br /> <span>together!</span>{" "}
        </Heading>
        <Cta className="mx-auto flex justify-center items-center">
          Open Positions{" "}
        </Cta>
      </div>
    </div>
  );
};

export default MeetLeaders;

import React from "react";
import Heading from "../common/Heading";
import Icons from "../common/Icons";
import Image from "next/image";
import Cta from "../common/Cta";
import Link from "next/link";
import { MEET_LEADERS_DATA_LIST } from "@/utils/helper";

const MeetLeaders = () => {
  return (
    <div className="relative">
      {[
        "top-[-10%]",
        "top-[32%] rotate-180",
        "bottom-[-18%] md:bottom-[-30%]",
      ].map((pos, index) => (
        <Image
          key={index}
          width={300}
          height={300}
          alt="vector decoration"
          className={`absolute ${pos} max-md:hidden opacity-75  pointer-events-none ${
            index === 2 ? "end-0" : index === 1 ? "start-0" : "end-0"
          }`}
          src="/assets/images/webp/meet-vactor.webp"
        />
      ))}
      <div className="container">
        <Heading className="text-white !font-bold mb-7 md:mb-10">
          Meet the <span> leaders</span>
        </Heading>
        <div className="flex max-sm:flex-col sm:gap-x-8 max-sm:gap-y-7 md:gap-x-11 mb-16 md:mb-20 lg:mb-[140px] items-center justify-center">
          {MEET_LEADERS_DATA_LIST.map((leader, index) => (
            <div
              key={index}
              className="border-2 hover:shadow-lg hover:shadow-off-blue-200 duration-300 flex flex-col items-center w-[411px] max-w-full justify-center border-off-blue-200 p-7 rounded-xl bg-opacity-10 bg-off-blue-100"
            >
              <Image
                className="rouned-full size-[130px] md:size-[151px]"
                src={leader.image}
                alt={leader.name}
                height={151}
                width={151}
              />
              <p className="text-center text-alabaster mt-6 text-base md:text-lg font-bold font-montserrat !leading-150">
                {leader.name}
              </p>
              <p className="text-center text-alabaster text-base md:text-lg font-montserrat font-regular mb-3.5 !leading-150">
                {leader.position}
              </p>
              <Link
                className="hover:scale-105 duration-300"
                href={leader.linkedin}
                target="_blank"
              >
                <Icons
                  className="mx-auto flex items-center justify-center"
                  icon="linkdinMeet"
                />
              </Link>
            </div>
          ))}
        </div>
        <Heading className="mb-7 md:mb-10 text-alabaster">
          Let’s build AdaptsAI <br /> <span>together!</span>
        </Heading>
        <a
          href="https://www.linkedin.com/company/adaptsai/jobs/"
          target="blank"
        >
          <Cta className="mx-auto flex justify-center items-center">
            Open Positions{" "}
          </Cta>
        </a>
      </div>
    </div>
  );
};

export default MeetLeaders;

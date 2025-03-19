import React from "react";
import Heading from "../common/Heading";
import Cta from "../common/Cta";

const OpenPositions = () => {
  return (
    <div className="pt-24 lg:pt-[140px] lg:pb-10 px-5 relative">
      <div className="absolute bg-ellipse rounded-full size-[140px] md:size-[199px] opacity-70 blur-[110px] left-0 bottom-0 pointer-events-none"></div>
      <Heading className="mb-7 md:mb-10 text-alabaster">
        Let’s build AdaptsAI <br /> <span>together!</span>{" "}
      </Heading>
      <a href="https://www.linkedin.com/company/adaptsai/jobs/" target="blank">
        <Cta className="mx-auto flex justify-center items-center">
          Open Positions{" "}
        </Cta>
      </a>
    </div>
  );
};

export default OpenPositions;

import React from "react";
import Heading from "../common/Heading";
import Cta from "../common/Cta";

const OpenPositions = () => {
  return (
    <div className="pt-24 lg:pt-[140px]">
      <Heading className="mb-7 md:mb-10 text-alabaster">
        Let’s build AdaptsAI <br /> <span>together!</span>{" "}
      </Heading>
      <Cta className="mx-auto flex justify-center items-center">
        Open Positions{" "}
      </Cta>
    </div>
  );
};

export default OpenPositions;

"use client";

import { useState } from "react";
import Heading from "./common/Heading";
import React from "react";
import Image from "next/image";
import { FaqData } from "../utils/helper";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import Add from "@mui/icons-material/Add";
import Remove from "@mui/icons-material/Remove";

interface FaqProps {
  className?: string;
}
const Faq: React.FC<FaqProps> = ({className}) => {
  const [expanded, setExpanded] = useState<number | null>(0);

  const handleChange =
    (index: number) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? index : null);
    };

  return (
    <section className={`${className} py-[100px] md:py-[100px] lg:py-36 text-white relative `}>
      <Image
        width={199}
        height={199}
        alt="number img"
        className="absolute end-0 bottom-[-35%] md:hidden pointer-events-none "
        src={"/assets/images/webp/tab-vactor.png"}
      />
      <div className="xl:max-w-[1140px] mx-auto px-3 xl:px-0">
        <Heading>
          Frequently Asked <span>Questions</span>
        </Heading>
        <div className="flex flex-col lg:flex-row justify-center flex-wrap mt-8 md:mt-10">
          <div className="max-w-[843px] w-full mx-auto">
            {FaqData.map((data, index) => (
              <Accordion
                key={index}
                expanded={expanded === index}
                onChange={handleChange(index)}
                className="mt-4 sm:mt-0 !bg-night-black !rounded-[12px] min-h-[56px]"
              >
                <AccordionSummary
                  expandIcon={
                    expanded === index ? (
                      <span className="fill-white bg-gradient-to-r from-[#DF2BFF] to-[#00B7FF] bg-clip-text">
                        <Remove />
                      </span>
                    ) : (
                      <span className="bg-gradient-to-r from-[#DF2BFF] to-[#00B7FF] bg-clip-text">
                        <Add />
                      </span>
                    )
                  }
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                  className="my-1 items-baseline">
                  <Typography className="montserrat !font-medium text-sm sm:text-base md:text-lg mb-0 text-alabaster text-start max-w-[93%]">
                    {data.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography className="!font-Poppins text-xs sm:text-sm max-sm:pe-1 !md:text-base leading-160 max-w-[770px] text-nobel-grey">
                    {data.faqanswer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;

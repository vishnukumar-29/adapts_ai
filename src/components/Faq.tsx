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
import FaqIcon from "./common/Icons";
import { Add, Remove } from "@mui/icons-material";

const Faq = () => {
  // State to track expanded accordion
  const [expanded, setExpanded] = useState<number | null>(null);

  const handleChange =
    (index: number) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? index : null);
    };

  return (
    <section className="py-24 md:py-36 text-white">
      <div className="xl:max-w-[1140px] mx-auto px-3 xl:px-0">
        <Heading>
          Frequently Asked <span>Questions</span>
        </Heading>
        <div className="flex flex-col lg:flex-row justify-center flex-wrap mt-8 md:mt-10">
          <div className="max-w-[843px] mx-auto">
            {FaqData.map((data, index) => (
              <Accordion
                key={index}
                expanded={expanded === index}
                onChange={handleChange(index)}
                className="mt-4 sm:mt-6 bg-night-black !rounded-[12px] min-h-[56px]"
              >
                <AccordionSummary
                  expandIcon={
                    expanded === index ? (
                      <span className="text-transparent bg-gradient-to-r from-[#DF2BFF] to-[#00B7FF] bg-clip-text">
                        <Remove />
                      </span>
                    ) : (
                      <span className="text-transparent bg-gradient-to-r from-[#DF2BFF] to-[#00B7FF] bg-clip-text">
                        <Add />
                      </span>
                    )
                  }
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                  className="my-1 items-baseline"
                >
                  <Typography className="montserrat font-medium text-sm sm:text-base md:text-lg mb-0 text-alabaster text-start max-w-[93%]">
                    {data.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography className="font-Poppins text-xs sm:text-sm md:text-base leading-160 max-w-[770px] text-nobel-grey">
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

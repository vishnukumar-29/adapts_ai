"use client";
import { FaqData } from "@/utils/helper";
import Image from "next/image";
import { useState } from "react";
import Heading from "./common/Heading";
import Icons from "./common/Icons"; // Correct import

interface HeadingProps {
  className?: String;
}

const Faq: React.FC<HeadingProps> = ({ className = "" }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null); // All FAQs closed by default

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-[100px] md:py-[100px] lg:py-[140px] text-white relative ">
      <Image
        width={199}
        height={199}
        alt="number img"
        className="absolute end-0 bottom-[-35%] md:hidden pointer-events-none"
        src={"/assets/images/webp/tab-vactor.webp"}
      />
      <div className={`xl:max-w-[1140px] mx-auto px-3 xl:px-0 ${className}`}>
        <Heading>
          Frequently Asked <span>Questions</span>
        </Heading>
        <div className="flex flex-col lg:flex-row justify-center flex-wrap mt-8 md:mt-10">
          <div className="max-w-[843px] w-full mx-auto">
            {FaqData.map((item, index) => (
              <div
                key={index}
                className="rounded-lg mb-4 md:mb-6 last:mb-0 overflow-hidden"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className={`w-full flex justify-between items-center p-2.5 md:px-4 md:py-3.5 text-left bg-[#0b0b0b] transition-all duration-300 ease-linear ${
                    openIndex === index
                      ? "rounded-tl-lg rounded-tr-lg"
                      : "rounded-lg"
                  }`}
                >
                  <span className="font-medium font-montserrat text-sm max-sm:pe-6 !leading-150 sm:text-base md:text-lg mb-0 text-alabaster text-start max-w-[93%]">
                    {item.question}
                  </span>
                  <Icons icon={openIndex === index ? "minus" : "plus"} />
                </button>
                <div
                  className={`duration-300 grid overflow-hidden ${
                    openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="bg-off-black-300 overflow-hidden">
                    <div className="!font-Poppins text-xs sm:text-sm max-sm:pe-9 px-2.5 !leading-160 md:px-4 pb-2.5 md:pb-4 md:text-base max-w-[650px] lg:max-w-[797px] text-nobel-grey">
                      {item.faqanswer}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;

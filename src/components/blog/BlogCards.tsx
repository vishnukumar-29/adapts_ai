"use client";
import React, { useState } from "react";
import Image from "next/image";
import Paragraph from "../common/Paragraph";
import { BLOGS_CARDS_DATA_LIST } from "@/utils/helper";

interface BlogCardData {
  images: string;
  title: string;
  authorName: string;
  authorImg: string;
  date: string;
}
const BlogCards: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(6);
  const isAllVisible = visibleCount >= BLOGS_CARDS_DATA_LIST.length;
  return (
    <div className="relative">
      <div className="absolute bg-ellipse rounded-full size-[140px] md:size-[199px] opacity-50 lg:opacity-70 blur-[110px] right-0 bottom-40 pointer-events-none"></div>
      <div className="container max-w-[1140px] mx-auto relative z-10">
        <div className="grid lg:gap-10 gap-4 lg:grid-cols-3 sm:grid-cols-2 ">
          {BLOGS_CARDS_DATA_LIST.slice(0, visibleCount).map(
            (data: BlogCardData, index: number) => (
              <div
                key={index}
                className="rounded-xl group hover:shadow-lg hover:shadow-off-blue-200 relative duration-300 lg:max-w-[353px] max-w-[450px] flex flex-col items-center w-full min-h-[417px] h-full py-[22px] max-lg:mx-auto pl-5 pr-[18px] bg-off-blue-300 border-gradient-color-blog-card"
              >
                <Image
                  src={data.images}
                  alt={data.title}
                  width={315}
                  height={211}
                  className="lg:max-w-[315px] group-hover:scale-[1.02] duration-300 max-w-[400px] h-[211px] object-cover rounded-[6px] w-full"
                />
                <p className="lg:text-xl text-base my-4 lg:text-start text-center font-Poppins font-semibold text-white !leading-normal">
                  {data.title}
                </p>
                <div className="flex lg:mr-auto items-center gap-3">
                  {/* <Image
                    className="w-[47px] h-[47px] rounded-full"
                    width={47}
                    height={47}
                    alt={data.authorName}
                    src={data.authorImg}
                  /> */}
                  <div>
                    <Paragraph className="font-semibold !text-sm">
                      {data.authorName}
                    </Paragraph>
                    <Paragraph className="mt-0.5 !text-sm">
                      {data.date}{" "}
                    </Paragraph>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
        <div className="flex justify-center">
          <button
            onClick={() =>
              setVisibleCount(isAllVisible ? 6 : BLOGS_CARDS_DATA_LIST.length)
            }
            className="font-medium mt-8 text-base leading-121 font-montserrat py-[15.53px] px-8 rounded-md after:absolute after:top-0 after:left-[0px] after:w-[calc(100%_+_5px)] after:h-full after:bg-button-linear before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-button-linear-revert after:-translate-x-full hover:after:translate-x-0 hover:before:translate-x-full after:transition-all after:duration-300 after:ease-linear before:transition-all before:duration-300 before:ease-linear after:!-z-10  before:!-z-10 border border-solid border-transparent transition-all duration-300 ease-linear relative text-alabaster overflow-hidden group-button"
          >
            {isAllVisible ? "View Less" : "View More"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogCards;

import { BLOG_TABLE_OF_CONTENTS } from "@/utils/helper";
import React from "react";

const BlogDetails = () => {
  return (
    <div className="container max-w-[1164px] mx-auto pt-20">
      <div className="flex flex-row flex-wrap justify-between">
        <div className="max-w-[648px] w-full">
          <p className="text-white text-custom-2xl font-semibold leading-none font-montserrat">
            Introduction
          </p>
        </div>

        <div className="max-w-[464px] w-full">
          <div className="w-full flex flex-col gap-[30px] mb-[50px]">
            <div className="flex justify-between">
              <div className="max-w-[210px] w-full flex flex-col gap-[10px]">
                <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
                  Publication Date
                </p>
                <p className="text-white text-sm sm:text-base md:text-lg font-medium leading-normal -tracking-[0.48px]">
                  2025-03-14
                </p>
              </div>
              <div className="max-w-[210px] w-full flex flex-col gap-[10px]">
                <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
                  Category
                </p>
                <p className="text-white uppercase text-sm sm:text-base md:text-lg font-medium leading-normal -tracking-[0.48px]">
                  FEATURED
                </p>
              </div>
            </div>
            <div className="flex justify-between">
              <div className="max-w-[210px] w-full flex flex-col gap-[10px]">
                <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
                  Reading Time
                </p>
                <p className="text-white text-sm sm:text-base md:text-lg font-medium leading-normal -tracking-[0.48px]">
                  10 Min
                </p>
              </div>
              <div className="max-w-[210px] w-full flex flex-col gap-[10px]">
                <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
                  Author Name
                </p>
                <p className="text-white text-sm sm:text-base md:text-lg font-medium leading-normal -tracking-[0.48px]">
                  Sharad Agrawal
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
              Table of Contents
            </p>
            <div className="bg-off-white-100 border border-solid border-off-white-200 backdrop-blur-sm p-6 rounded-xl flex flex-col gap-5">
              {BLOG_TABLE_OF_CONTENTS.map((obj, index) => (
                <ul className="pl-5">
                  <li
                    className="text-white text-sm sm:text-base md:text-lg font-normal leading-normal tracking-[.48px] !list-disc hover:text-off-blue-text transition-colors ease-linear duration-300"
                    key={index}
                  >
                    {obj}
                  </li>
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;

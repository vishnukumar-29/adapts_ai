"use client";
import { BLOG_TABLE_OF_CONTENTS } from "@/utils/helper";
import { useParams } from "next/navigation";
import React from "react";
interface BlogCardData {
  slug: string;
  authorName: string;
  created: string;
  postBody: string;
}
interface BlogCardsProps {
  content: BlogCardData[];
}
const BlogDetails: React.FC<BlogCardsProps> = ({ content }) => {
  let { slug } = useParams();
  const updatedDetails = content?.find((item: BlogCardData) => {
    const slugParam = Array.isArray(slug) ? slug[0] : slug;
    const normalizedSlug = slugParam?.replace(/^\/?blog\//, "") || "";
    const normalizedItemSlug = item.slug.replace(/^\/?blog\//, "");
    return normalizedItemSlug === normalizedSlug;
  });

  const extractHeadings = (htmlString: string) => {
    if (!htmlString) return "";
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, "text/html");

    // Extract both <h2> and <h3> elements
    const headings = Array.from(doc.querySelectorAll("h2, h3"))
      .map((heading) => heading.outerHTML) // Convert to HTML string
      .join(""); // Join multiple elements

    return headings;
  };
  return (
    <div className="container max-w-[1164px] mx-auto pt-10 sm:pt-12 md:pt-16 lg:pt-20">
      <div className="flex lg:flex-row flex-col-reverse justify-between gap-4 max-lg:items-center">
        <div className="md:w-9/12 lg:max-w-[500px] xl:max-w-[648px] w-full">
          <p className="text-white text-2xl md:text-custom-2xl font-semibold leading-none font-montserrat">
            Introduction
          </p>
          {updatedDetails?.postBody && (
            <div
              className="text-white blog_details"
              dangerouslySetInnerHTML={{ __html: updatedDetails.postBody }}
            />
          )}
        </div>

        <div className="md:w-9/12 lg:max-w-[400px] xl:w-[464px] w-full h-full sticky top-5">
          <div className="w-full flex flex-col gap-5 sm:gap-6 md:gap-[30px] mb-7 sm:mb-9 md:mb-[50px]">
            <div className="flex justify-between">
              <div className="max-w-[210px] w-full flex flex-col gap-[6px] sm:gap-[10px]">
                <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
                  Publication Date
                </p>
                <p className="text-white text-sm sm:text-base md:text-lg font-medium leading-normal -tracking-[0.48px]">
                  {
                    new Date(updatedDetails?.created as string)
                      .toISOString()
                      .split("T")[0]
                  }
                </p>
              </div>
              <div className="max-w-[210px] w-full flex flex-col gap-[6px] sm:gap-[10px]">
                <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
                  Category
                </p>
                <p className="text-white uppercase text-sm sm:text-base md:text-lg font-medium leading-normal -tracking-[0.48px]">
                  FEATURED
                </p>
              </div>
            </div>
            <div className="flex justify-between">
              <div className="max-w-[210px] w-full flex flex-col gap-[6px] sm:gap-[10px]">
                <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
                  Reading Time
                </p>
                <p className="text-white text-sm sm:text-base md:text-lg font-medium leading-normal -tracking-[0.48px]">
                  10 Min
                </p>
              </div>
              <div className="max-w-[210px] w-full flex flex-col gap-[6px] sm:gap-[10px]">
                <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
                  Author Name
                </p>
                <p className="text-white text-sm sm:text-base md:text-lg font-medium leading-normal -tracking-[0.48px]">
                  {updatedDetails?.authorName}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 md:gap-4">
            <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
              Table of Contents
            </p>
            <div className="bg-off-white-100 border border-solid border-off-white-200 backdrop-blur-sm p-4 sm:p-6 rounded-xl">
              {/* <ul className="pl-5">
                {BLOG_TABLE_OF_CONTENTS.map((obj, index) => (
                  <li
                    className={`text-white text-sm sm:text-base md:text-lg font-normal leading-normal tracking-[.48px] !list-disc hover:text-off-blue-text transition-colors ease-linear duration-300 cursor-pointer ${
                      index !== BLOG_TABLE_OF_CONTENTS.length - 1
                        ? "pb-3 sm:pb-4 md:pb-5"
                        : ""
                    }`}
                    key={index}
                  >
                    {obj}
                  </li>
                ))}
              </ul> */}
              {updatedDetails?.postBody && (
                <div
                  className="text-white blog_sidebar_heading text-lg space-y-5"
                  dangerouslySetInnerHTML={{
                    __html: extractHeadings(updatedDetails.postBody),
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;

"use client";
import { BLOG_TABLE_OF_CONTENTS } from "@/utils/helper";
import { useParams } from "next/navigation";
import React from "react";
interface BlogCardData {
  slug: string;
  authorName: string;
  authorImg: string;
  date: string;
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
  return (
    <div className="container max-w-[1164px] mx-auto pt-20">
      <div className="flex lg:flex-row flex-col-reverse justify-between gap-4">
        <div className="md:w-9/12 lg:max-w-[500px] xl:max-w-[648px] w-full">
          <p className="text-white text-custom-2xl font-semibold leading-none font-montserrat mb-6">
            Introduction
          </p>
          {updatedDetails?.postBody && (
            <div
              className="text-white blog_details"
              dangerouslySetInnerHTML={{ __html: updatedDetails.postBody }}
            />
          )}

          {/* {SOFTWARE_MODERNIZATION_BLOG.map((post, index) => (
            <div key={index} className="mb-10">
              <p className="font-normal text-white lg:max-w-[621px] leading-160 text-base sm:text-lg md:text-xl lg:text-2xl mb-6">
                {post.title}
              </p>
              <Image
                width={624}
                height={351}
                className="rounded-[10px] w-full max-w-[624px] h-[351px] object-cover"
                src={post.image}
                alt="blog-image"
              />
              <div className="content">
                {post.content.map((item, contentIndex) => (
                  <div
                    key={contentIndex}
                    dangerouslySetInnerHTML={{ __html: item }}
                  />
                ))}
              </div>
            </div>
          ))} */}
        </div>

        <div className="md:w-9/12 lg:max-w-[400px] xl:w-[464px] w-full h-full sticky top-5">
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
              <ul className="pl-5 flex gap-5 flex-col">
                {BLOG_TABLE_OF_CONTENTS.map((obj, index) => (
                  <li
                    className="text-white text-sm sm:text-base md:text-lg font-normal leading-normal tracking-[.48px] !list-disc hover:text-off-blue-text transition-colors ease-linear duration-300 cursor-pointer"
                    key={index}
                  >
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;

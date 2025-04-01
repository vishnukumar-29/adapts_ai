"use client";
import React, { useState } from "react";
import Image from "next/image";
import Paragraph from "../common/Paragraph";
import Link from "next/link";
import Badge from "../common/Badge";

// ✅ Define the correct type for a single blog card
interface BlogCardData {
  images: string;
  title: string;
  authorName: string;
  authorImg: string;
  date: string;
}
interface BlogTagsData {
  created: string;
  deletedAt: string;
  id: string;
  language: string;
  name: string;
  slug: string;
  updated: string;
}

// ✅ Define the missing BlogCardsProps interface
interface BlogCardsProps {
  content: BlogCardData[]; // `content` is an array of blog data
  tags: BlogTagsData[];
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const BlogCards: React.FC<BlogCardsProps> = ({ content, tags }) => {
  const [visibleCount, setVisibleCount] = useState(6);
  const isAllVisible = visibleCount >= content.length;

  return (
    <div className="relative">
      <div className="absolute bg-ellipse rounded-full size-[140px] md:size-[199px] opacity-50 lg:opacity-70 blur-[110px] right-0 bottom-40 pointer-events-none"></div>
      <div className="container max-w-[1140px] mx-auto relative z-10">
        <div className="grid lg:gap-10 gap-4 lg:grid-cols-3 sm:grid-cols-2">
          {content?.slice(0, visibleCount).map((data: any, index: number) => {
            const filteredTags = tags.filter((tag) =>
              data.tagIds.includes(Number(tag.id))
            );
            return (
              <Link
                href={data?.slug.replace(/^\/?blog\//, "/blog/")}
                key={index}
                className="rounded-xl group hover:shadow-lg hover:shadow-off-blue-200 relative duration-300 lg:max-w-[353px] max-w-[450px] flex flex-col w-full min-h-[417px] h-full py-[22px] max-lg:mx-auto pl-5 pr-[18px] bg-off-blue-300 border-gradient-color-blog-card"
              >
                {data?.featuredImage && (
                  <Image
                    src={data?.featuredImage}
                    alt={data?.featuredImageAltText}
                    width={315}
                    height={211}
                    className="lg:max-w-[315px] group-hover:scale-[1.02] duration-300 max-w-[400px] h-[211px] object-cover rounded-[6px] w-full"
                  />
                )}
                <div className="flex overflow-x-auto gap-x-1 pt-3 whitespace-nowrap">
                  {filteredTags.map((val, index) => (
                    <Badge
                      key={index}
                      className="max-w-fit tracking-[2px] mt-2 !mx-0 !text-white !text-xs"
                    >
                      {val.name}
                    </Badge>
                  ))}
                </div>

                <p className="lg:text-xl text-base my-4 text-start font-Poppins font-semibold text-white !leading-normal">
                  {data?.htmlTitle}
                </p>
                <div className="flex lg:mr-auto items-center gap-3">
                  <div>
                    <Paragraph className="font-semibold !text-sm">
                      {data?.authorName}
                    </Paragraph>
                    <Paragraph className="mt-0.5 !text-sm">
                      {formatDate(data.created)}
                    </Paragraph>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        {content.length > 6 && (
          <div className="flex justify-center">
            <button
              onClick={() => setVisibleCount(isAllVisible ? 6 : content.length)}
              className="font-medium mt-8 text-base leading-121 font-montserrat py-[15.53px] px-8 rounded-md after:absolute after:top-0 after:left-[0px] after:w-[calc(100%_+_5px)] after:h-full after:bg-button-linear before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-button-linear-revert after:-translate-x-full hover:after:translate-x-0 hover:before:translate-x-full after:transition-all after:duration-300 after:ease-linear before:transition-all before:duration-300 before:ease-linear after:!-z-10  before:!-z-10 border border-solid border-transparent transition-all duration-300 ease-linear relative text-alabaster overflow-hidden group-button"
            >
              {isAllVisible ? "View Less" : "View More"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogCards;

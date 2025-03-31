"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface BlogCardData {
  slug: string;
  authorName: string;
  created: string;
  postBody: string;
  featuredImage: string | any;
}

interface BlogCardsProps {
  content: BlogCardData;
}

const BlogDetails: React.FC<BlogCardsProps> = ({ content }) => {
  const [tocHTML, setTocHTML] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined" && content?.postBody) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(content.postBody, "text/html");

      let tocHTML = "<ul class='space-y-5 blog_sidebar_heading'>";

      Array.from(doc.querySelectorAll("h2, h3")).forEach((heading) => {
        const tag = heading.tagName.toLowerCase();
        const text = heading.textContent || "";
        const id = text.toLowerCase().replace(/\s+/g, "-");
        heading.setAttribute("id", id);

        if (tag === "h2") {
          tocHTML += `<li class='text-white font-semibold flex items-center gap-2'>
                        <span class="text-gray-400">→</span>
                        <a href="#${id}" class="toc-link h2-heading">${text}</a>
                      </li>`;
        } else if (tag === "h3") {
          tocHTML += `<li class='ml-4 text-white font-normal flex items-center gap-2'>
                        <span class="text-gray-500">•</span>
                        <a href="#${id}" class="toc-link h3-heading">${text}</a>
                      </li>`;
        }
      });

      tocHTML += "</ul>";
      setTocHTML(tocHTML);
    }
  }, [content?.postBody]);

  return (
    <div className="container max-w-[1164px] mx-auto pt-10 sm:pt-12 md:pt-16 lg:pt-20">
      <div className="flex lg:flex-row flex-col-reverse justify-between gap-4 max-lg:items-center">
        <div className="md:w-9/12 lg:max-w-[500px] xl:max-w-[648px] w-full">
          <Image
            className="w-full rounded-[10px]"
            src={content?.featuredImage}
            width={1920}
            height={1080}
            alt="Image"
          />
          {content?.postBody && (
            <div
              className="text-white blog_details"
              dangerouslySetInnerHTML={{ __html: content.postBody }}
            />
          )}
        </div>

        <div className="md:w-9/12 lg:max-w-[400px] xl:w-[464px] w-full h-full lg:sticky top-32">
          <div className="flex flex-col gap-3 md:gap-4">
            <p className="text-off-grey-100 text-sm sm:text-base md:text-lg font-normal leading-normal -tracking-[0.48px]">
              Table of Contents
            </p>
            <div className="bg-off-white-100 border border-solid border-off-white-200 backdrop-blur-sm p-4 sm:p-6 rounded-xl">
              <div
                className="text-white space-y-3 blog_sidebar_heading"
                dangerouslySetInnerHTML={{ __html: tocHTML }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-md:w-full max-lg:w-3/4 mx-auto w-full">
        <div className="mt-2 sm:mt-5 text-white text-sm sm:text-base md:text-lg pt-6">
          <p>
            <span className="">{content?.authorName}</span>
          </p>
          <p>
            <span className="">
              {new Date(content?.created).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;

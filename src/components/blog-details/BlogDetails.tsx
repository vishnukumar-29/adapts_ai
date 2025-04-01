"use client";
import Badge from "../common/Badge";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface BlogCardData {
  slug: string;
  authorName: string;
  created: string;
  postBody: string;
  featuredImage: string | any;
  htmlTitle: string;
  tagIds: number[]; 
}

interface BlogTagsData {
  id: string;
  name: string;
}

interface BlogCardsProps {
  content: BlogCardData;
  tags: BlogTagsData[]; 

}

const BlogDetails: React.FC<BlogCardsProps> = ({ content, tags }) => {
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

const filteredTags = tags?.length
  ? tags.filter((tag) => content?.tagIds?.includes(Number(tag.id)))
  : [];


  return (
    <div className="container max-w-[1164px] mx-auto pt-32 sm:pt-36 md:pt-48">
      <div className="flex lg:flex-row flex-col-reverse justify-between gap-4 max-lg:items-center">
        <div className="md:w-9/12 lg:max-w-[500px] xl:max-w-[760px] mx-auto w-full">
          <div className="max-md:w-full max-lg:w-3/4 mx-auto w-full">
            <div className="flex flex-wrap gap-x-1 gap-y-2 pt-3">
              {filteredTags.map((val, index) => (
                <Badge
                  key={index}
                  className="max-w-fit tracking-[2px] !mx-0 !text-white"
                >
                  {val.name}
                </Badge>
              ))}
            </div>
            <h1 className="text-white text-custom-3xl font-semibold mb-4 mt-3">
              {content.htmlTitle}
            </h1>

            <div className="text-white text-sm sm:text-base flex gap-2 sm:gap-4">
              <p>
                <span className="">{content?.authorName}</span>
              </p>
              <span className="border"></span>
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
          <Image
            className="w-full rounded-[10px] mt-6"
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
      </div>
    </div>
  );
};

export default BlogDetails;

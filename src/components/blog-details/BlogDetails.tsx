"use client";
import Badge from "../common/Badge";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface BlogCardData {
  slug: string;
  authorName: string;
  created: string;
  postBody: string;
  featuredImage: string;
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
  recommendedBlog?: BlogCardData;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const BlogDetails: React.FC<BlogCardsProps> = ({
  content,
  tags,
  recommendedBlog,
}) => {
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

  const filteredTags = tags.filter((tag) =>
    content?.tagIds?.includes(Number(tag.id))
  );

  return (
    <div className="container max-w-[1164px] mx-auto pt-32 sm:pt-36 md:pt-48">
      <div className="flex lg:flex-row flex-col-reverse justify-between gap-4 max-lg:items-center px-0 sm:px-10 md:px-0">
        <div className="md:w-9/12 md:max-w-[500px] lg:max-w-[760px] mx-auto w-full">
          <div className="max-md:w-full mx-auto w-full">
            <div className="flex flex-wrap gap-x-1 gap-y-2 pt-3">
              {filteredTags.map((val, index) => (
                <Badge
                  key={index}
                  className="max-w-fit tracking-[2px] !mx-0 !text-white !text-[8px] sm:!text-[10px] !py-[1px] !px-[6px] sm:!py-[2px] sm:!px-2"
                >
                  {val.name}
                </Badge>
              ))}
            </div>
            <h1 className="text-white text-custom-1xl sm:text-custom-3xl font-semibold mb-4 mt-3">
              {content.htmlTitle}
            </h1>

            <div className="text-white text-sm sm:text-base flex gap-2 sm:gap-4">
              <p>
                <span className="">{content?.authorName}</span>
              </p>
              <span className="border"></span>
              <p>
                <span className="">{formatDate(content?.created)}</span>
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

          {/* Recommended Blog Section */}
          {recommendedBlog && (
            <div className="mt-16">
              <h2 className="text-white text-2xl font-semibold mb-6">
                Recommended Blog
              </h2>
              <Link
                href={`/${recommendedBlog.slug.replace(/^\/?blog\//, "blog/")}`}
                className="rounded-xl group hover:shadow-lg hover:shadow-off-blue-200 relative duration-300 lg:max-w-[353px] max-[500px]:max-w-[335px] max-w-[450px] flex flex-col w-full min-h-[365px] h-full py-[22px] max-lg:mx-auto pl-5 pr-[18px] bg-off-blue-300 border-gradient-color-blog-card"
              >
                <Image
                  src={recommendedBlog.featuredImage}
                  alt={recommendedBlog.htmlTitle}
                  width={315}
                  height={211}
                  className="lg:max-w-[315px] group-hover:scale-[1.02] duration-300 max-w-[400px] h-auto sm:h-[211px] object-cover rounded-[6px] w-full"
                />

                <div className="flex overflow-x-auto gap-x-1 pt-3 whitespace-nowrap">
                  {tags
                    .filter((tag) =>
                      recommendedBlog.tagIds.includes(Number(tag.id))
                    )
                    .map((tag, index) => (
                      <Badge
                        key={index}
                        className="max-w-fit tracking-[2px] mt-2 !mx-0 !text-white !text-[8px] sm:!text-[10px] !py-[1px] !px-[6px] sm:!py-[2px] sm:!px-2"
                      >
                        {tag.name}
                      </Badge>
                    ))}
                </div>

                <p className="lg:text-xl text-base my-3 md:my-4 text-start font-Poppins font-semibold text-white !leading-normal">
                  {recommendedBlog.htmlTitle}
                </p>
                <div className="flex lg:mr-auto items-center gap-3 text-white">
                  <div>
                    <p className="font-semibold !text-sm">
                      {recommendedBlog.authorName}
                    </p>
                    <p className="mt-0.5 !text-sm">
                      {formatDate(recommendedBlog.created)}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;

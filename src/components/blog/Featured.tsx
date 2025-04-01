import Image from "next/image";
import React from "react";
import Paragraph from "../common/Paragraph";
import Badge from "../common/Badge";

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};
interface BlogCardData {
  featuredImage: string;
  htmlTitle: string;
  metaDescription: string;
  authorName: string;
  authorImg: string;
  created: string;
  tagIds: any;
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
interface BlogCardsProps {
  content: BlogCardData[];
  tags: BlogTagsData[];
}
const Featured: React.FC<BlogCardsProps> = ({ content, tags }) => {
  const latestFeaturedBlog = content
    // .filter((item) => item.featured)
    .sort(
      (a, b) => new Date(b.created).getTime() - new Date(a.created).getTime()
    )[0];
  const filteredTags = tags.filter((tag) =>
    latestFeaturedBlog.tagIds.includes(Number(tag.id))
  );

  return (
    <div className="relative">
      <div className="container max-w-[1140px] xl:px-0 pb-12 md:pb-20">
        <div className="flex md:flex-row flex-col gap-[22px] items-center">
          <Image
            src={latestFeaturedBlog.featuredImage}
            className="rounded-xl lg:max-w-[363px] md:max-w-[360px] max-w-[380px] object-cover w-full max-sm:h-[250px] h-[358px]"
            alt="featured-blog"
            width={363}
            height={358}
          />
          <div>
            <div className="flex flex-wrap gap-x-1 gap-y-2 pt-3 max-md:justify-center">
              {filteredTags.map((val, index) => {
                return (
                  <Badge
                    key={index}
                    className="max-w-fit tracking-[2px] !mx-0 !text-white"
                  >
                    {val.name}
                  </Badge>
                );
              })}
            </div>

            <Paragraph className="font-semibold max-w-[685px] !leading-121 lg:my-3.5 md:text-start text-center my-2.5 !text-xl sm:!text-custom-xls md:!text-custom-1xl lg:!text-custom-2xl xl:!text-custom-3xl">
              {latestFeaturedBlog.htmlTitle}
            </Paragraph>
            <Paragraph className="lg:mb-[23px] xl:!text-base max-w-[673px] !leading-160 mb-3 md:text-start text-center">
              {latestFeaturedBlog.metaDescription}
            </Paragraph>
            <div className="flex md:justify-start justify-center items-center gap-3">
              <div>
                <Paragraph className="font-semibold !text-xs sm:!text-sm">
                  {latestFeaturedBlog.authorName}
                </Paragraph>
                <Paragraph className="mt-0.5 !text-xs sm:!text-sm">
                  {formatDate(latestFeaturedBlog.created)}
                </Paragraph>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Featured;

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
}
interface BlogCardsProps {
  content: BlogCardData[]; // `content` is an array of blog data
}
const Featured: React.FC<BlogCardsProps> = ({ content }) => {
  console.log(content, "content");
  const latestFeaturedBlog = content
    // .filter((item) => item.featured)
    .sort(
      (a, b) => new Date(b.created).getTime() - new Date(a.created).getTime()
    )[0];

  return (
    <div className="relative -z-10">
      <div className="container max-w-[1140px] xl:px-0 pb-12 md:pb-20">
        <div className="flex md:flex-row flex-col gap-[22px] items-center">
          <Image
            src={latestFeaturedBlog.featuredImage}
            className="rounded-xl lg:max-w-[363px] md:max-w-[360px] max-w-[580px] object-cover w-full h-[358px]"
            alt="featured-blog"
            width={363}
            height={358}
          />
          <div>
            <Badge className="max-w-[104px] tracking-[2px] md:!ml-px !text-white">
              FEATURED
            </Badge>
            <Paragraph className="font-semibold max-w-[685px] xl:!leading-121 lg:my-3.5 md:text-start text-center my-2.5 text-xl lg:text-2xl xl:!text-custom-2xl">
              {latestFeaturedBlog.htmlTitle}
            </Paragraph>
            <Paragraph className="lg:mb-[23px] xl:!text-base max-w-[673px] !leading-160 mb-3 md:text-start text-center">
              {latestFeaturedBlog.metaDescription}
            </Paragraph>
            <div className="flex md:justify-start justify-center items-center gap-3">
              <div>
                <Paragraph className="font-semibold !text-sm">
                  {latestFeaturedBlog.authorName}
                </Paragraph>
                <Paragraph className="mt-0.5 !text-sm">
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

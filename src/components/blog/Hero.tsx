import Image from "next/image";
import HeadingBox from "../common/HeadingBox";
import Paragraph from "../common/Paragraph";
import PrimaryHeading from "../common/PrimaryHeading";

const Hero = () => {
  return (
    <div className="pt-10 sm:pt-12 md:pt-16 pb-24 sm:pb-[126px] z-20 relative">
      <Image
        width={646}
        height={240}
        src="/assets/images/blog/webp/left-blog-ellipse.webp"
        alt="gradient-left-layer"
        className="z-10 pointer-events-none opacity-85 left-[-10%] absolute -top-[80%]"
      />
      <Image
        width={646}
        height={240}
        src="/assets/images/blog/webp/right-blog-ellipse.webp"
        alt="gradient-left-layer"
        className="z-10 pointer-events-none opacity-85 right-[-5%]  absolute -top-[80%]"
      />
      <div className="container xl:max-w-[1180px] mx-auto">
        <PrimaryHeading className="mb-4">
          The AdaptsAI<HeadingBox>Blog</HeadingBox>
        </PrimaryHeading>
        <Paragraph className="!text-center text-base md:!text-xl md:!leading-normal">
          Our latest news, announcements, technology best practices, and more!
        </Paragraph>
      </div>
    </div>
  );
};

export default Hero;

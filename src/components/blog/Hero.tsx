import Image from "next/image";
import Icons from "../common/Icons";
import Paragraph from "../common/Paragraph";

const Hero = () => {
  return (
    <div className="pt-[50px] pb-24 sm:pb-[136px] relative">
      <Image
        width={646}
        height={240}
        src="/assets/images/blog/webp/left-blog-ellipse.webp"
        alt="gradient-left-layer"
        className="z-10 pointer-events-none left-[-10%] absolute -top-[80%]"
      />
       <Image
        width={646}
        height={240}
        src="/assets/images/blog/webp/right-blog-ellipse.webp"
        alt="gradient-left-layer"
        className="z-10 pointer-events-none right-[-5%] absolute -top-[80%]"
      />
      <div className="container xl:max-w-[1180px] mx-auto">
        <h1 className="text-white montserrat font-semibold text-custom-2xl md:text-custom-xl text-center leading-121 mb-4">
          The AdaptsAI
          <span className="text-gradient inline-block pl-2 pe-2 max-sm:my-1 sm:pe-1 border-gradient-heading mx-1 relative">
            <Icons
              className="absolute z-50 top-0 left-0 -translate-y-1/2 -translate-x-1/2"
              icon="headingBoxElapses"
            />
            <Icons
              className="absolute z-50 top-0 right-0 -translate-y-1/2 translate-x-1/2"
              icon="headingBoxElapses"
            />
            <Icons
              className="absolute z-50 bottom-0 left-0 translate-y-1/2 -translate-x-1/2"
              icon="headingBoxElapses"
            />
            <Icons
              className="absolute z-50 bottom-0 right-0 translate-y-1/2 translate-x-1/2"
              icon="headingBoxElapses"
            />
            Blog
          </span>
        </h1>
        <Paragraph className="!text-center text-base md:!text-xl !leading-normal">
          Our latest news, announcements, technology best practices, and more!
        </Paragraph>
      </div>
    </div>
  );
};

export default Hero;

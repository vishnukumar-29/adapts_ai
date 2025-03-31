import Image from "next/image";
import React from "react";
import PrimaryHeading from "../common/PrimaryHeading";
interface IProps {
  title: string;
}
const Hero = (props: IProps) => {
  const { title } = props;
  return (
    <div className="relative">
      <Image
        width={646}
        height={240}
        src="/assets/images/blog/webp/left-blog-ellipse.webp"
        alt="gradient-left-layer"
        className="z-10 pointer-events-none opacity-85 left-[-10%] absolute -top-[32%]"
      />
      <Image
        width={646}
        height={240}
        src="/assets/images/blog/webp/right-blog-ellipse.webp"
        alt="gradient-left-layer"
        className="z-10 pointer-events-none opacity-85 right-[-5%]  absolute -top-[32%]"
      />
      {/* <div className="container max-w-[1164px] mx-auto">
        <PrimaryHeading>{title}</PrimaryHeading>
      </div> */}
    </div>
  );
};

export default Hero;

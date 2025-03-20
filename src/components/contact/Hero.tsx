import Image from 'next/image'
import React from 'react'
import Paragraph from '../common/Paragraph'
import PrimaryHeading from '../common/PrimaryHeading'
import HeadingBox from '../common/HeadingBox'

const Hero = () => {
  return (
    <div className="pt-32 sm:pt-36 md:pt-48 lg:pb-[126px] relative z-10">
      <Image
        src="/assets/images/bootstrapper/webp/hero-top-right-ellipse.webp"
        alt="hero-top-right"
        className="pointer-events-none lg:top-[-30%] opacity-85 bottom-1/4 right-[-4%] absolute"
        width={524}
        height={177}
      />
      <Image
        width={546}
        height={740}
        src="/assets/images/blog/webp/left-blog-ellipse.webp"
        alt="gradient-left-layer"
        className="z-10 pointer-events-none opacity-85 left-[-4%] absolute -top-[60%]"
      />
      <div className="container max-w-[1164px] mx-auto">
        <PrimaryHeading className="mb-4">
          Get in Touch With
          <HeadingBox className="pl-[10px]">Our Team</HeadingBox>
        </PrimaryHeading>
        <Paragraph className="!text-center text-base md:!text-xl !leading-normal">
          Our latest news, announcements, technology best practices, and more!
        </Paragraph>
      </div>
    </div>
  );
}

export default Hero
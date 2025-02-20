import Image from 'next/image'
import React from 'react'
import Icons from '../common/Icons'
import Paragraph from '../common/Paragraph'
import PrimaryHeading from '../common/PrimaryHeading'
import HeadingBox from '../common/HeadingBox'

const Hero = () => {
  return (
    <div className="pt-9 lg:pt-12 lg:pb-[126px] relative z-10">
      <Image
        width={146}
        height={624}
        src="/assets/images/pricing/webp/gradient-left-layer.webp"
        alt="gradient-left-layer"
        className="max-w-[146px] w-full h-[624px] z-10 pointer-events-none rotate-[60deg] right-0 absolute -top-[70%]"
      />
      <Image
        width={146}
        height={624}
        src="/assets/images/pricing/webp/gradient-right-layer.webp"
        alt="gradient-left-layer"
        className="max-w-[146px] w-full h-[624px] z-10 pointer-events-none -rotate-[60deg] left-0 absolute -top-[70%]"
      />
      <div className="container max-w-[1164px] mx-auto">
         <PrimaryHeading className="my-4">
                 Get in Touch With <HeadingBox>Our Team</HeadingBox>
        </PrimaryHeading>
        <Paragraph className="!text-center text-base md:!text-xl !leading-normal">
          Our latest news, announcements, technology best practices, and more!
        </Paragraph>
      </div>
    </div>
  )
}

export default Hero
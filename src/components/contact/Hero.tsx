import Image from 'next/image'
import React from 'react'
import Icons from '../common/Icons'
import Paragraph from '../common/Paragraph'

const Hero = () => {
  return (
    <div className="pt-[60px] lg:pb-[126px] relative z-10">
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
        <h1 className="text-white montserrat font-semibold text-custom-2xl md:text-custom-xl text-center leading-121 mb-4">
          Get in Touch With&nbsp;
          <span className="text-gradient inline-block pl-2 pe-2 max-sm:my-1 sm:pe-1 border-gradient-heading relative">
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
            />Our Team
          </span>
        </h1>
        <Paragraph className="!text-center text-base md:!text-xl !leading-normal">
          Our latest news, announcements, technology best practices, and more!
        </Paragraph>
      </div>
    </div>
  )
}

export default Hero
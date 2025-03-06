import React from 'react'
import PrimaryHeading from '../common/PrimaryHeading'
import HeadingBox from '../common/HeadingBox'
import Image from 'next/image'

const Hero = () => {
  return (
      <div className='pt-10 sm:pt-12 md:pt-16 lg:pb-[117px] pb-12 relative'>
           <Image
                  src="/assets/images/bootstrapper/webp/hero-top-right-ellipse.webp"
                  alt="hero-top-right"
                  className="pointer-events-none top-[-46%] max-sm:h-80 max-sm:w-80 right-0 absolute"
                  width={604}
                  height={207}
          />
           <Image
                  src="/assets/images/bootstrapper/webp/hero-top-right-ellipse.webp"
                  alt="hero-top-right"
                  className="pointer-events-none lg:bottom-[-96%] max-sm:h-7 rotate-180 left-[-20%] absolute"
                  width={604}
                  height={207}
                />
          <div className="container max-w-[1164px] mx-auto">
              <PrimaryHeading className="my-4 !font-medium">
          Privacy <HeadingBox> Policy</HeadingBox>
        </PrimaryHeading>
      </div>
    </div>
  )
}

export default Hero

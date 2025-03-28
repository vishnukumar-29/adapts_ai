import Image from 'next/image'
import React from 'react'
import PrimaryHeading from '../common/PrimaryHeading'

const Hero = () => {
  return (
      <div className='pt-32 sm:pt-36 md:pt-44 lg:mb-3 md:pb-14 lg:pb-24 relative z-10'>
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
          <div className='container max-w-[1164px] mx-auto'>
              <PrimaryHeading>How to submit request using DevCopilot</PrimaryHeading>
          </div>
    </div>
  )
}

export default Hero
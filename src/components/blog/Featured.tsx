
import Image from 'next/image'
import React from 'react'
import Paragraph from '../common/Paragraph'
import Badge from '../common/Badge'

const Featured = () => {
  return (
    <div className="relative -z-10">
      <div className="container max-w-[1140px] xl:px-0 pb-12 md:pb-20">
        <div className="flex md:flex-row flex-col gap-[22px] items-center">
          <Image
            src="/assets/images/blog/webp/featured-blog.webp"
            className="rounded-xl lg:max-w-[363px] md:max-w-[360px] max-w-[580px] object-cover w-full h-[358px]"
            alt="fleatured-blog"
            width={363}
            height={358}
          />
          <div>
            <Badge className="max-w-[104px] tracking-[2px] md:!ml-px !text-white">
              FEATURED
            </Badge>
            <Paragraph className="font-semibold max-w-[685px] xl:!leading-121 lg:my-3.5 md:text-start text-center my-2.5 text-xl lg:text-2xl xl:!text-custom-2xl">
              Adapts AI Launches DevAssist: Empowering Developers with Real-Time
              Contextual Support
            </Paragraph>
            <Paragraph className="lg:mb-[23px] xl:!text-base max-w-[673px] !leading-160 mb-3 md:text-start text-center">
              In today’s fast-paced development environment, efficiency and
              accuracy are paramount. Adapts AI is proud to introduce DevAssist,
              an intelligent AI-powered assistant designed to provide developers
              with real-time contextual support, making coding more efficient
              and error-free.
            </Paragraph>
            <div className="flex md:justify-start justify-center items-center gap-3">
              {/* <Image
                src="/assets/images/blog/webp/vivek-sheel.webp"
                alt="vivek-sheel"
                width={51}
                height={51}
                className="rounded-full size-[51px]"
              /> */}
              <div>
                <Paragraph className="font-semibold !text-sm">
                  Vivek Sheel
                </Paragraph>
                <Paragraph className="mt-0.5 !text-sm">
                  September 20, 2024{" "}
                </Paragraph>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Featured

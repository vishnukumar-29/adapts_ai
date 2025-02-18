import Image from "next/image";
import Badge from "./common/Badge";
import Cta from "./common/Cta";
import GradientCard from "./common/GradientCard";
import Icons from "./common/Icons";
import Paragraph from "./common/Paragraph";

const Hero = () => {
  const HERO_CARD_LIST = [
    "Complete bootstrapped app from requirements - ready to deploy.",
    "Upgrade your legacy applications into secure modern tech stack.",
    "Maintain and manage existing applications with AI-agents.",
  ];
  return (
    <div className="relative z-50">
      <Image
        src="/assets/images/webp/hero-layer.png"
        alt="circle"
        width={876}
        height={510}
        className="absolute opacity-30 -bottom-3 start-0 z-0 pointer-events-none"
      />
      <div className="text-white pt-10 sm:pt-12 md:pt-16 pb-[100px] sm:pb-24 md:pb-28 lg:pb-36 xl:pb-[185px] max-w-[1180px] px-10 sm:px-5 mx-auto">
        <div className="relative">
          <Image
            src="/assets/images/webp/hero-elipse-circ.webp"
            alt="circle"
            width={533}
            height={276}
            className="absolute -bottom-3 left-1/2 max-sm:min-h-[165px] -translate-x-1/2 z-0 translate-y-1/2"
          />

          <Badge className="max-w-[119px] sm:max-w-[157px]">
            modernization
          </Badge>
          <h1 className=" montserrat !leading-121 font-medium text-[32px] min-[540px]:text-[40px] md:text-5xl md:px-16 lg:px-0 lg:text-custom-xl text-center my-4">
            Reduce Your App
            <span className="text-gradient inline-block pl-2 pe-2 max-sm:my-1 sm:pe-1 border-gradient-heading mx-0.5 relative">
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
              Modernization
            </span>
            Efforts by 90%
          </h1>
          <Paragraph className="text-center max-sm:max-w-[360px] mx-auto">
            Adapts.ai automates app modernization, saving you 90% of the effort
            and time
          </Paragraph>
          <div className="mt-8 flex gap-4 items-center justify-center max-sm:flex-col max-sm:max-w-[340px] mx-auto max-sm:px-2">
            <Cta className="max-sm:w-full text-nowrap max-sm:!text-sm max-md:!py-3.5 max-md:h-[49px] ">
              Book A Demo!
            </Cta>
            <Cta
              variant="outline"
              className="max-sm:w-full py-3.5 max-sm:!text-sm md:!py-[15px] hover:!text-white max-md:h-[49px] md:h-[51.37px] !flex items-center gap-x-2.5 relative justify-center"
            >
              Watch the Video
              <span className="inline-block">
                <Icons icon="videoPlay" />
              </span>
            </Cta>
          </div>
        </div>
        <div className="pt-14 mt-1 relative z-10 max-sm:-mx-2">
          <Image
            src="/assets/images/webp/hero-logo.webp"
            alt="circle"
            width={106}
            height={106}
            sizes="100vw"
            className="mx-auto max-sm:size-16 max-lg:size-24 size-[106px] relative z-10"
          />
          <div className="flex flex-wrap pt-8 sm:pt-12 md:pt-16 lg:pt-20 relative justify-center gap-y-4 md:gap-y-6 z-0">
            <Image
              src="/assets/images/svg/hero-border-line-straight.svg"
              alt="circle"
              width={2}
              height={8}
              className="absolute top-0 left-1/2 -translate-x-1/2  max-sm:-translate-y-1/2 max-sm:-top-1"
            />
            <Image
              src="/assets/images/svg/hero-border-line-straight.svg"
              alt="circle"
              width={2}
              height={8}
              className="absolute top-0 left-1/2 -translate-x-1/2 translate-y-full hidden sm:block lg:hidden"
            />
            <Image
              src="/assets/images/svg/hero-border-line.svg"
              alt="circle"
              width={762}
              height={81}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] lg:w-[700px] xl:w-[762px] h-auto hidden sm:block"
            />
            {HERO_CARD_LIST.map((obj, index) => (
              <div
                key={`${index}`}
                className="w-full sm:w-6/12 lg:w-4/12 sm:px-3 lg:px-4 relative z-10 xl:mt-[1px]"
              >
                <GradientCard className="h-full flex items-center justify-center bg-[#407BFF1A]">
                  {obj}
                </GradientCard>
              </div>
            ))}
          </div>{" "}
        </div>
      </div>
    </div>
  );
};

export default Hero;

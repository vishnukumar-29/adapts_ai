import Image from "next/image";
import Badge from "./common/Badge";
import Cta from "./common/Cta";
import Heading from "./common/Heading";
import Icons from "./common/Icons";
import Paragraph from "./common/Paragraph";

const Hero = () => {
  return (
    <div className="text-white pt-16 pb-11 max-w-[1180px] px-5 mx-auto">
      <div className="relative">
        <Image
          src="/assets/images/webp/hero-elipse-circ.webp"
          alt="circle"
          width={533}
          height={276}
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-0 translate-y-1/2"
        />
        <Badge>modernization</Badge>
        <h1 className=" montserrat font-semibold text-custom-xl text-center leading-121 my-4">
          Reduce Your App
          <span className="text-gradient inline-block pl-2 pe-1 border-gradient-heading mx-0.5 relative">
            <Icons
              className="absolute top-0 left-0 -translate-y-1/2 -translate-x-1/2"
              icon="headingBoxElapses"
            />
            <Icons
              className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2"
              icon="headingBoxElapses"
            />
            <Icons
              className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2"
              icon="headingBoxElapses"
            />
            <Icons
              className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2"
              icon="headingBoxElapses"
            />
            Modernization
          </span>
          Efforts by 90%
        </h1>
        <Paragraph className="text-center">
          Adapts.ai automates app modernization, saving you 90% of the effort
          and time
        </Paragraph>
        <div className="mt-8 flex gap-4 items-center justify-center">
          <Cta>Book A Demo!</Cta>
          <Cta
            variant="outline"
            className="!flex items-center gap-x-2.5 relative">
            Watch the Video
            <span className="inline-block">
              <Icons icon="videoPlay" />
            </span>
          </Cta>
        </div>
      </div>
      <div className="pt-14 mt-1 relative z-10">
        <Image
          src="/assets/images/webp/hero-logo.webp"
          alt="circle"
          width={106}
          height={106}
          className="mx-auto"
        />
      </div>
    </div>
  );
};

export default Hero;

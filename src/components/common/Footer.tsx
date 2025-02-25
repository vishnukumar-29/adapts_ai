"use client";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import { FOOTER_LINKS_LIST, SOCIAL_MEDIA_LIST } from "@/utils/helper";
import Icons from "./Icons";

const Footer = () => {
  return (
    <footer className="bg-footer bg-no-repeat bg-cover bg-10 text-white xl:px-0 pt-8 md:pt-16 lg:pt-[80px] relative ">
      <Image
        className="absolute right-0 bottom-[58px] pointer-events-none"
        src={"/assets/images/png/footer-right-ellipse.png"}
        alt="footer-right-ellipse"
        height={42}
        width={228}
      />
      <div className="container max-w-[1140px]">
        <div className="flex flex-col lg:flex-row gap-8 md:gap-9 lg:gap-6 justify-between pb-6 sm:pb-12 lg:pb-24">
          <div className="mb-0 max-sm:text-center max-sm:m-auto">
            <Link href="/" className="max-sm:flex max-sm:justify-center">
              <Image
                className=""
                src={"/assets/images/png/logo.png"}
                alt="footer-logo"
                height={42}
                width={228}
              />
            </Link>

            <p className="max-w-[365px] max-sm:text-sm mt-5 leading-160 max-sm:px-4 text-lavender-pinocchio">
              Empowering businesses with intelligent AI solutions. Contact us |
              Privacy Policy | Terms of Service.
            </p>

            <p className="mt-6 sm:mt-8 text-sm sm:text-base">Follow Us</p>

            <div className="pt-2.5 flex gap-2.5 sm:gap-[15px] max-sm:flex max-sm:justify-center">
              {SOCIAL_MEDIA_LIST.map((obj, i) => (
                <Link
                  key={i}
                  href={obj.link}
                  target="_blank"
                  aria-label="open-links"
                  className="size-7 md:size-8 duration-300 border-[0.5px] border-light-black hover:border-orange bg-light-black flex justify-center items-center rounded-full
      transition-all ease-in-out transform hover:scale-110"
                >
                  <Icons
                    icon={obj.icon}
                    className="duration-300 ease-in-out group-hover:text-white size-3.5 md:size-[18px]"
                  />
                </Link>
              ))}
            </div>
          </div>
          <div className="flex justify-between md:pt-0 flex-wrap gap-x-3 gap-y-6 sm:gap-6 relative z-30 md:gap-8 lg:gap-12 xl:gap-[92px]">
            {FOOTER_LINKS_LIST.map((obj, i) => (
              <div
                key={i}
                className="flex flex-col max-sm:w-[37%] gap-2 sm:gap-3"
              >
                <h3 className="montserrat text-white font-semibold text-sm sm:text-base mb-2">
                  {obj.title}
                </h3>
                {obj.linkList.map((data, index) => (
                  <Link
                    className="text-sm md:text-base text-mercury text-nowrap hover:text-off-blue-100 font-normal !leading-150 duration-300"
                    key={index}
                    href={data.links || "#"}
                    {...(data.links &&
                      !data.links.startsWith("/") &&
                      !data.links.startsWith("#") && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                  >
                    {data.subtitle}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-4 text-center border-t-[1px] !border-gravel">
        <p className="leading-160 text-grey-goose text-sm sm:text-base">
          © 2025 Adapts.ai. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;

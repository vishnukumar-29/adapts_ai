"use client";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import { FOOTER_LINKS_LIST, SOCIAL_MEDIA_LIST } from "@/utils/helper";
import Icons from "./Icons";

const Footer = () => {
  return (
    <footer className="bg-footer container max-w-[1140px] text-white xl:px-0 pt-10 md:pt-16 lg:pt-[80px] relative">
      <div className="flex flex-col md:flex-row gap-6 justify-between">
        <div className="mb-0">
          <Link href="/">
            <Image
              src={"/assets/images/png/logo.png"}
              alt="footer-logo"
              height={42}
              width={228}
            />
          </Link>

          <p className="max-w-[365px] mt-5 leading-160 text-lavender-pinocchio">
            Empowering businesses with intelligent AI solutions. Contact us |
            Privacy Policy | Terms of Service.
          </p>

          <p className="mt-8">Follow Us</p>

          <div className="pt-[14px] flex gap-3">
            {SOCIAL_MEDIA_LIST.map((obj, i) => (
              <Link
                key={i}
                href={obj.link}
                target="_blank"
                aria-label="open-links"
                className="w-10 lg:w-12 lg:h-12 duration-300 border-[0.5px] border-light-black hover:border-orange h-10 bg-light-black hover:bg-black flex justify-center items-center rounded-full"
              >
                <Icons icon={obj.icon} />
              </Link>
            ))}
          </div>
        </div>
        <div className="flex justify-between pt-6 md:pt-0 flex-wrap gap-x-3 gap-y-6 sm:gap-6 md:gap-8 lg:gap-12 xl:gap-[113px]">
          {FOOTER_LINKS_LIST.map((obj, i) => (
            <div key={i} className="flex flex-col max-sm:w-[45%]">
              {obj.linkList.map((data, index) => (
                <Link
                  className="mt-2 text-sm md:text-base text-grey font-normal !leading-150 duration-300 hover:text-orange"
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
      <div className="lg:pt-[66px] pb-[25px] pt-10 md:pt-14">
        <p className="opacity-70">© 2025 Adapts.ai. All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;

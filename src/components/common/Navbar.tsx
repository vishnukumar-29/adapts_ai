"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Cta from "./Cta";
import Icons from "./Icons";
import { usePathname } from "next/navigation";
import LayerBlock from "./LayerBlock";
import NavMenu from "./NavMenu";

const Navbar = () => {
  const [mobileNavigation, setMobileNavigation] = useState(false);
  const [dropDown, setDropDown] = useState(false);
  const pathName = usePathname();
  useEffect(() => {
    if (dropDown || mobileNavigation) {
      document.documentElement.classList.add("max-xl:overflow-hidden");
    } else {
      document.documentElement.classList.remove("max-xl:overflow-hidden");
    }
  }, [dropDown, mobileNavigation]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setDropDown(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const NAV_LINKS = ["Enterprise", "Pricing", "Company", "Blog", "Contact"];
  const NAV_LINKS_LIST = ["Bootstrapper", "GenAI"];

  return (
    <div className="relative z-[99] px-5">
      <div className="top-0 left-0 right-0 fixed w-screen md:w-full z-[99] ">
        <LayerBlock
          className="xl:!hidden !z-10"
          onClick={() => {
            setMobileNavigation(false);
          }}
          trigger={mobileNavigation}
        />
        <LayerBlock
          className="!z-0 xl:hidden block"
          onClick={() => {
            setDropDown(false);
          }}
          trigger={mobileNavigation}
        />
        <LayerBlock
          className="!z-0 xl:block hidden"
          onClick={() => {
            setDropDown(false);
          }}
          trigger={dropDown}
        />

        <div className="p-3.5 sm:p-5 md:py-[23px] md:px-6  max-w-[1188px] bg-dark-black mx-auto text-alabaster flex justify-between w-full rounded-lg sm:rounded-xl border-gradient-white after:absolute after:inset-0 after:bg-nav-linear after:bg-origin-border after:rounded-sm sm:after:rounded-xl after:z-10 backdrop-blur-[50px] relative z-50 items-center mt-5 max-sm:w-[91%] max-xl:w-[94%]">
          <Link className="min-h-10" href="/">
            <Image
              width={190}
              height={42}
              sizes="100vh"
              quality={100}
              src="/assets/images/svg/page-logo.svg"
              alt="page logo"
              className="max-md:w-[190px]"
            />
          </Link>
          <div className="flex items-center  gap-4">
            <div
              className={`flex items-center gap-3 max-md:min-h-[454px] xl:gap-6 max-xl:absolute max-xl:top-full max-xl:translate-y-3 max-sm:!bg-dark-black max-xl:rounded-md max-xl:min-w-[300px] max-sm:w-full max-xl:py-6 max-xl:right-0 max-xl:flex-col xl:bg-none sm:bg-main-linear max-xl:p-5 max-xl:z-10 max-xl:transition-all max-xl:duration-300 max-xl:ease-linear ${
                mobileNavigation
                  ? "max-xl:translate-x-0"
                  : "max-xl:translate-x-[200%]"
              }`}
            >
              <div className="">
                <button
                  onClick={() => setDropDown(!dropDown)}
                  className="flex items-center gap-x-1 font-normal text-gradient-nav leading-normal text-xl xl:text-base relative after:rounded-full after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-0.5 after:xl:bg-button-linear after:!bg-white hover:after:w-full after:transition-all after:ease-linear after:duration-300"
                >
                  The Platform
                  <Image
                    width={8.3}
                    height={3}
                    sizes="100vh"
                    quality={100}
                    src="/assets/images/svg/arrow-drop.svg"
                    alt="page logo"
                    className={`max-xl:scale-150 mt-1.5 ${
                      dropDown && "rotate-180"
                    }`}
                  />
                </button>
                <div
                  className={`w-full max-w-[834px] absolute p-3 rounded-xl xl:top-14 max-sm:min-w-full max-xl:min-w-[355px] max-[450px]:min-w-[300px] max-sm:top-[10%] max-md:top-[16%] flex flex-col gap-y-1 text-center transition-all ease-linear right-4 max-sm:left-0 max-sm:right-0 xl:left-1/3 xl:-translate-x-1/2 duration-300 z-10 ${
                    !dropDown
                      ? "-translate-y-3 opacity-0 pointer-events-none"
                      : "translate-y-2 opacity-100"
                  }`}
                >
                  <NavMenu />
                </div>
              </div>
              {NAV_LINKS.map((obj, index) => (
                <Link
                  key={index}
                  href={`/${obj.toLowerCase().replace(/ /g, "-")}`}
                  className={`font-normal leading-normal text-gradient-nav text-xl xl:text-base relative after:rounded-full after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-0.5 after:xl:bg-button-linear after:!bg-white hover:after:w-full after:transition-all after:ease-linear after:duration-300 ${
                    pathName.replace(/\//g, "") ===
                      obj.toLowerCase().replace(/ /g, "-") && "after:!w-full"
                  }`}
                >
                  {obj}
                </Link>
              ))}
              <Cta className="mt-5 md:hidden w-full">Book a Demo</Cta>
              <Cta
                variant="outline"
                className="md:hidden w-full hover:!text-white"
              >
                Log In
              </Cta>
            </div>

            <a href="/contact">
              <Cta className=" ml-4 min-[1100px]:ml-6 xl:ml-[26px] max-md:hidden">
                Book a Demo
              </Cta>
            </a>
            <Cta variant="outline" className="max-md:hidden hover:!text-white">
              Log In
            </Cta>
            <div
              className="relative xl:hidden inline-block"
              onClick={() => {
                setMobileNavigation(!mobileNavigation);
                setDropDown(false);
              }}
            >
              <Icons
                icon="hamburger"
                className={`scale-110 sm:scale-150 transition-all duration-300 ease-linear ${
                  mobileNavigation && "opacity-0 rotate-45"
                }`}
              />
              <Icons
                icon="hamburgerClose"
                className={`scale-110 sm:scale-150 transition-all duration-300 ease-linear absolute top-0 left-0 rotate-0 ${
                  !mobileNavigation && "opacity-0 !-rotate-45"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

"use client";
import React, { useState, useEffect, useLayoutEffect } from "react";
import Heading from "./common/Heading";
import Paragraph from "./common/Paragraph";
import Image from "next/image";
import Icons from "./common/Icons";
import { TAB_DATA_LIST } from "@/utils/helper";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const TransformingSecure = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [readMore, setReadMore] = useState(-1);
  const [percentages, setPercentages] = useState([13, 38, 63, 78]);

  useEffect(() => {
    const updatePercentages = () => {
      if (window.innerWidth < 576) {
        setPercentages([0, 36, 64, 90]);
      } else if (window.innerWidth < 769) {
        setPercentages([0, 38, 67, 97]);
      } else if (window.innerWidth < 1280) {
        setPercentages([0, 37, 67, 98]);
      } else {
        setPercentages([0, 36, 68, 100]);
      }
    };
    updatePercentages();
    window.addEventListener("resize", updatePercentages);
    return () => window.removeEventListener("resize", updatePercentages);
  }, []);
  const width = percentages[activeIndex] || 0;
  useLayoutEffect(() => {
    let ctx = gsap.matchMedia();
    const sections = gsap.utils.toArray(".scroll-parent"); // Select all sections
    const numSections = sections.length;

    ctx.add(
      {
        isDesktop: "(min-width: 1200px)",
        isTablet: "(min-width: 768px) and (max-width: 1023px)",
        isBelowDesktop: "(min-width: 1000px) and (max-width: 1199px)",
        isMobile: "(max-width: 767px)",
        isScreenLarge: "(min-height: 800px)",
      },
      (context) => {
        const isDesktop = context?.conditions?.isDesktop || false;
        const isTablet = context?.conditions?.isTablet || false;
        const isBelowDesktop = context?.conditions?.isBelowDesktop || false;
        const isMobile = context?.conditions?.isMobile || false;
        const isScreenLarge = context?.conditions?.isScreenLarge || false;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: !isScreenLarge ? ".parent-scroll" : ".large-screen-pin",
            start: !isScreenLarge ? "top 10%" : "top 2%",
            end: `+=${numSections * 100}%`, // Scroll through all sections
            scrub: 2,
            snap: {
              snapTo: 1 / (numSections - 1), // Snap to full sections
              duration: 0.3, // Smooth snapping
              ease: "none",
            },
            pin: true,
            pinSpacing: true,
            markers: false,
          },
        });
        if (isDesktop) {
          tl.to(".scroll-parent", { ease: "none", x: "-320%" }).to(
            ".gradient-line",
            { ease: "none", width: "95%" },
            "0"
          );
        } else if (isBelowDesktop) {
          console.log("isBelowDesktop");

          tl.to(".scroll-parent", { ease: "none", x: "-320%" }).to(
            ".gradient-line",
            { ease: "none", width: "94%" },
            "0"
          );
        } else if (isTablet) {
          tl.to(".scroll-parent", { ease: "none", x: "-335%" }).to(
            ".gradient-line",
            { ease: "none", width: "90%" },
            "0"
          );
        } else if (isMobile) {
          gsap.set(".parent-scroll", {
            marginTop: isScreenLarge ? "60px" : "",
          });
          tl.to(".scroll-parent", { ease: "none", x: "-330%" }).to(
            ".gradient-line",
            { ease: "none", width: "83%" },
            "0"
          );
        }
      }
    );

    return () => ctx.revert();
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio === 1) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setActiveIndex(index);
            }
          }
        });
      },
      {
        root: null, // Observe within the viewport
        threshold: 1, // Fully visible
      }
    );

    const slideCards =
      window?.innerWidth > 640
        ? document.querySelectorAll<HTMLElement>(".scroll-parent")
        : document.querySelectorAll<HTMLElement>(".mobile-target-el");

    slideCards.forEach((card, index) => {
      card.setAttribute("data-index", index.toString());
      observer.observe(card);
    });

    return () => {
      slideCards.forEach((card) => observer.unobserve(card));
    };
  }, [setActiveIndex]);

  return (
    <div className="text-white pt-16 xl:pt-5 relative ">
      <div className="large-screen-pin">
        <div className="size-[150px] rounded-full bg-button-linear absolute end-0 top-0 translate-x-1/2 blur-[120px] md:blur-[100px] pointer-events-none"></div>
        <Heading className="max-w-[950px] px-5 text-center mx-auto mb-8 md:mb-12 lg:mb-[60px]">
          Transforming App Maintenance and <span>Modernization</span> with GenAI
        </Heading>
        <div className="parent-scroll max-md:overflow-hidden min-h-screen min-[1900px]:flex flex-col justify-center items-center">
          <div className="flex flex-col items-center justify-between max-sm:overflow-hidden w-full">
            <div
              className={`flex w-full justify-between max-md:ps-5 px-5 xl:px-0 items-center max-w-[1140px] mx-auto relative max-sm:min-w-[500px] max-sm:overflow-visible max-sm:h-16 transition-all duration-300 ease-linear z-50 ${
                activeIndex >= 2 ? "max-lg:-translate-x-36" : "translate-x-0"
              }`}
            >
              <div
                className={`h-[2px] max-sm:-translate-y-2 bg-[#407bff] rounded-full absolute bottom-[calc(0%_-_18px)] z-50 left-12 md:left-6 gradient-line`}
              />
              {TAB_DATA_LIST.map((tab, index) => (
                <div
                  id={`btn-tag-${index}`}
                  key={index}
                  className="flex items-center relative"
                >
                  <div
                    className={`before:pointer-events-none p-3 rounded-md border border-off-blue size-12 md:size-[58px] flex justify-center items-center transition-all duration-300 ease-in-out transform  ${
                      activeIndex === index
                        ? "before:absolute before:top-0 before:left-0 before:w-full before:h-full   before:bg-button-linear-revert before:rounded-md "
                        : "border-off-blue bg-[#0b0b0b] "
                    }`}
                  >
                    <Icons
                      className="relative z-[200]"
                      icon={tab.icon}
                      pathClass={`${
                        activeIndex === index
                          ? "fill-white relative z-[200] "
                          : "fill-[url(#paint0_linear_520_424)] "
                      }`}
                      pathClassStroke={` relative z-[200]   ${
                        activeIndex === index
                          ? "stroke-white"
                          : "stroke-[url(#paint0_linear_520_424)] "
                      }`}
                    />
                  </div>
                  <div
                    className={`size-3 start-[40%] rounded-full absolute bottom-[-47%] md:bottom-[-40%]  transition-all duration-300 ease-linear z-50 ${
                      activeIndex > index && " !scale-0 !opacity-0 "
                    } ${
                      activeIndex === index
                        ? "before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-button-linear-revert before:rounded-full before:z-20 before:transition-all before:duration-300 before:ease-linear"
                        : "border-[#212121] border bg-off-black z-30 "
                    }`}
                  ></div>
                </div>
              ))}
            </div>
            <div className="w-full h-[2px] bg-[#343434] rounded-full mt-4 relative  max-sm:-translate-y-2">
              <div className="w-full h-[2px] bg-[#343434] rounded-full mt-4  max-sm:-translate-y-2 absolute -top-2 sm:hidden right-0 translate-x-20"></div>
              <div className="h-[2px] bg-[#407bff] rounded-full transition-all duration-300 ease-in-out z-50 max-sm:relative md:left-6 w-[49px] min-[1200px]:w-20 xl:w-[calc((100vw_-_1090px)/2)]" />
            </div>
          </div>
          <div className=" w-full mt-8 md:mt-10 lg:mt-[60px]">
            <div className="flex lg:gap-x-16  xl:gap-x-20 overflow-hidden max-w-[1140px] px-6 mx-auto gap-8">
              {TAB_DATA_LIST.map((tab, index) => (
                <div
                  key={index}
                  id={`slide-card-${index}`}
                  className="flex max-lg:flex-col min-w-full max-w-[1140px] mx-auto min-h-[305px] lg:min-h-[470px]  scroll-parent "
                >
                  <div className="lg:pr-10 xl:p-0">
                    <Image
                      width={297}
                      height={182}
                      sizes="100vw"
                      alt="number img"
                      className="max-lg:mx-auto max-w-[145px] md:max-w-[217px] -mb-2 max-md:h-[98px] lg:max-w-[297px] w-full"
                      src={tab.imgSmall}
                    />
                    <Heading className="max-w-[330px] md:max-w-[460px] mb-2.5 !font-bold md:mb-4 !text-xl max-lg:mx-auto lg:text-start md:!text-custom-2xl mobile-target-el">
                      {(index === 0 || index === 2) && (
                        <span>{tab.gradientText}</span>
                      )}{" "}
                      {tab.title}{" "}
                      {(index === 1 || index === 3) && (
                        <span>{tab.gradientText}</span>
                      )}{" "}
                      {index === 3 && <span className="!text-white">too!</span>}
                    </Heading>
                    <Paragraph
                      className={`max-w-[580px] max-md:text-sm max-sm:mx-1 !leading-160 lg:max-w-[461px] max-lg:text-center max-lg:mx-auto ${
                        readMore !== index && "max-lg:line-clamp-3"
                      }`}
                    >
                      {tab.description}
                    </Paragraph>
                    {readMore !== index && (
                      <div onClick={() => setReadMore(index)}>
                        <Paragraph className="!text-blue-500 cursor-pointer text-center lg:hidden">
                          Read More...
                        </Paragraph>
                      </div>
                    )}
                    {[1, 3].includes(index) && tab.descriptionSecond && (
                      <Paragraph
                        className={`max-w-[580px] max-md:text-sm max-sm:mx-1 mt-4 !leading-160 lg:max-w-[461px] max-lg:text-center max-lg:mx-auto  ${
                          readMore !== index && "max-lg:hidden"
                        }`}
                      >
                        {tab.descriptionSecond}
                      </Paragraph>
                    )}{" "}
                  </div>
                  <div
                    className="w-full lg:w-[55%] mt-8 md:mt-10 lg:mt-0 max-h-[396px] shadow-tab max-w-[614px] border-tab-content relative overflow-hidden rounded-xl mx-auto"
                    style={{ aspectRatio: "16/11.15" }}
                  >
                    <Image
                      width={614}
                      height={396}
                      alt="code img"
                      sizes="100vw"
                      className="max-lg:mx-auto flex shadow-tab max-w-[617px] justify-center items-center absolute top-0 left-0 object-cover h-full w-full"
                      src={tab.imgLarge}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TransformingSecure;

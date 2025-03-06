"use client";

import React, { ReactNode, useEffect, useRef } from "react";
import Paragraph from "./Paragraph";
import { gsap } from "gsap";

interface GradientCardProps {
  children: ReactNode;
  className?: string;
  index: number;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useEffect : () => {};

const GradientCard: React.FC<GradientCardProps> = ({
  children,
  className = "",
  index,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!cardRef.current) return;

    const allCards = document.querySelectorAll(".animated-card");

    const timeline = gsap.timeline({ repeat: -1 });

    allCards.forEach((card, i) => {
      const border = card.querySelector(".border-animation");
      timeline.to(border, {
        backgroundPosition: "300% 0%",
        duration: 4,
        ease: "linear",
        delay: i * 4,
      });
    });
  }, []);

  return (
    <div
      ref={cardRef}
      className={`animated-card relative p-[3px] rounded-[99px] ${className}`}
    >
      {/* Gradient Border Layer */}
      <div
        className="absolute inset-0 rounded-[99px] border-animation"
        style={{
          background:
            "linear-gradient(60deg, #f79533, #01b7ff, #ef4e7b, #a166ab, #5073b8, #1098ad, #07b39b, #6fba82)",
          backgroundSize: "300% 300%",
          zIndex: -1,
        }}
      ></div>

      {/* Inner Content */}
      <div className="bg-[#070d1a] w-full h-full rounded-[99px] py-5 px-6 flex items-center justify-center relative z-10">
        <Paragraph className="!text-white px-6 lg:!px-0 lg:!py-0 py-4 text-center max-sm:max-w-[360px] !text-opacity-100">
          {children}
        </Paragraph>
      </div>
    </div>
  );
};

export default GradientCard;

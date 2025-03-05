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
    if (typeof window !== "undefined") {
      const style = document.createElement("style");
      style.innerHTML = `
        @property --border-angle {
          syntax: '<angle>';
          inherits: false;
          initial-value: 0deg;
        }
      `;
      document.head.appendChild(style);
    }

    // Function to start animation sequence
    const startAnimation = () => {
      const cards = document.querySelectorAll(".animated-card");

      const tl = gsap.timeline({
        repeat: -1,
        onRepeat: () => {
          tl.restart();
        },
      });

      cards.forEach((card, i) => {
        tl.to(card, {
          "--border-angle": "360deg",
          duration: 4,
          ease: "none",
          onStart: () => {
            // Reset previous card border angle
            if (i > 0) {
              gsap.set(cards[i - 1], { "--border-angle": "0deg" });
            }
          },
          onComplete: () => {
            // Reset the last card when animation restarts
            if (i === cards.length - 1) {
              gsap.set(cards[i], { "--border-angle": "0deg" });
            }
          },
        });
      });
    };

    startAnimation();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`animated-card px-6 lg:px-8 py-4 w-full lg:py-[22px] relative !p-6 rounded-[99px] after:!rounded-[99px] ${className}`}
      style={{
        background: `linear-gradient(45deg, #172033, #172033 50%, #172033) padding-box,
                    conic-gradient(from var(--border-angle), #9f52ff 80%, #13abff 86%, #a5b4fc 90%, #6366f1 94%, rgba(100, 116, 139, 0.48)) border-box`,
        border: "3px solid transparent",
        borderRadius: "99px",
        padding: "1px",
        ["--border-angle" as any]: "0deg",
      }}
    >
      <Paragraph className="!text-white px-6 lg:!px-0 lg:!py-0 py-4 text-center max-sm:max-w-[360px] !text-opacity-100">
        {children}
      </Paragraph>
    </div>
  );
};

export default GradientCard;

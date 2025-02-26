"use client";
import React, { ReactNode, useState } from "react";

interface CtaProps {
  children: ReactNode;
  className?: string; // 🔹 Use 'string' instead of 'String'
  type?: "button" | "reset" | "submit"; // 🔹 'reset' was repeated, corrected it
  variant?: "default" | "outline";
}

const Cta: React.FC<CtaProps> = ({
  children,
  className = "",
  type = "button",
  variant = "default",
}) => {
  const [position, setPosition] = useState({ x: "0%", y: "0%" });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setPosition({ x: `${x}px`, y: `${y}px` });
  };
  const buttonVariants: Record<"default" | "outline", string> = {
    default: " ",
    // " after:absolute after:top-0 after:left-[0px] after:w-[calc(100%_+_5px)] after:h-full after:bg-button-linear before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-button-linear-revert after:-translate-x-full hover:after:translate-x-0 hover:before:translate-x-full after:transition-all after:duration-300 after:ease-linear before:transition-all before:duration-300 before:ease-linear after:!-z-10  before:!-z-10 border border-solid border-transparent"
    outline:
      "hover:border-transparent border border-solid border-alabaster after:!-z-10 v-outline",
  };

  return (
    <button
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPosition({ x: "0", y: "0" })}
      type={type}
      className={`font-medium text-base leading-121 montserrat py-[15.53px] px-8 rounded-md transition-all duration-300 ease-linear relative text-alabaster overflow-hidden group-button bg-transparent group  
      ${className} ${buttonVariants[variant]}`}>
      <span
        className={`inline-block  h-full w-full top-0 left-0 rounded-md absolute -z-10 bg-skyblue ${
          variant === "outline" && " opacity-0 group-hover:opacity-70"
        }`}
      />

      <span
        className={`inline-block  h-full w-full top-0 left-0 rounded-md absolute bg-btn-linear-p -z-10 group-hover:rounded-full transition-all duration-100 ease-linear move-position group-hover:blur-lg group-hover:bg-[#DF2BFF] group-hover:-top-6 group-hover:-left-6 group-hover:!w-16 group-hover:!h-16 ${
          variant === "outline" && " opacity-0 group-hover:opacity-80"
        }`}
        style={{
          transform: `translate(${position.x}, ${position.y}) `,
        }}
      />

      {children}
    </button>
  );
};

export default Cta;

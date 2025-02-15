import React, { ReactNode } from "react";

interface CtaProps {
  children: ReactNode;
  className?: String;
  type?: "button" | "reset" | "reset";
}

const Cta: React.FC<CtaProps> = ({
  children,
  className = "",
  type = "button",
}) => {
  const buttonVariants = {
    default: "",
  };
  return (
    <button
      type={type}
      className={`font-medium text-base leading-121 text-alabaster border border-solid border-alabaster py-4 px-8 ${className}`}>
      {children}
    </button>
  );
};

export default Cta;

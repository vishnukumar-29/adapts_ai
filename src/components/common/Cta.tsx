import React, { ReactNode } from "react";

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
  const buttonVariants: Record<"default" | "outline", string> = {
    // 🔹 Define explicit type
    default:
      " after:absolute after:top-0 after:left-[0.5px] after:w-full after:h-full after:bg-button-linear before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-button-linear-revert after:-translate-x-full hover:after:translate-x-0 hover:before:translate-x-full after:transition-all after:duration-300 after:ease-linear before:transition-all before:duration-300 before:ease-linear ",
    outline:
      "after:absolute after:top-0 after:left-0 after:h-full after:w-full after:bg-button-linear after:transition-all after:duration-300 after:ease-linear after:opacity-0 hover:after:opacity-50 hover:border-transparent hover:bg-white/80 border border-solid border-alabaster",
  };

  return (
    <button
      type={type}
      className={`font-medium text-base leading-121 montserrat py-4 px-8 rounded-md transition-all duration-300 ease-linear relative text-alabaster overflow-hidden
      ${className} ${buttonVariants[variant]}
      
      `}>
      <span className="relative z-10"> {children}</span>
    </button>
  );
};

export default Cta;

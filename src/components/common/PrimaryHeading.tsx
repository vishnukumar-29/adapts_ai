import React, { ReactNode } from "react";
import Icons from "./Icons";

interface PrimaryHeadingProps {
  children: ReactNode;
  className?: String;
}

const PrimaryHeading: React.FC<PrimaryHeadingProps> = ({
  children,
  className = "",
}) => {
  return (
    <h1
      className={`text-white montserrat font-semibold text-custom-2xl md:text-custom-xl text-center leading-121 mb-4 ${className}`}>
      {children}
    </h1>
  );
};

export default PrimaryHeading;

import React, { ReactNode } from "react";

interface HeadingProps {
  children: ReactNode;
  className?: String;
}

const Heading: React.FC<HeadingProps> = ({ children, className = "" }) => {
  return (
    <h2
      className={`common-heading font-medium text-custom-1xl md:text-4xl lg:text-custom-4xl !leading-121 text-center font-montserrat ${className}`}
    >
      {children}
    </h2>
  );
};

export default Heading;

import React, { ReactNode } from "react";
import Icons from "./Icons";

interface HeadingBoxProps {
  children: ReactNode;
  className?: String;
}

const HeadingBox: React.FC<HeadingBoxProps> = ({
  children,
  className = "",
}) => {
  return (
    <span
      className={`border-gradient-heading  inline-block pl-2 pe-2 max-sm:my-1 sm:pe-1  mx-1 relative ${className}`}>
      {" "}
      <Icons
        className="absolute z-50 top-0 left-0 -translate-y-1/2 -translate-x-1/2"
        icon="headingBoxElapses"
      />
      <Icons
        className="absolute z-50 top-0 right-0 -translate-y-1/2 translate-x-1/2"
        icon="headingBoxElapses"
      />
      <Icons
        className="absolute z-50 bottom-0 left-0 translate-y-1/2 -translate-x-1/2"
        icon="headingBoxElapses"
      />
      <Icons
        className="absolute z-50 bottom-0 right-0 translate-y-1/2 translate-x-1/2"
        icon="headingBoxElapses"
      />
      <span className="inline-block text-gradient relative">{children}</span>
    </span>
  );
};

export default HeadingBox;

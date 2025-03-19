import React, { ReactNode } from "react";
import Icons from "./Icons";

interface HeadingBoxProps {
  children: ReactNode;
  className?: string;
}

const HeadingBox: React.FC<HeadingBoxProps> = ({
  children,
  className = "",
}) => {
  return (
    <span
      className={`relative inline-block max-lg:mt-2 pl-2 max-sm:pr-2 pr-[10px] max-sm:my-1 mx-1 ${className}`}
    >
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

      <span className="absolute inset-0 border-[2px] border-transparent animate-gradient-border rounded-md pointer-events-none" />
    </span>
  );
};

export default HeadingBox;


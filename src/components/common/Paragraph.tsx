import React, { ReactNode } from "react";

interface ParagraphProps {
  children: ReactNode;
  className?: String;
}

const Paragraph: React.FC<ParagraphProps> = ({ children, className = "" }) => {
  return (
    <h2
      className={`text-sm sm:text-base font-normal leading-normal text-alabaster text-opacity-90 ${className}`}>
      {children}
    </h2>
  );
};

export default Paragraph;

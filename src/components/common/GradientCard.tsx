import React, { ReactNode } from "react";
import Paragraph from "./Paragraph";

interface GradientCardProps {
  children: ReactNode;
  className?: String;
}

const GradientCard: React.FC<GradientCardProps> = ({
  children,
  className = "",
}) => {
  return (
    <div
      className={`px-6 lg:px-8 py-4 w-full lg:py-[22px] relative border-gradient-color animate-button-border  rounded-[99px] after:!rounded-[99px] ${className}`}
    >
      <Paragraph className="!text-white px-6 lg:!px-0 lg:!py-0 py-4 text-center max-sm:max-w-[360px] !text-opacity-100 ">
        {children}
      </Paragraph>
    </div>
  );
};

export default GradientCard;

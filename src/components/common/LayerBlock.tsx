import React, { ReactNode } from "react";

interface LayerBlockProps {
  trigger: boolean;
  onClick: any;
  className?: string;
}

const LayerBlock: React.FC<LayerBlockProps> = ({
  onClick,
  trigger,
  className = "",
}) => {
  return (
    <div
      className={`${className} fixed top-0 left-0 h-full w-full bg-black/10 backdrop-blur-sm transition-all duration-300 ease-linear
             ${!trigger && "!pointer-events-none !opacity-0"}
           `}
      onClick={() => {
        onClick();
      }}
    />
  );
};

export default LayerBlock;

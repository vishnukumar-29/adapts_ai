import React, { ReactNode } from "react";
interface BadgeProps {
  children: ReactNode;
  className?: String;
  size?: number;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  className = "",
  size = 157,
}) => {
  return (
    <div
      style={{ width: `${size}px` }}
      className={`py-1.5 px-3 rounded-[100px] relative border-gradient-color after:!rounded-[100px] mx-auto text-center ${className}`}>
      <h2 className="uppercase">{children}</h2>
    </div>
  );
};

export default Badge;

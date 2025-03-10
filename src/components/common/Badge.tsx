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
      className={`py-1.5 px-3 rounded-[100px] relative border-gradient-heading bg-white/5 after:!rounded-[100px] mx-auto text-center text-[10px] sm:text-xs md:text-sm !bg-onyx ${className}`}
    >
      <h2 className="uppercase inline-block">{children}</h2>
    </div>
  );
};

export default Badge;

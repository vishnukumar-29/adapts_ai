"use client";

import React, { ReactNode } from "react";

interface GradientCardProps {
  children: ReactNode;
  className?: string;
  isActive?: boolean; // Active card check
}

const GradientCard: React.FC<GradientCardProps> = ({
  children,
  className = "",
  isActive = false,
}) => {
  return (
    <div className={`relative rounded-[99px] overflow-hidden ${className}`}>
      {isActive ? (
        <div className="gradient-border">
          <div className="card-content">{children}</div>
        </div>
      ) : (
        <div className="border border-[#4e8cff] rounded-[99px]">
          <div className="card-content">{children}</div>
        </div>
      )}
    </div>
  );
};

export default GradientCard;

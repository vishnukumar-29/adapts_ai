import React from "react";
type ICONS_PROPS = {
  icon?: any;
  className?: any;
  active?: boolean;
};
const Icons = ({ icon, className, active, ...props }: ICONS_PROPS) => {
  const iconsList: any = {
    "vertical-star": (
      <svg
        width="68"
        height="68"
        viewBox="0 0 68 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          opacity="0.6"
          d="M33.61 0L35.676 7.20999C39.047 18.976 48.245 28.173 60.011 31.544L67.22 33.61L60.01 35.676C48.244 39.047 39.047 48.244 35.676 60.01L33.61 67.22L31.544 60.01C28.173 48.244 18.976 39.047 7.20999 35.676L0 33.61L7.209 31.544C18.975 28.173 28.172 18.975 31.544 7.20999L33.61 0Z"
          fill="#EF5B24"
        />
      </svg>
    ),
  };

  return icon && iconsList[icon];
};

export default Icons;

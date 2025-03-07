import React from "react";
import TableContent from "./TableContent";
import Content from "./Content";

const AllContent = () => {
  return (
    <div className="pt-2 sm:pt-10 pb-[100px] md:pb-[100px] lg:pb-[140px] px-6 md:px-10">
      <div className="container px-0 max-w-[1140px]">
        <div className="flex lg:flex-row flex-col-reverse gap-8 justify-between">
          <div className=" sticky top-0">
            <TableContent />
          </div>
          <Content />
        </div>
      </div>
    </div>
  );
};

export default AllContent;

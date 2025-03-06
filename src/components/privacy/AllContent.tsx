import React from "react";
import TableContent from "./TableContent";
import Content from "./Content";

const AllContent = () => {
  return (
    <div className="pt-20">
      <div className="container xl:px-0 px-3 max-w-[1140px]">
        <div className="flex gap-8 justify-between">
              <TableContent />
            <Content/>
        </div>
      </div>
    </div>
  );
};

export default AllContent;

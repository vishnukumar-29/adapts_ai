import { PRIVACY_TABLE_LIST } from "@/utils/helper";
import Link from "next/link";
import React from "react";
interface PrivacyTableItem {
  path: string;
  title: string;
}

const TableContent = () => {
  return (
    <div className="sticky lg:min-w-[369px] w-full top-[50px] h-fit">
      <h3 className="font-bold max-w-[369px] text-2xl text-white !leading-121 font-montserrat">
        Table of content
      </h3>
      <ul className="flex flex-col max-w-[369px] w-full gap-4 pt-6">
        <li className="font-medium max-w-[350px] pl-2.5 pr-1 text-base !leading-121 relative after:h-[19px] after:bg-off-blue-text after:left-0 after:absolute after:w-[1px] text-off-blue-text font-montserrat">
          Summary of key points
        </li>
        {PRIVACY_TABLE_LIST.map((data: PrivacyTableItem, index: number) => (
          <li
            key={index}
            className="font-medium capitalize cursor-pointer max-w-[350px] pl-2.5 pr-1 text-sm sm:text-base !leading-121 text-white font-montserrat"
          >
            <Link className="capitalize" href={data.path}>
              {data.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TableContent;

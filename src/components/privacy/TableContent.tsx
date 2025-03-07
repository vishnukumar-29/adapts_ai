import { PRIVACY_TABLE_LIST } from '@/utils/helper'
import React from 'react'

const TableContent = () => {
  return (
    <div className="sticky lg:min-w-[369px] w-full top-[50px] h-fit">
      <h3 className="font-bold max-w-[369px] text-2xl text-white !leading-121 font-Montserrat">
        Table of content
      </h3>
      <ul className="flex flex-col max-w-[369px] w-full gap-4 pt-6">
        <li className="font-medium max-w-[350px] pl-2.5 pr-1 text-base !leading-121 relative after:h-[19px] after:bg-off-blue-text after:left-0 after:absolute after:w-[1px] text-off-blue-text font-Montserrat">
          Summary of key points
        </li>
        {PRIVACY_TABLE_LIST.map((data: string, index) => (
          <li
            key={index}
            className="font-medium max-w-[350px] pl-2.5 pr-1 text-sm sm:text-base !leading-121 text-white font-Montserrat"
          >
            {data}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TableContent

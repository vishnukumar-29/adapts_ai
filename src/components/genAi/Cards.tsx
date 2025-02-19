import CustomCards from '@/components/common/CustomCards'
import { GENAI_CARD_DATA } from '@/utils/helper'
import React from 'react'

const Cards = () => {
  return (
    <div className="relative z-30 xl:pt-[140px] md:pt-[120px] pt-[100px]">
      <CustomCards data={GENAI_CARD_DATA} />
      <div className="!w-[199px] blur-[160px] h-[199px] bg-button-linear-revert absolute -top-20 z-10 !left-[-100px] pointer-events-none"></div>
      <div className="w-[199px] blur-[145px] h-[199px] bg-button-linear-revert absolute bottom-24 z-10 -left-[100px] pointer-events-none"></div>
    </div>
  )
}

export default Cards

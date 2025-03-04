import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Paragraph from './Paragraph'
import { NAV_MENU_LIST } from '@/utils/helper'

const NavMenu = () => {
  return (
    <div className='xl:min-h-[46vh] max-xl:py-10 max-sm:py-4 max-xl:min-w-[455px] max-[450px]:min-w-[300px] w-full max-w-[836px] flex bg-black justify-center items-center'>
          <div className="container max-w-[684px] xl:px-0">
              <div className='border-gradient-nav-menu shadow-menu-items rounded-xl xl:px-10 sm:p-8 p-4 xl:py-[30px] relative'>
                   <div className='xl:flex'>
                       <div className='xl:max-w-[229px] max-xl:border-b border-white max-xl:mb-6 max-xl:pb-6 w-full'>
                           <Link href="/">
                                     <Image
                                       width={228}
                                       height={42}
                                       sizes="100vh"
                                       quality={100}
                                       src="/assets/images/svg/page-logo.svg"
                                       alt="page logo"
                                       className="max-md:w-[109px]"
                                     />
                                             </Link>
                                             <Paragraph className="xl:max-w-[227px] !text-start mt-4">A GenAI platform for simplifying software maintenance and modernization meeting industry quality standards.  </Paragraph>
                      </div>
                      <div className='h-[200px] xl:block hidden mx-8 bg-white w-[1px]'></div>
                      <div className='flex flex-col gap-4'>
                          {NAV_MENU_LIST.map((data, index) => (
                              <Link href={data.url} key={index} className='flex gap-3'>
                              <div className='flex justify-center items-center bg-nav-menu-icon rounded-full min-w-10 h-10 lg:min-w-[54px] lg:h-[54px] size-10 lg:size-[54px]'>
                                  <Image src={data.image} alt={data.title} className='lg:size-6 size-4' height={24} width={24}/>
                              </div>
                              <div>
                                      <p className='font-bold mb-1 !text-start lg:text-xl text-base text-white !leading-normal'>{data.title}</p>
                                      <Paragraph className="!text-xs !text-start !leading-normal">{data.description}</Paragraph>
                              </div>
                          </Link>
                          ))}
                          
                      </div>
                   </div>
              </div>
      </div>
    </div>
  )
}

export default NavMenu

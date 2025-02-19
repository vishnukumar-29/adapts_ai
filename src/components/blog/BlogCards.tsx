"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import Paragraph from '../common/Paragraph'
import { BLOGS_CARDS_DATA_LIST } from '@/utils/helper'
import Cta from '../common/Cta'
import Heading from '../common/Heading'

const BlogCards = () => {
    const [email, setEmail] = useState<string>("");
    const [error, setError] = useState<string>("");
  
    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(e.target.value);
    };
  
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
  
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
      if (!email) {
        setError("Email is required");
      } else if (!emailRegex.test(email)) {
        setError("Please enter a valid email address");
      } else {
        setError("");
        alert("Form submitted!");
        setEmail("");
      }
    };
  return (
    <div className='container max-w-[1140px] xl:mx-auto mx-auto'>
      <div className='grid lg:gap-10 gap-4 lg:grid-cols-3 sm:grid-cols-2 '>
        {BLOGS_CARDS_DATA_LIST.map((data, index) => (
           <div key={index} className='rounded-xl lg:max-w-[353px] max-w-[450px] flex flex-col items-center w-full border-2 min-h-[417px] h-full py-[22px] max-lg:mx-auto pl-5 pr-[18px] bg-off-blue-300 border-off-blue-200'>
          <Image src={data.images} alt={data.title} width={315} height={211} className='lg:max-w-[315px] max-w-[400px] h-[211px] object-cover rounded-[6px] w-full'/>
            <p className='lg:text-xl text-base my-4 lg:text-start text-center font-Poppins font-semibold text-white !leading-normal'>{data.title}</p>
          <div className='flex lg:mr-auto items-center gap-3'>
              <Image className='w-[47px] h-[47px] rounded-full' width={47} height={47} alt={data.authorName} src={data.authorImg} />
            <div>
              <Paragraph className="font-semibold">{data.authorName}</Paragraph>
              <Paragraph className="mt-0.5">{data.date} </Paragraph>
            </div>
          </div>
        </div>
        ))}
      </div>
       <div className='flex justify-center'>
         <Cta className='!max-w-[160px] mt-8'>View More</Cta>
      </div>
      {/* ====== NEWSLETTER ======= */}
     <Heading className="lg:mt-[140px] mt-20 lg:mb-[42px] mb-6 text-alabaster">
        Signup for AdaptsAI  <br /> <span>Newsletter</span>{" "}
      </Heading>
        <form
            onSubmit={handleSubmit}
            className="md:mt-10 mt-8 max-w-[496px] mx-auto flex flex-col sm:flex-row items-start justify-center gap-4 sm:gap-6"
          >
            <div className="relative w-full sm:w-2/3">
              <input required
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={handleEmailChange}
                className="px-4 py-[13px] w-full bg-baltic-sea lg:max-w-[324px] placeholder-white border-white border max-sm:text-sm max-sm:placeholder:text-center max-sm:placeholder:!text-sm text-white rounded-md focus:outline-none"
              />
              {error && (
                <p className="text-red text-sm mt-4 text-left absolute -bottom-1 left-1 z-50 translate-y-full">
                  {error}
                </p>
              )}
            </div>
            <Cta type="submit" className="w-full max-sm:mt-3 text-nowrap max-sm:!text-sm sm:w-[145px]">
             Subscribe 
            </Cta>
          </form>
    </div>
  )
}

export default BlogCards
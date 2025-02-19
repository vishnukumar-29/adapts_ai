"use client"
import React, { useState } from 'react'
import Heading from '../common/Heading'
import Cta from '../common/Cta'

const Newsletter = () => {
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
      <div className='px-5 relative'>
            <div className="absolute bg-ellipse rounded-full size-[140px] md:size-[199px] opacity-70 blur-[110px] left-0 bottom-0 pointer-events-none"></div>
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

export default Newsletter
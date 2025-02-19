"use client";
import Image from "next/image";
import React, { useState } from "react";
import Paragraph from "../common/Paragraph";
import { BLOGS_CARDS_DATA_LIST } from "@/utils/helper";
import Cta from "../common/Cta";
import Heading from "../common/Heading";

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
    <div className="relative">
      <div className="absolute bg-ellipse rounded-full size-[140px] md:size-[199px] opacity-50 lg:opacity-70 blur-[110px] right-0 bottom-40 pointer-events-none"></div>
      <div className="container max-w-[1140px] mx-auto relative z-10">
        <div className="grid lg:gap-10 gap-4 lg:grid-cols-3 sm:grid-cols-2 ">
          {BLOGS_CARDS_DATA_LIST.map((data, index) => (
            <div
              key={index}
              className="rounded-xl lg:max-w-[353px] max-w-[450px] flex flex-col items-center w-full border-2 min-h-[417px] h-full py-[22px] max-lg:mx-auto pl-5 pr-[18px] bg-off-blue-300 border-off-blue-200"
            >
              <Image
                src={data.images}
                alt={data.title}
                width={315}
                height={211}
                className="lg:max-w-[315px] max-w-[400px] h-[211px] object-cover rounded-[6px] w-full"
              />
              <p className="lg:text-xl text-base my-4 lg:text-start text-center font-Poppins font-semibold text-white !leading-normal">
                {data.title}
              </p>
              <div className="flex lg:mr-auto items-center gap-3">
                <Image
                  className="w-[47px] h-[47px] rounded-full"
                  width={47}
                  height={47}
                  alt={data.authorName}
                  src={data.authorImg}
                />
                <div>
                  <Paragraph className="font-semibold">
                    {data.authorName}
                  </Paragraph>
                  <Paragraph className="mt-0.5">{data.date} </Paragraph>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <Cta className="!max-w-[160px] mt-8">View More</Cta>
        </div>
      </div>
    </div>
  );
};

export default BlogCards;

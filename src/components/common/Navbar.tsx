import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  const NAV_LINKS = ["Enterprise", "Pricing", "Company", "Blog", "Contact"];
  return (
    <div className="py-7 px-6 border-gradient-white relative after:bg-main-linear max-w-[1188px] mx-auto text-alabaster flex justify-between w-full">
      <Link href="/">
        <Image
          width={228}
          height={42}
          sizes="100vh"
          quality={100}
          src="/assets/images/svg/page-logo.svg"
          alt="page logo"
        />
      </Link>
      <div className="flex items-center gap-4">
        <button className="flex items-center gap-x-1 font-normal leading-normal text-base">
          The Platform{" "}
          <Image
            width={8.3}
            height={3}
            sizes="100vh"
            quality={100}
            src="/assets/images/svg/arrow-drop.svg"
            alt="page logo"
          />
        </button>
        {NAV_LINKS.map((obj, index) => (
          <Link
            key={index}
            href="/"
            className=" font-normal leading-normal text-base">
            {obj}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Navbar;

import React from "react";
import Paragraph from "../common/Paragraph";
import Link from "next/link";
import { PRIVACY_INFORMATION_DATA, PRIVACY_PROCESS_DATA, PRIVACY_SUMMARY_POINTS_LIST } from "@/utils/helper";

const Content = () => {
  return (
    <div className="max-w-[708px] ">
      <p className="font-normal md:text-xl text-lg text-start !leading-150 font-Poppins text-white">
        Last updated: <span className="text-light-white">6/09/2024</span>
      </p>
      <Paragraph className="max-w-[708px] mt-4">
        This privacy notice for VerifyAI Inc (doing business as Adapts AI),
        describes how and why we might collect, store, use, and/or share
        ("process") your information when you use our services ("Services"),
        such as when you:\
      </Paragraph>
      <ul className="mt-6">
        <li className="list-disc font-normal sm:text-base text-sm !leading-normal font-Poppins ml-4 text-light-white">
          Visit our website at 
          <Link className="text-off-blue-text" href="#">
            adapts.ai,
          </Link>{" "}
          or any website of ours that links to this privacy notice
        </li>
        <li className="list-disc font-normal sm:text-base text-sm !leading-normal font-Poppins ml-4 text-light-white">
          Engage with us in other related ways, including any sales, marketing,
          or events
        </li>
      </ul>
      <p className="pt-4 font-normal sm:text-base text-light-white text-sm !leading-normal font-Poppins">
        Questions or concerns? Reading this privacy notice will help you
        understand your privacy rights and choices. If you do not agree with our
        policies and practices, please do not use our Services. If you still
        have any questions or concerns, please contact us at{" "}
        <span className="text-off-blue-text">inquiries@adapts.ai</span>.
      </p>
      <div className="">
        <h3 className="font-bold mt-10 max-w-[626px] text-2xl text-white !leading-121 font-Montserrat">
          Summary of key points
        </h3>
        <p className="sm:text-base text-sm font-normal max-w-[626px] !leading-normal my-4 font-Poppins text-light-white">
          This summary provides key points from our privacy notice, but you can
          find out more details about any of these topics by clicking the link
          following each key point or by using our table of contents below to
          find the section you are looking for.
        </p>
        <ul className="flex flex-col gap-4">
          {PRIVACY_SUMMARY_POINTS_LIST.map((data, index) => (
            <li
              key={index} 
              className="font-Poppins ml-6 list-disc font-semibold !leading-normal sm:text-base text-sm text-light-white"
            >
              {data.question}{" "}
              {index === 6 && (
                <span className="font-normal">{data.firstText}</span>
              )}{" "}
              {index === 6 && (
                <span className="text-off-blue-text font-normal">
                  {data.blueText}
                </span>
              )}
              <span className="font-normal">{data.answer}</span>{" "}
              <span className={`text-off-blue-text ${index === 6 && "hidden"}`}>
                {data.blueText}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-base font-Poppins mt-8 text-light-white !leading-121">
        Want to learn more about what we do with any information we collect?
        Review the privacy notice in full.
      </p>
      <div className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-Montserrat">
          1. What Information do we collet?
        </h3>
        <p className="font-bold text-lg sm:text-xl mt-4 sm:mt-8 text-white !leading-121 font-Montserrat">
          Personal information you disclose to us
        </p>
        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> We collect personal
          information that you provide to us.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal text-light-white">
          We collect personal information that you voluntarily provide to us
          when you register on the Services, express an interest in obtaining
          information about us or our products and Services, when you
          participate in activities on the Services, or otherwise when you
          contact us.
        </p>
        <ul className="pb-6">
          {PRIVACY_INFORMATION_DATA.map((data: string, index) => (
            <li
              key={index}
              className="sm:text-base list-disc ml-6 text-sm font-normal font-Poppins text-light-white !leading-normal"
            >
              {data}
            </li>
          ))}
        </ul>
        <p className="font-bold text-xl mb-2.5 text-white !leading-121 font-Montserrat">
          Sensitive Information
        </p>
        <p className="sm:text-base text-sm !leading-normal text-light-white font-Poppins font-normal">
          We do not process sensitive information.
        </p>
      </div>
      <div className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-Montserrat">
          2. HOW DO WE PROCESS YOUR INFORMATION?
        </h3>
        <p className="font-bold text-lg sm:text-xl mt-4 sm:mt-8 text-white !leading-121 font-Montserrat">
          Personal information you disclose to us
        </p>
        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> We process your
          information to provide, improve, and administer our Services,
          communicate with you, for security and fraud prevention, and to comply
          with law. We may also process your information for other purposes with
          your consent
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          We process your personal information for a variety of reasons,
          depending on how you interact with our Services, including:.
        </p>
        <ul className="pb-6">
          {PRIVACY_PROCESS_DATA.map((data: string, index) => (
            <li
              key={index}
              className="sm:text-base list-disc ml-6 text-sm font-normal font-Poppins text-light-white !leading-normal"
            >
              {data}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Content;

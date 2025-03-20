import React from "react";
import Paragraph from "../common/Paragraph";
import Link from "next/link";
import {
  PRIVACY_INFORMATION_DATA,
  PRIVACY_PROCESS_DATA,
  PRIVACY_SUMMARY_POINTS_LIST,
  PRIVACY_PERSONAL_DATA,
  WITH_WHOM_PERSONAL_DATA,
} from "@/utils/helper";

interface PrivacySummaryPoint {
  question: string;
  firstText?: string;
  link?: string;
  blueText?: string;
  answer: string;
}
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
          <Link
            className="text-off-blue-text"
            target="blank"
            href="https://adapts.ai/"
          >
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
        <Link href="mailto:inquiries@adapts.ai" className="text-off-blue-text">
          inquiries@adapts.ai
        </Link>
        .
      </p>
      <div className="">
        <h3 className="font-bold mt-10 max-w-[626px] text-2xl text-white !leading-121 font-montserrat">
          Summary of key points
        </h3>
        <p className="sm:text-base text-sm font-normal max-w-[626px] !leading-normal my-4 font-Poppins text-light-white">
          This summary provides key points from our privacy notice, but you can
          find out more details about any of these topics by clicking the link
          following each key point or by using our 
          <Link
            target="blank"
            className="text-off-blue-text"
            href="https://adapts.ai/privacy-policy#toc"
          >
            table of contents
          </Link>{" "}
           below to find the section you are looking for.
        </p>
        <ul className="flex flex-col gap-4">
          {PRIVACY_SUMMARY_POINTS_LIST.map(
            (data: PrivacySummaryPoint, index) => (
              <li
                key={index}
                className="font-Poppins ml-6 list-disc font-semibold !leading-normal sm:text-base text-sm text-light-white"
              >
                {data.question}{" "}
                {index === 6 && (
                  <span className="font-normal">{data.firstText}</span>
                )}{" "}
                {index === 6 && data.link && (
                  <Link
                    href={data.link}
                    target="blank"
                    className="!text-off-blue-text cursor-pointer font-normal"
                  >
                    submitting a data subject access request,
                  </Link>
                )}
                <span className="font-normal">{data.answer}</span>{" "}
                {data.link && (
                  <Link
                    target="blank"
                    href={data.link}
                    className={`text-off-blue-text ${
                      index === 6 ? "hidden" : ""
                    }`}
                  >
                    {data.blueText}
                  </Link>
                )}
              </li>
            )
          )}
        </ul>
      </div>
      <p className="text-base font-Poppins mt-8 text-light-white !leading-121">
        Want to learn more about what we do with any information we collect?
        Review the privacy notice in full.
      </p>
      <div id="information" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          1. What Information do we collet?
        </h3>
        <p className="font-bold text-lg sm:text-xl mt-4 sm:mt-8 text-white !leading-121 font-montserrat">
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
        <p className="font-bold text-xl mb-2.5 text-white !leading-121 font-montserrat">
          Sensitive Information
        </p>
        <p className="sm:text-base text-sm !leading-normal text-light-white font-Poppins font-normal">
          We do not process sensitive information.
        </p>
      </div>
      <div id="process" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          2. HOW DO WE PROCESS YOUR INFORMATION?
        </h3>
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
      <div id="legal" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          3. WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR PERSONAL
          INFORMATION?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> We only process your
          personal information when we believe it is necessary and we have a
          valid legal reason (i.e., legal basis) to do so under applicable law,
          like with your consent, to comply with laws, to provide you with
          services to enter into or fulfill our contractual obligations, to
          protect your rights, or to fulfill our legitimate business interests.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          If you are located in the EU or UK, this section applies to you.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal text-light-white">
          The General Data Protection Regulation (GDPR) and UK GDPR require us
          to explain the valid legal bases we rely on in order to process your
          personal information. As such, we may rely on the following legal
          bases to process your personal information:
        </p>
        <ul className="pb-6">
          {PRIVACY_PERSONAL_DATA.map((data: string, index) => {
            const boldText = data.split(".")[0] + ".";
            const remainingText = data.slice(boldText.length).trim();

            return (
              <li
                key={index}
                className="sm:text-base list-disc ml-6 text-sm font-normal font-Poppins text-light-white !leading-normal"
              >
                <span className="font-bold">{boldText}</span> {remainingText}
              </li>
            );
          })}
        </ul>
      </div>
      <div id="when" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          4. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> We may share information
          in specific situations described in this section and/or with the
          following third parties.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          We may need to share your personal information in the following
          situations:
        </p>
        <ul className="pb-6">
          {WITH_WHOM_PERSONAL_DATA.map((data: string, index) => {
            const boldText = data.split(".")[0] + ".";
            const remainingText = data.slice(boldText.length).trim();

            return (
              <li
                key={index}
                className="sm:text-base list-disc ml-6 text-sm font-normal font-Poppins text-light-white !leading-normal"
              >
                <span className="font-bold">{boldText} </span> {remainingText}
              </li>
            );
          })}
        </ul>
      </div>
      <div id="transfer" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          5. IS YOUR INFORMATION TRANSFERRED INTERNATIONALLY?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> We may transfer, store,
          and process your information in countries other than your own.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          Our servers are located in the United States. If you are accessing our
          Services from outside the United States, please be aware that your
          information may be transferred to, stored, and processed by us in our
          facilities and by those third parties with whom we may share your
          personal information (see "
          <Link
            target="blank"
            href="https://adapts.ai/privacy-policy#whoshare"
            className="text-off-blue-text font-normal"
          >
            WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
          </Link>
          " above), in the United States, and other countries.
        </p>
      </div>
      <div id="long" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          6. HOW LONG DO WE KEEP YOUR INFORMATION?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> We keep your information
          for as long as necessary to fulfill the purposes outlined in this
          privacy notice unless otherwise required by law.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          We will only keep your personal information for as long as it is
          necessary for the purposes set out in this privacy notice, unless a
          longer retention period is required or permitted by law (such as tax,
          accounting, or other legal requirements). No purpose in this notice
          will require us keeping your personal information for longer than the
          period of time in which users have an account with us.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal text-light-white">
          When we have no ongoing legitimate business need to process your
          personal information, we will either delete or anonymize such
          information, or, if this is not possible (for example, because your
          personal information has been stored in backup archives), then we will
          securely store your personal information and isolate it from any
          further processing until deletion is possible.
        </p>
      </div>
      <div id="keep" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          7. HOW DO WE KEEP YOUR INFORMATION SAFE?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white"> In Short:</span> We aim to protect your
          personal information through a system of organizational and technical
          security measures.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          We have implemented appropriate technical and organizational security
          measures designed to protect the security of any personal information
          we process. However, despite our safeguards and efforts to secure your
          information, no electronic transmission over the Internet or
          information storage technology can be guaranteed to be 100% secure, so
          we cannot promise or guarantee that hackers, cybercriminals, or other
          unauthorized third parties will not be able to defeat our security and
          improperly collect, access, steal, or modify your information.
          Although we will do our best to protect your personal information,
          transmission of personal information to and from our Services is at
          your own risk. You should only access the Services within a secure
          environment.
        </p>
      </div>
      <div id="safe" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          7. HOW DO WE KEEP YOUR INFORMATION SAFE?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white"> In Short:</span> We aim to protect your
          personal information through a system of organizational and technical
          security measures.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          We have implemented appropriate technical and organizational security
          measures designed to protect the security of any personal information
          we process. However, despite our safeguards and efforts to secure your
          information, no electronic transmission over the Internet or
          information storage technology can be guaranteed to be 100% secure, so
          we cannot promise or guarantee that hackers, cybercriminals, or other
          unauthorized third parties will not be able to defeat our security and
          improperly collect, access, steal, or modify your information.
          Although we will do our best to protect your personal information,
          transmission of personal information to and from our Services is at
          your own risk. You should only access the Services within a secure
          environment.
        </p>
      </div>
      <div id="collect" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          8. DO WE COLLECT INFORMATION FROM MINORS?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short: </span> We do not knowingly
          collect data from or market to children under 18 years of age.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          We do not knowingly solicit data from or market to children under 18
          years of age. By using the Services, you represent that you are at
          least 18 or that you are the parent or guardian of such a minor and
          consent to such minor dependent’s use of the Services. If we learn
          that personal information from users less than 18 years of age has
          been collected, we will deactivate the account and take reasonable
          measures to promptly delete such data from our records. If you become
          aware of any data we may have collected from children under age 18,
          please contact us at{" "}
          <Link
            href="mailto:inquiries@adapts.ai"
            className="text-off-blue-text font-normal"
          >
            inquiries@adapts.ai
          </Link>
          .
        </p>
      </div>
      <div id="privacy-right" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          9. WHAT ARE YOUR PRIVACY RIGHTS?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> You may review, change,
          or terminate your account at any time.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          If you are located in the EEA or UK and you believe we are unlawfully
          processing your personal information, you also have the right to
          complain to your local data protection supervisory authority. You can
          find their contact details here:
          <Link
            target="blank"
            href="https://ec.europa.eu/newsroom/article29/items/612080"
            className="text-off-blue-text font-normal"
          >
            &nbsp;
            https://ec.europa.eu/justice/data-protection/bodies/authorities/index_en.htm
          </Link>
          .
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal text-light-white">
          If you are located in Switzerland, the contact details for the data
          protection authorities are available here:
          <Link
            target="blank"
            href="https://www.edoeb.admin.ch/en"
            className="text-off-blue-text font-normal"
          >
            &nbsp; https://www.edoeb.admin.ch/edoeb/en/home.html
          </Link>
          .
        </p>
      </div>
      <div id="control" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          10. CONTROLS FOR DO-NOT-TRACK FEATURES
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          Most web browsers and some mobile operating systems and mobile
          applications include a Do-Not-Track ("DNT") feature or setting you can
          activate to signal your privacy preference not to have data about your
          online browsing activities monitored and collected. No uniform
          technology standard for recognizing and implementing DNT signals has
          been finalized. As such, we do not currently respond to DNT browser
          signals or any other mechanism that automatically communicates your
          choice not to be tracked online. If a standard for online tracking is
          adopted that we must follow in the future, we will inform you about
          that practice in a revised version of this privacy notice.
        </p>
      </div>
      <div id="right" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          11. DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> Yes, if you are a
          resident of California, you are granted specific rights regarding
          access to your personal information.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          California Civil Code Section 1798.83, also known as the "Shine The
          Light" law, permits our users who are California residents to request
          and obtain from us, once a year and free of charge, information about
          categories of personal information (if any) we disclosed to third
          parties for direct marketing purposes and the names and addresses of
          all third parties with which we shared personal information in the
          immediately preceding calendar year. If you are a California resident
          and would like to make such a request, please submit your request in
          writing to us using the contact information provided below.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal text-light-white">
          If you are under 18 years of age, reside in California, and have a
          registered account with the Services, you have the right to request
          removal of unwanted data that you publicly post on the Services. To
          request removal of such data, please contact us using the contact
          information provided below, and include the email address associated
          with your account and a statement that you reside in California. We
          will make sure the data is not publicly displayed on the Services, but
          please be aware that the data may not be completely or comprehensively
          removed from all our systems (e.g., backups, etc.).
        </p>
      </div>
      <div id="update" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          12. DO WE MAKE UPDATES TO THIS NOTICE?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> Yes, we will update this
          notice as necessary to stay compliant with relevant laws.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          We may update this privacy notice from time to time. The updated
          version will be indicated by an updated "Revised" date and the updated
          version will be effective as soon as it is accessible. If we make
          material changes to this privacy notice, we may notify you either by
          prominently posting a notice of such changes or by directly sending
          you a notification. We encourage you to review this privacy notice
          frequently to be informed of how we are protecting your information.
        </p>
      </div>
      <div id="notice" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          13. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
        </h3>

        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          <span className="text-white">In Short:</span> Yes, we will update this
          notice as necessary to stay compliant with relevant laws.
        </p>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          If you have questions or comments about this notice, you may email us
          at{" "}
          <Link
            href="mailto:inquiries@adapts.ai"
            className="text-off-blue-text font-normal"
          >
            inquiries@adapts.ai
          </Link>
          . or by post to:
        </p>
        <p className="sm:text-base text-sm pt-4 font-Poppins font-normal text-light-white">
          VerifyAI Inc <br /> 1234 AI Street <br /> Innovation City, CA 12345{" "}
          <br />
          United States
        </p>
      </div>
      <div id="review" className="pt-10">
        <h3 className="font-bold text-xl sm:text-2xl text-white !leading-121 font-montserrat">
          14. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM
          YOU?
        </h3>
        <p className="sm:text-base text-sm pb-4 font-Poppins font-normal pt-4 text-light-white">
          Based on the applicable laws of your country, you may have the right
          to request access to the personal information we collect from you,
          change that information, or delete it in some circumstances. To
          request to review, update, or delete your personal information, please
          submit a request form by clicking
          <Link
            target="blank"
            href="https://app.termly.io/notify/0fb6ff4a-017b-40e4-bfc2-13ede10cf4c2"
            className="text-off-blue-text font-normal"
          >
            {" "}
            here.
          </Link>
          .
        </p>
      </div>
    </div>
  );
};

export default Content;

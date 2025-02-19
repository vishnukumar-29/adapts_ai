import React from "react";
import Badge from "../common/Badge";
import Heading from "../common/Heading";

const ContactUs = () => {
  return (
    <div className="pt-24 lg:pt-[140px] container max-w-[1164px] mx-auto">
      <div className="flex flex-row flex-wrap">
        <div className="w-6/12">
          <Badge className="tracking-[2px] !ml-px !text-white w-max">
            Contact us
          </Badge>
          <Heading>
            Frequently Asked <span>Questions</span>
          </Heading>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

"use client";
import React, { useState } from "react";
import Badge from "../common/Badge";
import Heading from "../common/Heading";
import Paragraph from "../common/Paragraph";
import Cta from "../common/Cta";
import { isCompanyEmail } from "company-email-validator";


interface FormDataType {
  name: string;
  companyName: string;
  email: string;
}

interface ErrorsType {
  name: string;
  companyName: string;
  email: string;
}

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    companyName: "",
    email: "",
  });

  const [errors, setErrors] = useState<ErrorsType>({
    name: "",
    companyName: "",
    email: "",
  });

 
const validateField = (name: keyof FormDataType, value: string) => {
  let errorMsg = "";

  if (!value.trim()) {
    errorMsg = "This field is required.";
  } else if (name === "email") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errorMsg = "Enter a valid email address.";
    } else {
      console.log("Validating email with company-email-validator:", value);
      console.log("Is business email?", isCompanyEmail(value));
      if (!isCompanyEmail(value)) {
        errorMsg = "Please enter a business email address.";
      }
    }
  }

  setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  return errorMsg;
};

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name as keyof FormDataType, value);
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    let newErrors: ErrorsType = { name: "", companyName: "", email: "" };
    let hasError = false;

    Object.keys(formData).forEach((key) => {
      const error = validateField(
        key as keyof FormDataType,
        formData[key as keyof FormDataType]
      );
      if (error) hasError = true;
      newErrors[key as keyof ErrorsType] = error;
    });

    setErrors(newErrors);

    if (hasError) return;

    console.log("Form Submitted Successfully", formData);

    setFormData({
      name: "",
      companyName: "",
      email: "",
    });
  };

  return (
    <div className="container pt-20 md:pt-28 lg:pt-0 max-w-[1164px] xl:px-3 mx-auto">
      <div className="flex flex-row flex-wrap items-center justify-center">
        <div className="custom-lg:w-6/12 md:w-8/12 w-full">
          <Badge className="tracking-[2px] custom-lg:!ml-px !text-white w-max">
            Contact us
          </Badge>
          <Heading className="!text-alabaster !font-bold custom-lg:!text-start !my-4">
            Modernize your apps the <span>modern way!</span>
          </Heading>
          <Paragraph className="lg:!max-w-[461px] max-custom-lg:!text-center">
            We’re on a mission to eradicate the costs of application upkeep,
            empowering developers to focus on groundbreaking innovation. Take
            the leap in redefining your software development and maintenance
            processes.
          </Paragraph>
        </div>
        <div className="custom-lg:w-6/12 sm:w-8/12 w-full flex justify-center max-custom-lg:pt-7 custom-lg:justify-end">
          <div className="bg-off-white-100 border border-off-white-200 border-solid backdrop-blur-sm rounded-xl p-[21px_24px_20px_24px] w-full custom-lg:max-w-[460px] relative">
            <div className="absolute bg-ellipse rounded-full size-[140px] md:size-[199px] opacity-70 blur-[90px] bottom-[69px] right-[75px] pointer-events-none"></div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2 relative">
                <label className="text-white text-base !leading-140 font-Inter font-normal">
                  Name <span className="text-red">*</span>
                </label>
                <input
                  autoComplete="off"
                  className="bg-transparent outline-none border-white border border-solid rounded p-[7px] text-white lg:text-base text-sm font-normal"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && (
                  <p className="text-red absolute -bottom-5 text-xs">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-2 relative">
                <label className="text-white text-base !leading-140 font-Inter font-normal">
                  Company name <span className="text-red">*</span>
                </label>
                <input
                  autoComplete="off"
                  className="bg-transparent outline-none border-white border border-solid rounded p-[7px] text-white lg:text-base text-sm font-normal"
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                />
                {errors.companyName && (
                  <p className="text-red absolute -bottom-5 text-xs">
                    {errors.companyName}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-2 relative">
                <label className="text-white text-base !leading-140 font-Inter font-normal">
                  Email <span className="text-red">*</span>
                </label>
                <input
                  autoComplete="off"
                  className="bg-transparent outline-none border-white border border-solid rounded p-[7px] text-white lg:text-base text-sm font-normal"
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p className="text-red absolute -bottom-5 text-xs">
                    {errors.email}
                  </p>
                )}
              </div>
              <Cta type="submit" className="!mt-3">
                Submit
              </Cta>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

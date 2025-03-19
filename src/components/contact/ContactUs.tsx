"use client";
import React, { useState } from "react";
import Badge from "../common/Badge";
import Heading from "../common/Heading";
import Paragraph from "../common/Paragraph";
import Cta from "../common/Cta";
import { isCompanyEmail } from "company-email-validator";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface FormDataType {
  firstname: string;
  lastname: string;
  company: string;
  email: string;
}

interface ErrorsType {
  firstname: string;
  lastname: string;
  company: string;
  email: string;
}

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState<FormDataType>({
    firstname: "",
    lastname: "",
    company: "",
    email: "",
  });

  const [errors, setErrors] = useState<ErrorsType>({
    firstname: "",
    lastname: "",
    company: "",
    email: "",
  });

  const [loading, setLoading] = useState(false); // <-- Loading state added

  const validateField = (name: keyof FormDataType, value: string) => {
    let errorMsg = "";

    if (!value.trim()) {
      errorMsg = "This field is required.";
    }

    if (name === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errorMsg = "Enter a valid email address.";
      } else if (!isCompanyEmail(value)) {
        errorMsg = "Please enter a business email address.";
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

 const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
   e.preventDefault();
   setLoading(true);

   let newErrors: ErrorsType = {
     firstname: "",
     lastname: "", // Added lastname
     company: "",
     email: "",
   };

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

   if (hasError) {
     setLoading(false);
     toast.dismiss();
     toast.error("Please fix the errors before submitting.", {
       position: "top-right",
       autoClose: 3000,
     });
     return;
   }

   try {
     const res = await fetch("/api/contact", {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify(formData),
     });
     const data = await res.json();

     toast.dismiss(); // Remove existing toast before showing a new one
     toast.success("Your form has been submitted successfully!", {
       position: "top-right",
       autoClose: 3000,
     });

     setFormData({ firstname: "", lastname: "", company: "", email: "" });

    const calendlyBaseURL =
      "https://calendly.com/d/cqyy-6np-g8s/introduction-to-adaptsai";
    const urlParams = new URLSearchParams({
      name: `${formData.firstname} ${formData.lastname}`, // ✅ Last name added
      email: formData.email,
      company: formData.company,
      month: new Date().toISOString().slice(0, 7),
      date: new Date().toISOString().slice(0, 10),
    });

    const calendlyURL = `${calendlyBaseURL}?${urlParams.toString()}`;
    window.open(calendlyURL, "_blank");

   } catch (error) {
     toast.dismiss();
     toast.error("Something went wrong. Please try again.", {
       position: "top-right",
       autoClose: 3000,
     });
   } finally {
     setLoading(false);
   }
 };

  return (
    <div className="container pt-20 md:pt-28 lg:pt-0 max-w-[1164px] xl:px-3 mx-auto">
      <ToastContainer />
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
              {/* First Name */}
              <div className="flex flex-col gap-2 relative">
                <label className="text-white text-base !leading-140 font-Inter font-normal">
                  First Name <span className="text-red">*</span>
                </label>
                <input
                  autoComplete="off"
                  className="bg-transparent outline-none border-white border border-solid rounded p-[7px] text-white lg:text-base text-sm font-normal"
                  type="text"
                  name="firstname"
                  value={formData.firstname}
                  onChange={handleChange}
                />
                {errors.firstname && (
                  <p className="text-red absolute -bottom-5 text-xs">
                    {errors.firstname}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div className="flex flex-col gap-2 relative">
                <label className="text-white text-base !leading-140 font-Inter font-normal">
                  Last Name <span className="text-red">*</span>
                </label>
                <input
                  autoComplete="off"
                  className="bg-transparent outline-none border-white border border-solid rounded p-[7px] text-white lg:text-base text-sm font-normal"
                  type="text"
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleChange}
                />
                {errors.lastname && (
                  <p className="text-red absolute -bottom-5 text-xs">
                    {errors.lastname}
                  </p>
                )}
              </div>

              {/* Company Name */}
              <div className="flex flex-col gap-2 relative">
                <label className="text-white text-base !leading-140 font-Inter font-normal">
                  Company Name <span className="text-red">*</span>
                </label>
                <input
                  autoComplete="off"
                  className="bg-transparent outline-none border-white border border-solid rounded p-[7px] text-white lg:text-base text-sm font-normal"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                />
                {errors.company && (
                  <p className="text-red absolute -bottom-5 text-xs">
                    {errors.company}
                  </p>
                )}
              </div>

              {/* Email */}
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

              {/* Submit Button */}
              <Cta
                type="submit"
                className="!mt-3 min-w-[120px] h-12 relative flex items-center justify-center"
              >
                <div>
                  <span className={loading ? "opacity-0" : "opacity-100"}>
                    Submit
                  </span>
                  {loading && (
                    <div className="absolute inset-0 flex gap-1 items-center justify-center text-3xl">
                      <span className="animate-pulse">•</span>
                      <span className="animate-pulse delay-150">•</span>
                      <span className="animate-pulse delay-300">•</span>
                    </div>
                  )}
                </div>
              </Cta>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

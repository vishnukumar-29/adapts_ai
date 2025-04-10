"use client";
import React, { useState } from "react";
import Heading from "../common/Heading";
import Cta from "../common/Cta";

const Newsletter = () => {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

 const handleSubmit = async (e: React.FormEvent) => {
   e.preventDefault();

   if (!email || !emailRegex.test(email)) {
     setError(true);
     setSuccess(false);
     return;
   }

   try {
     const response = await fetch(
       "https://api.hsforms.com/submissions/v3/integration/submit/242102416/6ee536d1-20b5-4e0b-a2db-c02acc3275af",
       {
         method: "POST",
         headers: {
           "Content-Type": "application/json",
         },
         body: JSON.stringify({
           fields: [
             {
               name: "email",
               value: email,
             },
           ],
         }),
       }
     );

     if (response.ok) {
       console.log("Form submitted successfully");
       setEmail("");
       setError(false);
       setSuccess(true);

       setTimeout(() => {
         setSuccess(false);
       }, 4000); 
     } else {
       console.error("Form submission failed");
       setSuccess(false);
     }
   } catch (error) {
     console.error("Error submitting form:", error);
     setSuccess(false);
   }
 };

  return (
    <div className="px-5 relative">
      <div className="absolute bg-ellipse rounded-full size-[140px] md:size-[199px] opacity-70 blur-[110px] left-0 bottom-0 pointer-events-none"></div>

      <Heading className="lg:mt-[140px] mt-20 lg:mb-[42px] mb-6 text-alabaster">
        Signup for AdaptsAI <span>Newsletter</span>{" "}
      </Heading>

      <form
        onSubmit={handleSubmit}
        className="md:mt-10 mt-8 max-w-[496px] mx-auto flex flex-col sm:flex-row items-start justify-center gap-4 sm:gap-6"
      >
        <div className="relative w-full sm:w-2/3">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-[13px] w-full bg-baltic-sea lg:max-w-[324px] placeholder-white border-white border max-sm:text-sm max-sm:placeholder:text-center max-sm:placeholder:!text-sm text-white rounded-md focus:outline-none"
          />

          {error && !email && (
            <p className="text-rose-500 text-sm mt-4 text-left absolute bottom-0 left-1 z-50 translate-y-full">
              Email is required
            </p>
          )}
          {error && !emailRegex.test(email) && email && (
            <p className="text-rose-500 text-sm mt-4 text-left absolute bottom-0 left-1 z-50 translate-y-full">
              Email is not valid
            </p>
          )}
        </div>

        <Cta
          type="submit"
          className="w-full max-sm:mt-3 text-nowrap max-sm:!text-sm sm:w-[145px]"
        >
          Subscribe
        </Cta>
      </form>

      {success && (
        <p className="text-green-500 text-center mt-4">
          Thank you for subscribing!
        </p>
      )}
    </div>
  );
};

export default Newsletter;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "light-black": "#0c0c0c",
        "wild-grey": "#868483",
      },
      fontSize: {
        "custom-xl": "22px",
        "custom-2xl": "28px",
        "custom-3xl": "32px",
        "custom-4xl": "40px",
        "custom-5xl": "54px",
        "custom-7xl": "70px",
      },
      lineHeight: {
        120: "120%",
        127: "127%",
        130: "130%",
        140: "140%",
        150: "150%",
        160: "160%",
      },
      screens: {
        "custom-xs": "425px",
      },
      container: {
        padding: {
          DEFAULT: "20px",
          md: "24px",
          xl: "0px",
        },
        center: true,
      },
      fontFamily: {
        space: ["Space Grotesk", "sans-serif"],
        Consolas: ["Consolas", "sans-serif"],
      },
      backgroundImage: {
        "price-rated": "linear-gradient(180deg, #0D0D0D 0%, #030403 100%)",
      },
      borderRadius: {
        32: "32px",
      },
      boxShadow: {
        "shadow-scroll":
          "4px 0px 4px 0px #FFFFFF40 inset, -4px 0px 4px 0px #FFFFFF40 inset",
      },
    },
  },
  plugins: [],
};

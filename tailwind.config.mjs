/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "dark-black": "#010101",
        "lavender-pinocchio": "#e1e1e1",
        Alabaster: "#fafafa",
        "grey-goose": "#cfced1",
        Gravel: "#484350",
      },
      fontSize: {
        "custom-xl": "64px",
        "custom-2xl": "32px",
        "custom-3xl": "40px",
        "custom-4xl": "48px",
      },
      lineHeight: {
        121: "121%",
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
        Poppins: ["Poppins", "sans-serif"],
        Consolas: ["Consolas", "monospace"], // Fixed the incorrect fallback font
      },
      backgroundImage: {
        "price-rated": "linear-gradient(180deg, #0D0D0D 0%, #030403 100%)",
        "main-text":
          "linear-gradient(269.91deg, #DF2BFF -20.64%, #00B7FF 99.74%)",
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

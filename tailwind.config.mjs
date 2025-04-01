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
        alabaster: "#fafafa",
        "grey-goose": "#cfced1",
        gravel: "#474450",
        "baltic-sea": "#242430",
        "night-black": "#0b0b0b",
        "nobel-grey": "#b2b3b3",
        "off-blue": "#182646",
        "off-black": "#060606",
        "off-black-300": "#0c0c0c",
        "off-blue-100": "#407bff",
        "light-white": "#CCCDCD",
        // add colors
        "off-sky-blue": "#22A2FF",
        "light-sky-blue": "#09101F",
        "dark-purple": "#B446FF",
        "off-blue-200": "#00B6FF",
        "off-blue-300": "#407BFF1A",
        "off-blue-400": "#407BFF3D",
        "off-blue-500": "#070d1a",
        "off-blue-text": "#1D63ED",
        skyblue: "#00B6FF",
        sky: "#00B7FF",
        "dark-black": "#060606",
        "off-white": "#FAFAFA0A",
        "light-pink": "#C540E8",
        "off-white-100": "#FFFFFF0F",
        "off-white-200": "#FFFFFF1A",
        red: "#C00F0C",
        onyx: "#121212",
        "rangoon-green": "#1a1a1a",
        //
        "off-grey-100": "#FAFAFAB2",
      },
      fontSize: {
        "custom-xl": "62px",
        "custom-xls": "24px",
        "custom-1xl": "28px",
        "custom-2xl": "32px",
        "custom-3xl": "40px",
        "custom-4xl": "48px",
      },
      lineHeight: {
        121: "121%",
        125: "125%",
        140: "140%",
        150: "150%",
        160: "160%",
      },
      screens: {
        "custom-xs": "425px",
        "custom-lg": "992px",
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
        poppins: ["Poppins", "sans-serif"],
      },
      backgroundImage: {
        "price-rated": "linear-gradient(180deg, #0D0D0D 0%, #030403 100%)",
        ellipse: " linear-gradient(53.31deg, #DF2BFF 0.17%, #00B7FF 75.1%)",
        footer: "url(/assets/images/webp/footer-bg.webp)",
        "hero-bg": "url(/assets/images/webp/hero-bg-1.webp)",
        "hero-mobile": "url(/assets/images/webp/hero-mobilr-bg.webp)",
        track: "url(/assets/images/webp/track-bg.webp)",
        "main-linear":
          "linear-gradient(269.91deg, #00B7FF -20.64%, #DF2BFF 99.74%)",
        "button-linear-revert":
          "linear-gradient(53.31deg, #DF2BFF 0.17%, #00B7FF 75.1%)",
        "hero-btn-linear":
          "linear-gradient(88.42deg, #DF2BFF 1.47%, #00B7FF 41.46%);",
        "btn-linear-p":
          "linear-gradient(71.41deg, #DF2BFF 12.59%, #00B7FF 100.67%)",
        "button-linear":
          "linear-gradient(298.31deg, #DF2BFF 0.17%, #00B7FF 75.1%)",
        "nav-linear":
          "linear-gradient(90deg, rgba(250, 250, 250, 0.16) 0%, rgba(250, 250, 250, 0.02) 51.5%, rgba(250, 250, 250, 0.16) 100%)",
        "nav-linear-rotated":
          "linear-gradient(0deg, rgba(250, 250, 250, 0.16) 0%, rgba(250, 250, 250, 0.02) 51.5%, rgba(250, 250, 250, 0.16) 100%)",
        "heading-box-linear":
          " linear-gradient(53.31deg, #DF2BFF 0.17%, #00B7FF 75.1%), linear-gradient(269.91deg, #DF2BFF -20.64%, #00B7FF 99.74%)",
        architecture: "linear-gradient(90deg, #00B7FF 35.79%, #DF2BFF 64.82%)",
        "hero-ellipse-top":
          "linear-gradient(53.31deg, #DF2BFF 0.17%, #00B7FF 75.1%)",
        "hero-ellipse-bottom":
          "linear-gradient(53.31deg, #DF2BFF 0.17%, #00B7FF 75.1%)",
        "pricing-hero": "url('/assets/images/webp/hero-bg.webp')",
        "bootstrapper-hero":
          "url('/assets/images/bootstrapper/webp/bg-hero-bootstrapper.webp')",
        "nav-menu-icon":
          "linear-gradient(53.31deg, rgba(223, 43, 255, 0.05) 0.17%, rgba(0, 183, 255, 0.05) 75.1%);",
      },
      borderRadius: {
        32: "32px",
      },
      boxShadow: {
        "shadow-scroll":
          "4px 0px 4px 0px #FFFFFF40 inset, -4px 0px 4px 0px #FFFFFF40 inset",
        tab: "0px 4px 58.7px 0px #00DDFF26",
        "menu-items": "0px 2px 38.7px 0px #00DDFF26",
        "wiki-video": "0px 4px 58.7px 0px #00DDFF26",
      },
      backgroundSize: {
        full: "100% 100%",
      },
    },
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        "@layer utilities": {
          "input:-webkit-autofill": {
            backgroundColor: "transparent !important",
            WebkitBoxShadow: "0 0 0px 1000px transparent inset !important",
            color: "white !important",
          },
        },
      });
    },
  ],
};

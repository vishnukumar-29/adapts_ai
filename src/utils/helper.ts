import { title } from "process";
import {
  FACEBOOK_PATH_LINK,
  LINKEDIN_PATH_LINK,
  TWITTER_PATH_LINK,
  INSTAGRAM_PATH_LINK,
  SOFTWARE_PATH_LINK,
  MODERNIZATION_PATH_LINK,
  MAINTENANCE_PATH_LINK,
  DRIVING_PATH_LINK,
  ENTERPRISE_PATH_LINK,
  PRICING_PATH_LINK,
  ABOUT_ADAPTSAI_PATH_LINK,
  BLOG_PATH_LINK,
  CONTACT_US_PATH_LINK,
  PRIVACY_POLICY_PATH_LINK,
  TERMS_OF_USE_PATH_LINK,
} from "./const";
import { headers } from "next/headers";

//===================SOCIAL MEDIA LISTS===================//
export const SOCIAL_MEDIA_LIST = [
  {
    icon: "linkedin",
    link: LINKEDIN_PATH_LINK,
  },
  {
    icon: "instagram",
    link: INSTAGRAM_PATH_LINK,
  },
  {
    icon: "facebook",
    link: FACEBOOK_PATH_LINK,
  },
  {
    icon: "twitter",
    link: TWITTER_PATH_LINK,
  },
];

//===================TEAMS DATA LISTS===================//
export const TEAMS_DATA_LISTS = [
  "/assets/images/svg/alliant-group.svg",
  "/assets/images/svg/demandbase.svg",
  "/assets/images/svg/cushman.svg",
  "/assets/images/svg/wayfair.svg",
  "/assets/images/svg/gitlab.svg",
  "/assets/images/svg/ulta-beauty.svg",
  "/assets/images/svg/cox-automotive.svg",
  "/assets/images/svg/prudential.svg",
  "/assets/images/svg/anthropologie.svg",
  "/assets/images/svg/morning-star.svg",
];

// FAQ SECTION DATA
export const FaqData = [
  {
    question:
      "Why don’t I just ask ChatGPT to write my tests? How is AdaptsAI different? ",
    faqanswer:
      "While AdaptsAI generates production-ready code, we highly recommend having a developer review the application before going to production, particularly to address any company specific policy guidelines or functional requirements. This helps ensure your application is properly secured and can handle production workloads.",
  },
  {
    question: "Can I deploy and go to production without any developer? ",
    faqanswer:
      "While AdaptsAI generates production-ready code, we highly recommend having a developer review the application before going to production, particularly to address any company specific policy guidelines or functional requirements. This helps ensure your application is properly secured and can handle production workloads.",
  },
  {
    question: "What technologies does AdaptsAI use? ",
    faqanswer:
      "While AdaptsAI generates production-ready code, we highly recommend having a developer review the application before going to production, particularly to address any company specific policy guidelines or functional requirements. This helps ensure your application is properly secured and can handle production workloads.",
  },
];

// ================================FOOTER DATA================================//
export const FOOTER_LINKS_LIST = [
  {
    title: "Use cases",
    linkList: [
      { subtitle: "Software Bootstrapping", SOFTWARE_PATH_LINK },
      { subtitle: "App Modernization", links: MODERNIZATION_PATH_LINK },
      { subtitle: "App Maintenance", links: MAINTENANCE_PATH_LINK },
      { subtitle: "Driving Quality", links: DRIVING_PATH_LINK },
    ],
  },
  {
    title: "Explore",
    linkList: [
      { subtitle: "Enterprise", links: ENTERPRISE_PATH_LINK },
      { subtitle: "Pricing", links: PRICING_PATH_LINK },
      { subtitle: "About AdaptsAI", links: ABOUT_ADAPTSAI_PATH_LINK },
    ],
  },
  {
    title: "Resources",
    linkList: [
      { subtitle: "Blog", links: BLOG_PATH_LINK },
      { subtitle: "Contact Us", links: CONTACT_US_PATH_LINK },
      { subtitle: "Privacy Policy", links: PRIVACY_POLICY_PATH_LINK },
      { subtitle: "Terms of Use", links: TERMS_OF_USE_PATH_LINK },
    ],
  },
];

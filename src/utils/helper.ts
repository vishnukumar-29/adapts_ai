import { title } from "process";
import {
  ABOUT_US_PATH_LINK,
  BOOK_DEMO_PATH_LINK,
  EXPLORE_PATH_LINK,
  GITHUB_PATH_LINK,
  LINKEDIN_PATH_LINK,
  LLM_PATH_LINK,
  COMMUNITY_PATH_LINK,
  PRICING_PATH_LINK,
  TERM_AND_CONDITION_PATH_LINK,
  SMART_ROUNTING_PATH_LINK,
  TWITTER_PATH_LINK,
  BLOG_PATH_LINK,
  AI_PATH_LINK,
  PRIVACY_POLICY_PATH_LINK,
  CAREER_PATH_LINK,
  UNIVERSAL_API_PATH_LINK,
  YOUTUBE_PATH_LINK,
} from "./const";
import { headers } from "next/headers";

//===================SOCIAL MEDIA LISTS===================//
export const SOCIAL_MEDIA_LIST = [
  {
    icon: "github",
    link: GITHUB_PATH_LINK,
  },
  {
    icon: "twitter",
    link: TWITTER_PATH_LINK,
  },
  {
    icon: "linkedin",
    link: LINKEDIN_PATH_LINK,
  },
  {
    icon: "youtube",
    link: YOUTUBE_PATH_LINK,
  },
];
// ================================FOOTER DATA================================//

export const FOOTER_LINKS_LIST = [
  {
    title: "Product",
    linkList: [
      { subtitle: "Software Bootstrapping", links: AI_PATH_LINK },
      { subtitle: "App Modernization", links: SMART_ROUNTING_PATH_LINK },
      { subtitle: "App Maintenance", links: UNIVERSAL_API_PATH_LINK },
      { subtitle: "Driving Quality", links: LLM_PATH_LINK },
    ],
  },
  {
    title: "Company",
    linkList: [
      { subtitle: "Enterprise", links: PRICING_PATH_LINK },
      { subtitle: "Pricing", links: ABOUT_US_PATH_LINK },
      { subtitle: "About AdaptsAI", links: BLOG_PATH_LINK },
    ],
  },
  {
    title: "Resources",
    linkList: [
      { subtitle: "Blog", links: CAREER_PATH_LINK },
      { subtitle: "Contact Us", links: COMMUNITY_PATH_LINK },
      { subtitle: "Privacy Policy", links: TERM_AND_CONDITION_PATH_LINK },
      { subtitle: "Terms of Use", links: PRIVACY_POLICY_PATH_LINK },
    ],
  },
];

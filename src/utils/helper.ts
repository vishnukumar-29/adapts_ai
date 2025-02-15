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
      { subtitle: "AI Compliance", links: AI_PATH_LINK },
      { subtitle: "Smart Routing", links: SMART_ROUNTING_PATH_LINK },
      { subtitle: "Universal API", links: UNIVERSAL_API_PATH_LINK },
      { subtitle: "LLM Observability", links: LLM_PATH_LINK },
    ],
  },
  {
    title: "Company",
    linkList: [
      { subtitle: "Pricing", links: PRICING_PATH_LINK },
      { subtitle: "About Us", links: ABOUT_US_PATH_LINK },
      { subtitle: "Blogs", links: BLOG_PATH_LINK },
      { subtitle: "Book A Demo", links: BOOK_DEMO_PATH_LINK },
    ],
  },
  {
    title: "Resources",
    linkList: [
      { subtitle: "Careers", links: CAREER_PATH_LINK },
      { subtitle: "Community", links: COMMUNITY_PATH_LINK },
      { subtitle: "Terms & Conditions", links: TERM_AND_CONDITION_PATH_LINK },
      { subtitle: "Privacy Policy", links: PRIVACY_POLICY_PATH_LINK },
    ],
  },
];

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
  AWS_PATH_LINK,
  AZURE_PATH_LINK,
  GOOGLE_CLOUD_PATH_LINK,
  dOCKER_PATH_LINK,
  BOOTSTRAPPER_PATH_LINK,
  APACHE_PATH_LINK,
  GIT_AI_PATH_LINK,
  FOLDER_PATH_LINK,
} from "./const";
import { Description } from "@mui/icons-material";

// ================ NAV MENU LISTS =============================
export const NAV_MENU_LIST = [
  {
    url: BOOTSTRAPPER_PATH_LINK,
    image: "/assets/images/svg/code-wiki.svg",
    title: "Code to Wiki",
    description:
      "Reverse engineer code to detailed specifications and diagrams in a wiki.",
  },
  {
    url: MODERNIZATION_PATH_LINK,
    image: "/assets/images/svg/modernization.svg",
    title: "Modernization",
    description:
      "Generate modernized application code with confidence from the specifications.",
  },
];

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
      "At AdaptsAI, we know that safeguarding your code is critical. That's why we have implemented robust security protocols to keep your work secure. Your code is solely used to create detailed functional and technical specifications along with other related documents, and nothing more. We deeply value your intellectual property and take your privacy seriously. Any code or files you upload are processed temporarily to generate the desired results, then automatically deleted—ensuring they are not stored or reused. Moreover, your code is never employed to train or improve any of our AI models.",
  },
  {
    question: "Are my codebases safe with AdaptsAI systems and processes?",
    faqanswer:
      "At AdaptsAI, we know that safeguarding your code is critical. That's why we have implemented robust security protocols to keep your work secure. Your code is solely used to create detailed functional and technical specifications along with other related documents, and nothing more. We deeply value your intellectual property and take your privacy seriously. Any code or files you upload are processed temporarily to generate the desired results, then automatically deleted—ensuring they are not stored or reused. Moreover, your code is never employed to train or improve any of our AI models.",
  },
  {
    question:
      "How does AdaptsAI ensure the accuracy and reliability of the generated wiki? ",
    faqanswer:
      "At AdaptsAI, we know that safeguarding your code is critical. That's why we have implemented robust security protocols to keep your work secure. Your code is solely used to create detailed functional and technical specifications along with other related documents, and nothing more. We deeply value your intellectual property and take your privacy seriously. Any code or files you upload are processed temporarily to generate the desired results, then automatically deleted—ensuring they are not stored or reused. Moreover, your code is never employed to train or improve any of our AI models.",
  },
];

// ================================FOOTER DATA================================//
export const FOOTER_LINKS_LIST = [
  {
    title: "Use cases",
    linkList: [
      { subtitle: "Code to Wiki", links: BOOTSTRAPPER_PATH_LINK },
      { subtitle: "App Modernization", links: MODERNIZATION_PATH_LINK },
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
// ================================TABS DATA================================//

export const TAB_DATA_LIST = [
  {
    icon: "robot",
    gradientText: "AI Agents",
    title: " generating high-fidelity wiki from code ",
    description:
      "Connect your existing code repository and let our AI Agents reverse engineer it to detailed specifications, diagrams as well as domain specific logic. These detailed requirements are documented into a wiki with visualizations in terms of current architecture, sequence diagrams and entity relationships.",
    imgSmall: "/assets/images/webp/tab-1.webp",
    imgLarge: "/assets/images/webp/data-code.webp",
  },
  {
    icon: "window",
    gradientText: "Succeed",
    title: "Modernization projects can Complete and ",
    description:
      "Traditional app modernization often falls short because teams are forced to navigate poorly documented legacy code — an outdated maze that slows progress and drives up costs. It’s time to change the narrative.",
    imgSmall: "/assets/images/webp/tab-2.webp",
    imgLarge: "/assets/images/webp/tab-code.webp",
    descriptionSecond:
      "The execution can neither compromise on business and technical requirements nor lose sight of modern architecture and security.",
  },
  {
    icon: "folder",
    gradientText: "Protected",
    title: " from Legal Risks and IP liability ",
    description:
      "AdaptsAI ensures IP protection by generating custom, original code with no direct replication of copyrighted material. Our LLM engine delivers unique, optimized solutions while maintaining high quality. Users can trust their codebases are free from IP risks, enabling secure, responsible AI innovation.",
    imgSmall: "/assets/images/webp/tab-3.webp",
    imgLarge: "/assets/images/webp/hand-tab.webp",
  },
  {
    icon: "ai",
    gradientText: "maintenance ",
    title: "AI generated apps need",
    description:
      "Business applications demand ongoing maintenance to address new vulnerabilities, ensure reliability, and deliver updates or bug fixes.",
    imgSmall: "/assets/images/webp/tab-4.webp",
    imgLarge: "/assets/images/webp/laptop.webp",
    descriptionSecond:
      "With AdaptsAI's advanced context awareness, maintenance becomes effortless—minimizing code ramp-up time, streamlining troubleshooting, and simplifying enhancements for maximum efficiency.",
  },
];

// ================ BOOTSTRAPPER HERO DESIGN DATA =========================
export const HERO_ARCHITECTURE_DATA_LIST = [
  {
    title: "Technical Specification",
    description: "Features, Requirements",
  },
  {
    title: "Business/Domain Logic",
    description: "Rules, Algorithm, Limits ",
  },
  {
    title: "Data Constructs",
    description: "Data Flow, Data Model",
  },
  {
    title: "Architecture Elements",
    description: "Design, Sequence Diagrams",
  },
];

// ==================== BOOTSTRAPPER HERO GIT DATA =========================
export const HERO_GIT_DATA_LIST = [
  "Infrastructure as Code ",
  "Implementation",
  "Test Suite",
];

// ==================== BOOTSTRAPPER SOCIAL DATA =========================
export const HERO_SOCIAL_DATA_LIST = [
  {
    icon: "/assets/images/bootstrapper/svg/apache.svg",
    url: APACHE_PATH_LINK,
  },
  {
    icon: "/assets/images/bootstrapper/svg/git-ai.svg",
    url: GIT_AI_PATH_LINK,
  },
  {
    icon: "/assets/images/bootstrapper/svg/git-folder.svg",
    url: FOLDER_PATH_LINK,
  },
];
export const AI_SOCIAL_DATA_LIST = [
  {
    icon: "/assets/images/bootstrapper/svg/sub-version.svg",
    url: AWS_PATH_LINK,
  },
  {
    icon: "/assets/images/bootstrapper/svg/git-ai.svg",
    url: AZURE_PATH_LINK,
  },
  {
    icon: "/assets/images/bootstrapper/svg/git-folder.svg",
    url: GOOGLE_CLOUD_PATH_LINK,
  },
];
// ===============================PRICING DATA===============================
export const PRICING_DATA = [
  {
    icon: "/assets/images/pricing/svg/glove-onboarding.svg",
    title: "White glove onboarding and migration",
  },
  {
    icon: "/assets/images/pricing/svg/automated-pull-request.svg",
    title: "Automated pull request generation",
  },
  {
    icon: "/assets/images/pricing/svg/automated-migrations.svg",
    title: "Automated migrations and modernizations",
  },
  {
    icon: "/assets/images/pricing/svg/deployment-custom.svg",
    title: "Deployment to custom CI/CD setups",
  },
  {
    icon: "/assets/images/pricing/svg/connect-unlimited.svg",
    title: "Connect unlimited private repos",
  },
  {
    icon: "/assets/images/pricing/svg/enterprise-usage.svg",
    title: "Enterprise usage metrics",
  },
  {
    icon: "/assets/images/pricing/svg/support.svg",
    title: "24x7 Support via email, phone",
  },
  {
    icon: "/assets/images/pricing/svg/dedicated-icon.svg",
    title: "Dedicated and secure cloud validation setup",
  },
];

export const BOOTSTRAPPER_CARD_DATA = [
  {
    title: " a codebase has never been easier",
    gradientTitle: "Ramping up",
    about:
      "Accelerate onboarding with up-to-date wiki detailing business requirements, app logic, and dependencies—like a seasoned engineer’s insights. Our AI-Powered Onboarding Buddy helps new developers ramp up every step of the way like a true companion.",
    image: "/assets/images/bootstrapper/webp/architecture.webp",
  },
  {
    title: " the Tribal Knowledge, ",
    secondText: "Rebuild and ",
    gradientTitle: "Democratize",
    about:
      "Break the shackles from relying on individual’s tribal knowledge and democratize code knowledge across the team, reducing risks to Keeping the Lights On.  SME attritions are hard on the team but the impact can be lowered with the up-to-date architecture, sequence and data flow diagrams.",
    image: "/assets/images/bootstrapper/webp/infrastructure.webp",
  },
  {
    title: " with high speed AI code generations  ",
    gradientTitle: "Keep pace",
    about:
      "The world is experiencing unprecedented volume of new code generation with the advent of GenAI revolution. AdaptsAI’s Code to Wiki solution, aides in building subject matter expertise for these unfamiliar codebases and empowers your team to keep pace with innovation.",
    image: "/assets/images/bootstrapper/webp/software.webp",
  },
];

// ======================== BLOG CARD DATA ============================
export const BLOGS_CARDS_DATA_LIST = [
  {
    images: "/assets/images/blog/webp/blog-card-img-1.webp",
    title: "How to submit request using DevCopilot",
    authorImg: "/assets/images/blog/webp/vivek-sheel.webp",
    authorName: "Vivek Sheel",
    date: "September 20, 2024 ",
  },
  {
    images: "/assets/images/blog/webp/blog-card-img-2.webp",
    title: "How to submit request using DevCopilot",
    authorImg: "/assets/images/blog/webp/vivek-sheel.webp",
    authorName: "Vivek Sheel",
    date: "September 20, 2024 ",
  },
  {
    images: "/assets/images/blog/webp/blog-card-img-3.webp",
    title: "How to submit request using DevCopilot",
    authorImg: "/assets/images/blog/webp/vivek-sheel.webp",
    authorName: "Vivek Sheel",
    date: "September 20, 2024 ",
  },
  {
    images: "/assets/images/blog/webp/blog-card-img-1.webp",
    title: "How to submit request using DevCopilot",
    authorImg: "/assets/images/blog/webp/vivek-sheel.webp",
    authorName: "Vivek Sheel",
    date: "September 20, 2024 ",
  },
  {
    images: "/assets/images/blog/webp/blog-card-img-1.webp",
    title: "How to submit request using DevCopilot",
    authorImg: "/assets/images/blog/webp/vivek-sheel.webp",
    authorName: "Vivek Sheel",
    date: "September 20, 2024 ",
  },
  {
    images: "/assets/images/blog/webp/blog-card-img-1.webp",
    title: "How to submit request using DevCopilot",
    authorImg: "/assets/images/blog/webp/vivek-sheel.webp",
    authorName: "Vivek Sheel",
    date: "September 20, 2024 ",
  },
  {
    images: "/assets/images/blog/webp/blog-card-img-2.webp",
    title: "How to submit request using DevCopilot",
    authorImg: "/assets/images/blog/webp/vivek-sheel.webp",
    authorName: "Vivek Sheel",
    date: "September 20, 2024 ",
  },
  {
    images: "/assets/images/blog/webp/blog-card-img-3.webp",
    title: "How to submit request using DevCopilot",
    authorImg: "/assets/images/blog/webp/vivek-sheel.webp",
    authorName: "Vivek Sheel",
    date: "September 20, 2024 ",
  },
  {
    images: "/assets/images/blog/webp/blog-card-img-1.webp",
    title: "How to submit request using DevCopilot",
    authorImg: "/assets/images/blog/webp/vivek-sheel.webp",
    authorName: "Vivek Sheel",
    date: "September 20, 2024 ",
  },
];
export const GENAI_CARD_DATA = [
  {
    title: "Generate high-fidelity requirements from",
    gradientTitle: "legacy code",
    about:
      "Connect your legacy code repository and let AdaptsAI engine extract detailed set of business requirements as well as domain specific logic. Our engine doesn’t require additional documentation but can comprehensively reverse engineer any and all technical and domain specific requirements from existing code. The detailed requirements are documented and can also be visualized in terms of current architecture of your application - showcasing dependencies between different code components and entities.",
    image: "/assets/images/genAi/webp/legacy.webp",
  },
  {
    title: "Review and Approve the PRD and",
    gradientTitle: "Technical needs",
    about:
      "The business requirements and domain specific logic/calculations are editable for you to review, modify and approve. You can refine the feature descriptions, any technical or domain related details to align with your project requirements - including output cloud infrastructure preference and code language for frontend and backend.",
    image: "/assets/images/genAi/webp/technical.webp",
  },
  {
    title: "Time for some AI magic to modernize",
    gradientTitle: " your application",
    about:
      "Once you approve and submit, unleash the power of AdaptsAI’s patented GenAI engine, to generate modern enterprise-grade architecture tech stack, infrastructure as code as reusable components, detailed implementation and automated tests along with full code documentation into your preferred code repository system like GitHub, Bitbucket, GitLab etc. AdaptsAI incorporates best practices for security and quality, ensuring generated code meets high standards, including engineering fundamentals integrity.",
    image: "/assets/images/genAi/webp/application.webp",
  },
];
export const ENTERPRISE_CARD_DATA = [
  {
    title: "Your code is never shared or used for",
    gradientTitle: " training",
    about:
      "AdaptsAI ensures that there is no compromise on enterprise fundamentals including privacy and security of your codebase. Your organization’s code is neither shared, nor stored and most importantly never used to train our model.",
    image: "/assets/images/enterprise/webp/training.webp",
  },
  {
    title: "You control how AdaptsAI is",
    gradientTitle: " deployed",
    about:
      "AdaptsAI can be deployed in a completely private and isolated environment deployed on your . Deploy AdaptsAI in the way that best suits your organization needs and policies: as secure SaaS, on VPC, or in your private cloud.",
    image: "/assets/images/enterprise/webp/deployed.webp",
  },
  {
    title: "Secure by default, industry standard",
    gradientTitle: " coding practices",
    about:
      "The software artifacts generated by AdaptsAI engine are created keeping industry standard coding practices and are configured to be secure by design and secure by default. You can customize AdaptsAI engine to with your team specific best practices, policies, and engineering standards to modify the output.",
    image: "/assets/images/enterprise/webp/coding-practices.webp",
  },
  {
    title: "Encryption, Security, Data Protection",
    gradientTitle: " and more!",
    about:
      "We encrypt all access / transactions between your systems, data and AdaptsAI infrastructure including data at rest and in transit. In addition, you have the option to encrypt using your own keys. All communications follow the latest TLS protocol and AdaptsAI follows industry standards for privacy and data protection.",
    image: "/assets/images/enterprise/webp/protection.webp",
  },
  {
    title: "Enterprise Grade",
    gradientTitle: " Support",
    about:
      "AdaptsAI offers 24/7 priority support, ensuring that businesses receive timely responses and expert guidance whenever needed powered by our dedicated customer success team. ",
    image: "/assets/images/enterprise/webp/support.webp",
  },
];
//MEET LEADERS DATA
export const MEET_LEADERS_DATA_LIST = [
  {
    name: "Vivek Sheel",
    position: "Founder | CEO",
    image: "/assets/images/webp/leader-founder.webp",
    linkedin: "https://www.linkedin.com/",
  },
  {
    name: "Sharad Agrawal",
    position: "Co-Founder | CPO",
    image: "/assets/images/webp/leader-co-founder.webp",
    linkedin: "https://www.linkedin.com/",
  },
];

// PRIVACY SUMMARY
export const PRIVACY_SUMMARY_POINTS_LIST = [
  {
    question: "What personal information do we process?",
    answer:
      "When you visit, use, or navigate our Services, we may process personal information depending on how you interact with us and the Services, the choices you make, and the products and features you use. Learn more about ",
    blueText: " personal information you ",
  },
  {
    question: "Do we process any sensitive personal information? ",
    answer: "We do not process sensitive personal information.",
  },
  {
    question: "Do we collect any information from third parties? ",
    answer: "We do not collect any information from third parties.",
  },
  {
    question:
      "In what situations and with which parties do we share personal information? ",
    answer:
      "We may share information in specific situations and with specific third parties. Learn more about",
    blueText: "when and with whom we share your personal information.",
  },
  {
    question: "How do we keep your information safe?",
    answer:
      "We have organizational and technical processes and procedures in place to protect your personal information. However, no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third parties will not be able to defeat our security and improperly collect, access, steal, or modify your information. Learn more about ",
    blueText: "how we keep your information safe.",
  },
  {
    question: "What are your rights?",
    answer:
      " Depending on where you are located geographically, the applicable privacy law may mean you have certain rights regarding your personal information. Learn more about",
    blueText: "your privacy rights.",
  },
  {
    question: "How do you exercise your rights? ",
    firstText: "The easiest way to exercise your rights is by",
    answer:
      " or by contacting us. We will consider and act upon any request in accordance with applicable data protection laws.",
    blueText: "submitting a data subject access request",
  },
];

// /TABLE OF POLICY
export const PRIVACY_TABLE_LIST = [
  "What information do we collect?",
  "What legal bases do we rely on to process your personal information?",
  "When and with whom do we share your personal information? ",
  "Is your information transferred internationally? ",
  "How long do we keep your information?",
  "How do we keep your information safe?",
  "Do we collect infomation from minors? ",
  "What are your privacy rights?",
  "Controls for do-not-track features ",
  "Do united states residents have specific privacy rights? ",
  "Do we make updates to this notice?",
  "How can you contact us about this notice? ",
  "How can you review, update, or delete the data we collect from you?",
];

export const PRIVACY_INFORMATION_DATA = [
  "names",
  "usernames",
  "passwords",
  "debit/credit card numbers",
  "email addresses",
  "phone numbers",
];

export const PRIVACY_PROCESS_DATA = [
  "To facilitate account creation and authentication and otherwise manage user accounts.",
  "To deliver and facilitate delivery of services to the user.",
  "To respond to user inquiries/offer support to users.",
  "To send administrative information to you.",
  "To fulfill and manage your orders.",
  "To enable user-to-user communications.",
];
export const TERMS_OF_USE_LIST = [
  {
    title: "License",
    description: "Subject to these Terms, Company grants you a non-transferable, non-exclusive, revocable, limited license to use and access the Site solely for your own personal, noncommercial use. ",
  },
  {
    title: "Certain Restrictions",
    description: "he rights granted to you in these Terms are subject to the following restrictions: (a) you shall not license, sell, rent, lease, transfer, assign, distribute, host, or otherwise commercially exploit the Site, whether in whole or in part, or any content displayed on the Site; (b) you shall not modify, make derivative works of, disassemble, reverse compile or reverse engineer any part of the Site; (c) you shall not access the Site in order to build a similar or competitive website, product, or service; and (d) except as expressly stated herein, no part of the Site may be copied, reproduced, distributed, republished, downloaded, displayed, posted or transmitted in any form or by any means.  Unless otherwise indicated, any future release, update, or other addition to functionality of the Site shall be subject to these Terms.  All copyright and other proprietary notices on the Site (or on any content displayed on the Site) must be retained on all copies thereof. "
  },
  {
    title: "Modification",
    description: "Company reserves the right, at any time, to modify, suspend, or discontinue the Site (in whole or in part) with or without notice to you.  You agree that Company will not be liable to you or to any third party for any modification, suspension, or discontinuation of the Site or any part thereof. "
  },
  {
    title: "No Support or Maintenance",
    description: "You acknowledge and agree that Company will have no obligation to provide you with any support or maintenance in connection with the Site. "
  },
  {
    title: "Ownership",
    description: "Excluding any User Content that you may provide (defined below), you acknowledge that all the intellectual property rights, including copyrights, patents, trade marks, and trade secrets, in the Site and its content are owned by Company or Company’s suppliers.  Neither these Terms (nor your access to the Site) transfers to you or any third party any rights, title or interest in or to such intellectual property rights, except for the limited access rights expressly set forth in Section 2.1. Company and its suppliers reserve all rights not granted in these Terms.  There are no implied licenses granted under these Terms. "
  },
  {
    title: "Feedback",
    description: "If you provide Company with any feedback or suggestions regarding the Site (“Feedback”), you hereby assign to Company all rights in such Feedback and agree that Company shall have the right to use and fully exploit such Feedback and related information in any manner it deems appropriate.  Company will treat any Feedback you provide to Company as non-confidential and non-proprietary.  You agree that you will not submit to Company any information or ideas that you consider to be confidential or proprietary."
  }
];

export const TERMS_OF_USER_DATA_LIST = [
  {
    title: "User Content",
    description:"“User Content” means any and all information and content that a user submits to, or uses with, the Site (e.g., content in the user’s profile or postings).  You are solely responsible for your User Content.  You assume all risks associated with use of your User Content, including any reliance on its accuracy, completeness or usefulness by others, or any disclosure of your User Content that personally identifies you or any third party.  You hereby represent and warrant that your User Content does not violate our Acceptable Use Policy (defined in Section 3.3).  You may not represent or imply to others that your User Content is in any way provided, sponsored or endorsed by Company.  Since you alone are responsible for your User Content, you may expose yourself to liability if, for example, your User Content violates the Acceptable Use Policy.  Company is not obligated to backup any User Content, and your User Content may be deleted at any time without prior notice.  You are solely responsible for creating and maintaining your own backup copies of your User Content if you desire. "
  },
  {
    title: "License",
    description:"You hereby grant (and you represent and warrant that you have the right to grant) to Company an irrevocable, nonexclusive, royalty-free and fully paid, worldwide license to reproduce, distribute, publicly display and perform, prepare derivative works of, incorporate into other works, and otherwise use and exploit your User Content, and to grant sublicenses of the foregoing rights, solely for the purposes of including your User Content in the Site.  You hereby irrevocably waive (and agree to cause to be waived) any claims and assertions of moral rights or attribution with respect to your User Content."
  },
  {
    title: "Acceptable Use Policy",
    description: "The following terms constitute our “Acceptable Use Policy”",
    firstText: "You agree not to use the Site to collect, upload, transmit, display, or distribute any User Content (i) that violates any third-party right, including any copyright, trademark, patent, trade secret, moral right, privacy right, right of publicity, or any other intellectual property or proprietary right, (ii) that is unlawful, harassing, abusive, tortious, threatening, harmful, invasive of another’s privacy, vulgar, defamatory, false, intentionally misleading, trade libelous, pornographic, obscene, patently offensive, promotes racism, bigotry, hatred, or physical harm of any kind against any group or individual or is otherwise objectionable, (iii) that is harmful to minors in any way, or (iv) that is in violation of any law, regulation, or obligations or restrictions imposed by any third party. ",
    secondText:"In addition, you agree not to: (i) upload, transmit, or distribute to or through the Site any computer viruses, worms, or any software intended to damage or alter a computer system or data; (ii) send through the Site unsolicited or unauthorized advertising, promotional materials, junk mail, spam, chain letters, pyramid schemes, or any other form of duplicative or unsolicited messages, whether commercial or otherwise; (iii)  use the Site to harvest, collect, gather or assemble information or data regarding other users, including e-mail addresses, without their consent; (iv) interfere with, disrupt, or create an undue burden on servers or networks connected to the Site, or violate the regulations, policies or procedures of such networks; (v) attempt to gain unauthorized access to the Site (or to other computer systems or networks connected to or used together with the Site), whether through password mining or any other means; (vi) harass or interfere with any other user’s use and enjoyment of the Site; or (vi) use software or automated agents or scripts to produce multiple accounts on the Site, or to generate automated searches, requests, or queries to (or to strip, scrape, or mine data from) the Site (provided, however, that we conditionally grant to the operators of public search engines revocable permission to use spiders to copy materials from the Site for the sole purpose of and solely to the extent necessary for creating publicly available searchable indices of the materials, but not caches or archives of such materials, subject to the parameters set forth in our robots.txt file). "
  },
   {
    title: "Enforcement",
    description:"We reserve the right (but have no obligation) to review, refuse and/or remove any User Content in our sole discretion, and to investigate and/or take appropriate action against you in our sole discretion if you violate the Acceptable Use Policy or any other provision of these Terms or otherwise create liability for us or any other person. Such action may include removing or modifying your User Content, terminating your Account in accordance with Section 8, and/or reporting you to law enforcement authorities. "
  },
  {
    title: "Indemnification",
    description:"You agree to indemnify and hold Company (and its officers, employees, and agents) harmless, including costs and attorneys’ fees, from any claim or demand made by any third party due to or arising out of (a) your use of the Site, (b) your violation of these Terms, (c) your violation of applicable laws or regulations or (d) your User Content.  Company reserves the right, at your expense, to assume the exclusive defense and control of any matter for which you are required to indemnify us, and you agree to cooperate with our defense of these claims.  You agree not to settle any matter without the prior written consent of Company.  Company will use reasonable efforts to notify you of any such claim, action or proceeding upon becoming aware of it. "
   }
]
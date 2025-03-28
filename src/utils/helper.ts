import { title } from "process";
import {
  FACEBOOK_PATH_LINK,
  LINKEDIN_PATH_LINK,
  TWITTER_PATH_LINK,
  INSTAGRAM_PATH_LINK,
  SOFTWARE_PATH_LINK,
  MODERNIZATION_PATH_LINK,
  MAINTENANCE_PATH_LINK,
  ENTERPRISE_PATH_LINK,
  PRICING_PATH_LINK,
  ABOUT_PATH_LINK,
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
  PERSONAL_INFORMATION_PATH_LINK,
  SUBMITTING_PATH_LINK,
  INFORMATION_PATH_LINK,
  PROCESS_PATH_LINK,
  WHEN_PATH_LINK,
  TRANSFERRED_PATH_LINK,
  LEGAL_PATH_LINK,
  KEEP_PATH_LINK,
  SAFE_PATH_LINK,
  REVIEW_PATH_LINK,
  NOTICE_PATH_LINK,
  UPDATE_PATH_LINK,
  RIGHT_PATH_LINK,
  CONTROL_PATH_LINK,
  PRIVACY_RIGHT_PATH_LINK,
  COLLECT_PATH_LINK,
  PRIVACY_CONTENT_PATH,
  INFO_SAME_PATH_LINK,
  PRIVAY_RIGHT_PRIVACY_PATH_LINK,
} from "./const";
import { Description } from "@mui/icons-material";
import path from "path";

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
  // {
  //   icon: "instagram",
  //   link: INSTAGRAM_PATH_LINK,
  // },
  // {
  //   icon: "facebook",
  //   link: FACEBOOK_PATH_LINK,
  // },
  {
    icon: "twitter",
    link: TWITTER_PATH_LINK,
  },
];

//===================TEAMS DATA LISTS===================//
export const TEAMS_DATA_LISTS = [
  "/assets/images/svg/head-house.svg",
  "/assets/images/svg/buddies.svg",
  "/assets/images/png/teleport.png",
  "/assets/images/png/form-energy.png",
  "/assets/images/svg/denali.svg",
  "/assets/images/svg/head-house.svg",
  "/assets/images/svg/buddies.svg",
  "/assets/images/png/teleport.png",
  "/assets/images/png/form-energy.png",
  "/assets/images/svg/denali.svg",
];

// FAQ SECTION DATA
export const FaqData = [
  {
    question:
      "How does AdaptsAI generate comprehensive documentation from my codebase? ",
    faqanswer:
      "AdaptsAI uses its patented engine to parse your code into modules and leverages fine-tuned language models to generate detailed functional and technical specifications. Think of it as building a comprehensive knowledge graph of your codebase. We then use generative AI to produce artifacts—such as high-level requirements, architecture diagrams, sequence diagrams, and data models—that provide a complete picture of your system.",
  },
  {
    question:
      "Why wouldn’t I simply ask ChatGPT or similar tools? How is AdaptsAI different?",
    faqanswer:
      "While AI chat assistants like ChatGPT work well for small sets of files, they often struggle with larger repositories. They typically cannot maintain complete context across an entire codebase, which limits their precision and coverage. In contrast, AdaptsAI’s patented engine is specifically designed to parse and understand your entire codebase, ensuring high quality and accurate documentation even at scale.",
  },
  {
    question: "Are my codebases safe with AdaptsAI’s systems and processes? ",
    faqanswer:
      "We understand that safeguarding your code is critical. That’s why we implement robust security protocols to protect your work. Your code is used solely to create detailed functional and technical specifications (along with other related documents) and is processed only temporarily. Once the results are generated, your files are automatically deleted, ensuring they are neither stored nor reused. Additionally, your code is never used to train or improve our AI models.",
  },
  {
    question:
      "How do I consume the detailed wiki? Do you provide an AI assistant? ",
    faqanswer:
      "Our Code to Wiki solution produces a comprehensive guide to your codebase, complete with intuitive navigation and search capabilities. Moreover, we provide an AI chat assistant that has full context of the generated wiki. This assistant not only serves as an onboarding guide but also allows you to interact in natural language—making it easier to find the information you need. We believe that as AI assistants become more prevalent, traditional methods of consuming documentation will evolve toward more conversational, natural language interactions, whether through text or audio.",
  },
  {
    question:
      "I’m making regular changes to my codebase. How often is the wiki updated?",
    faqanswer:
      "Our system continuously updates the AI assistant to reflect the latest changes in your codebase, ensuring you always have access to current information. Additionally, the overall wiki is refreshed on a periodic basis—frequency determined by your pricing plan—to capture all modifications accurately.",
  },
  {
    question:
      "Can AdaptsAI handle large code repositories with thousands of files? ",
    faqanswer:
      "Yes. Our Code to Wiki solution is designed for scale—it can handle large codebases, including repositories with over 250MB of code spanning more than 3,000 files. However, for optimal clarity, we recommend generating documentation on a per-service or per-microservice basis rather than processing an entire monolithic repository at once. This approach ensures that the resulting artifacts remain clear and concise for each component.",
  },
];

// ================================FOOTER DATA================================//
export const FOOTER_LINKS_LIST = [
  {
    title: "Use cases",
    linkList: [
      { subtitle: "Code to Wiki", links: BOOTSTRAPPER_PATH_LINK },
      { subtitle: "App Modernization", links: MODERNIZATION_PATH_LINK },
    ],
  },
  {
    title: "Explore",
    linkList: [
      { subtitle: "Enterprise", links: ENTERPRISE_PATH_LINK },
      { subtitle: "Pricing", links: PRICING_PATH_LINK },
      { subtitle: "About", links: ABOUT_PATH_LINK },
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
    icon: "/assets/images/bootstrapper/svg/aws-icon.svg",
    url: AWS_PATH_LINK,
  },
  {
    icon: "/assets/images/bootstrapper/svg/azure-icon.svg",
    url: AZURE_PATH_LINK,
  },
  {
    icon: "/assets/images/bootstrapper/svg/google-cloud.svg",
    url: GOOGLE_CLOUD_PATH_LINK,
  },
  {
    icon: "/assets/images/bootstrapper/svg/docker-icon.svg",
    url: dOCKER_PATH_LINK,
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
export const HERO_GENAI_DATA_LIST = [
  {
    title: "Business Requirements",
    description: "Features, Business Flow",
  },
  {
    title: "Domain Specific Logic",
    description: "Calculations, Protocols",
  },
  {
    title: "Technical Needs",
    description: "Cloud, Language, etc.",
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
    blueText: "personal information you disclose to us ",
    link: PERSONAL_INFORMATION_PATH_LINK,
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
    link: PRIVACY_CONTENT_PATH,
  },
  {
    question: "How do we keep your information safe?",
    answer:
      "We have organizational and technical processes and procedures in place to protect your personal information. However, no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third parties will not be able to defeat our security and improperly collect, access, steal, or modify your information. Learn more about ",
    blueText: "how we keep your information safe.",
    link: INFO_SAME_PATH_LINK,
  },
  {
    question: "What are your rights?",
    answer:
      " Depending on where you are located geographically, the applicable privacy law may mean you have certain rights regarding your personal information. Learn more about",
    blueText: "your privacy rights.",
    link: PRIVAY_RIGHT_PRIVACY_PATH_LINK,
  },
  {
    question: "How do you exercise your rights? ",
    firstText: "The easiest way to exercise your rights is by",
    answer:
      " or by contacting us. We will consider and act upon any request in accordance with applicable data protection laws.",
    blueText: "submitting a data subject access request",
    link: SUBMITTING_PATH_LINK,
  },
];

// /TABLE OF POLICY
export const PRIVACY_TABLE_LIST = [
  {
    title: "What information do we collect?",
    path: INFORMATION_PATH_LINK,
  },
  {
    title: " how do we process your information?",
    path: PROCESS_PATH_LINK,
  },
  {
    title:
      " What legal bases do we rely on to process your personal information?",
    path: LEGAL_PATH_LINK,
  },
  {
    title: "When and with whom do we share your personal information? ",
    path: WHEN_PATH_LINK,
  },
  {
    title: "Is your information transferred internationally? ",
    path: TRANSFERRED_PATH_LINK,
  },
  {
    title: " How long do we keep your information?",
    path: KEEP_PATH_LINK,
  },
  {
    title: " How do we keep your information safe?",
    path: SAFE_PATH_LINK,
  },
  {
    title: "  Do we collect infomation from minors? ",
    path: COLLECT_PATH_LINK,
  },
  {
    title: "What are your privacy rights?",
    path: PRIVACY_RIGHT_PATH_LINK,
  },
  {
    title: " Controls for do-not-track features ",
    path: CONTROL_PATH_LINK,
  },
  {
    title: " Do united states residents have specific privacy rights? ",
    path: RIGHT_PATH_LINK,
  },
  {
    title: "Do we make updates to this notice?",
    path: UPDATE_PATH_LINK,
  },
  {
    title: " How can you contact us about this notice? ",
    path: NOTICE_PATH_LINK,
  },
  {
    title:
      " How can you review, update, or delete the data we collect from you?",
    path: REVIEW_PATH_LINK,
  },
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
export const PRIVACY_PERSONAL_DATA = [
  "Consent. We may process your information if you have given us permission (i.e., consent) to use your personal information for a specific purpose. You can withdraw your consent at any time.",
  "Performance of a Contract. We may process your personal information when we believe it is necessary to fulfill our contractual obligations to you, including providing our Services or at your request prior to entering into a contract with you.",
  "Legal Obligations. We may process your information where we believe it is necessary for compliance with our legal obligations, such as to cooperate with a law enforcement body or regulatory agency, exercise or defend our legal rights, or disclose your information as evidence in litigation in which we are involved.",
  "Vital Interests. We may process your information where we believe it is necessary to protect your vital interests or the vital interests of a third party, such as situations involving potential threats to the safety of any person.",
];
export const WITH_WHOM_PERSONAL_DATA = [
  "Business Transfers. We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.",
  "Vendors, Consultants, and Other Third-Party Service Providers. We may share your data with third-party vendors, service providers, contractors, or agents who perform services for us or on our behalf and require access to such information to do that work. Examples include: payment processing, data analysis, email delivery, hosting services, customer service, and marketing efforts. We may allow selected third parties to use tracking technology on the Services, which will enable them to collect data on our behalf about how you interact with our Services over time. This information may be used to, among other things, analyze and track data, determine the popularity of certain content, pages, or features, and better understand online activity. Unless described in this notice, we do not share, sell, rent, or trade any of your information with third parties for their promotional purposes.",
];
export const TERMS_OF_USE_LIST = [
  {
    title: "License",
    description:
      "Subject to these Terms, Company grants you a non-transferable, non-exclusive, revocable, limited license to use and access the Site solely for your own personal, noncommercial use. ",
  },
  {
    title: "Certain Restrictions",
    description:
      "he rights granted to you in these Terms are subject to the following restrictions: (a) you shall not license, sell, rent, lease, transfer, assign, distribute, host, or otherwise commercially exploit the Site, whether in whole or in part, or any content displayed on the Site; (b) you shall not modify, make derivative works of, disassemble, reverse compile or reverse engineer any part of the Site; (c) you shall not access the Site in order to build a similar or competitive website, product, or service; and (d) except as expressly stated herein, no part of the Site may be copied, reproduced, distributed, republished, downloaded, displayed, posted or transmitted in any form or by any means.  Unless otherwise indicated, any future release, update, or other addition to functionality of the Site shall be subject to these Terms.  All copyright and other proprietary notices on the Site (or on any content displayed on the Site) must be retained on all copies thereof. ",
  },
  {
    title: "Modification",
    description:
      "Company reserves the right, at any time, to modify, suspend, or discontinue the Site (in whole or in part) with or without notice to you.  You agree that Company will not be liable to you or to any third party for any modification, suspension, or discontinuation of the Site or any part thereof. ",
  },
  {
    title: "No Support or Maintenance",
    description:
      "You acknowledge and agree that Company will have no obligation to provide you with any support or maintenance in connection with the Site. ",
  },
  {
    title: "Ownership",
    description:
      "Excluding any User Content that you may provide (defined below), you acknowledge that all the intellectual property rights, including copyrights, patents, trade marks, and trade secrets, in the Site and its content are owned by Company or Company’s suppliers.  Neither these Terms (nor your access to the Site) transfers to you or any third party any rights, title or interest in or to such intellectual property rights, except for the limited access rights expressly set forth in Section 2.1. Company and its suppliers reserve all rights not granted in these Terms.  There are no implied licenses granted under these Terms. ",
  },
  {
    title: "Feedback",
    description:
      "If you provide Company with any feedback or suggestions regarding the Site (“Feedback”), you hereby assign to Company all rights in such Feedback and agree that Company shall have the right to use and fully exploit such Feedback and related information in any manner it deems appropriate.  Company will treat any Feedback you provide to Company as non-confidential and non-proprietary.  You agree that you will not submit to Company any information or ideas that you consider to be confidential or proprietary.",
  },
];

export const TERMS_OF_USER_DATA_LIST = [
  {
    title: "User Content",
    description:
      "“User Content” means any and all information and content that a user submits to, or uses with, the Site (e.g., content in the user’s profile or postings).  You are solely responsible for your User Content.  You assume all risks associated with use of your User Content, including any reliance on its accuracy, completeness or usefulness by others, or any disclosure of your User Content that personally identifies you or any third party.  You hereby represent and warrant that your User Content does not violate our Acceptable Use Policy (defined in Section 3.3).  You may not represent or imply to others that your User Content is in any way provided, sponsored or endorsed by Company.  Since you alone are responsible for your User Content, you may expose yourself to liability if, for example, your User Content violates the Acceptable Use Policy.  Company is not obligated to backup any User Content, and your User Content may be deleted at any time without prior notice.  You are solely responsible for creating and maintaining your own backup copies of your User Content if you desire. ",
  },
  {
    title: "License",
    description:
      "You hereby grant (and you represent and warrant that you have the right to grant) to Company an irrevocable, nonexclusive, royalty-free and fully paid, worldwide license to reproduce, distribute, publicly display and perform, prepare derivative works of, incorporate into other works, and otherwise use and exploit your User Content, and to grant sublicenses of the foregoing rights, solely for the purposes of including your User Content in the Site.  You hereby irrevocably waive (and agree to cause to be waived) any claims and assertions of moral rights or attribution with respect to your User Content.",
  },
  {
    title: "Acceptable Use Policy",
    description: "The following terms constitute our “Acceptable Use Policy”",
    firstText:
      "You agree not to use the Site to collect, upload, transmit, display, or distribute any User Content (i) that violates any third-party right, including any copyright, trademark, patent, trade secret, moral right, privacy right, right of publicity, or any other intellectual property or proprietary right, (ii) that is unlawful, harassing, abusive, tortious, threatening, harmful, invasive of another’s privacy, vulgar, defamatory, false, intentionally misleading, trade libelous, pornographic, obscene, patently offensive, promotes racism, bigotry, hatred, or physical harm of any kind against any group or individual or is otherwise objectionable, (iii) that is harmful to minors in any way, or (iv) that is in violation of any law, regulation, or obligations or restrictions imposed by any third party. ",
    secondText:
      "In addition, you agree not to: (i) upload, transmit, or distribute to or through the Site any computer viruses, worms, or any software intended to damage or alter a computer system or data; (ii) send through the Site unsolicited or unauthorized advertising, promotional materials, junk mail, spam, chain letters, pyramid schemes, or any other form of duplicative or unsolicited messages, whether commercial or otherwise; (iii)  use the Site to harvest, collect, gather or assemble information or data regarding other users, including e-mail addresses, without their consent; (iv) interfere with, disrupt, or create an undue burden on servers or networks connected to the Site, or violate the regulations, policies or procedures of such networks; (v) attempt to gain unauthorized access to the Site (or to other computer systems or networks connected to or used together with the Site), whether through password mining or any other means; (vi) harass or interfere with any other user’s use and enjoyment of the Site; or (vi) use software or automated agents or scripts to produce multiple accounts on the Site, or to generate automated searches, requests, or queries to (or to strip, scrape, or mine data from) the Site (provided, however, that we conditionally grant to the operators of public search engines revocable permission to use spiders to copy materials from the Site for the sole purpose of and solely to the extent necessary for creating publicly available searchable indices of the materials, but not caches or archives of such materials, subject to the parameters set forth in our robots.txt file). ",
  },
  {
    title: "Enforcement",
    description:
      "We reserve the right (but have no obligation) to review, refuse and/or remove any User Content in our sole discretion, and to investigate and/or take appropriate action against you in our sole discretion if you violate the Acceptable Use Policy or any other provision of these Terms or otherwise create liability for us or any other person. Such action may include removing or modifying your User Content, terminating your Account in accordance with Section 8, and/or reporting you to law enforcement authorities. ",
  },
  {
    title: "Indemnification",
    description:
      "You agree to indemnify and hold Company (and its officers, employees, and agents) harmless, including costs and attorneys’ fees, from any claim or demand made by any third party due to or arising out of (a) your use of the Site, (b) your violation of these Terms, (c) your violation of applicable laws or regulations or (d) your User Content.  Company reserves the right, at your expense, to assume the exclusive defense and control of any matter for which you are required to indemnify us, and you agree to cooperate with our defense of these claims.  You agree not to settle any matter without the prior written consent of Company.  Company will use reasonable efforts to notify you of any such claim, action or proceeding upon becoming aware of it. ",
  },
];
export const TERMS_OF_USE_THIRD_PARTY_LIST = [
  {
    title: "Third-Party Links & Ads",
    description:
      "The Site may contain links to third-party websites and services, and/or display advertisements for third parties (collectively, “Third-Party Links & Ads”).  Such Third-Party Links & Ads are not under the control of Company, and Company is not responsible for any Third-Party Links & Ads.  Company provides access to these Third-Party Links & Ads only as a convenience to you, and does not review, approve, monitor, endorse, warrant, or make any representations with respect to Third-Party Links & Ads.  You use all Third-Party Links & Ads at your own risk, and should apply a suitable level of caution and discretion in doing so. When you click on any of the Third-Party Links & Ads, the applicable third party’s terms and policies apply, including the third party’s privacy and data gathering practices.  You should make whatever investigation you feel necessary or appropriate before proceeding with any transaction in connection with such Third-Party Links & Ads. ",
  },
  {
    title: "Other Users",
    description:
      "Each Site user is solely responsible for any and all of its own User Content.  Since we do not control User Content, you acknowledge and agree that we are not responsible for any User Content, whether provided by you or by others.  We make no guarantees regarding the accuracy, currency, suitability, appropriateness, or quality of any User Content.  Your interactions with other Site users are solely between you and such users.  You agree that Company will not be responsible for any loss or damage incurred as the result of any such interactions.  If there is a dispute between you and any Site user, we are under no obligation to become involved. Release.  You hereby release and forever discharge Company (and our officers, employees, agents, successors, and assigns) from, and hereby waive and relinquish, each and every past, present and future dispute, claim, controversy, demand, right, obligation, liability, action and cause of action of every kind and nature (including personal injuries, death, and property damage), that has arisen or arises directly or indirectly out of, or that relates directly or indirectly to, the Site (including any interactions with, or act or omission of, other Site users or any Third-Party Links & Ads).  IF YOU ARE A CALIFORNIA RESIDENT, YOU HEREBY WAIVE CALIFORNIA CIVIL CODE SECTION 1542 IN CONNECTION WITH THE FOREGOING, WHICH STATES: “A GENERAL RELEASE DOES NOT EXTEND TO CLAIMS WHICH THE CREDITOR OR RELEASING PARTY DOES NOT KNOW OR SUSPECT TO EXIST IN HIS OR HER FAVOR AT THE TIME OF EXECUTING THE RELEASE, WHICH IF KNOWN BY HIM OR HER MUST HAVE MATERIALLY AFFECTED HIS OR HER SETTLEMENT WITH THE DEBTOR OR RELEASED PARTY.”",
  },
  {
    title: "Disclaimers ",
    description:
      "THE SITE IS PROVIDED ON AN “AS-IS” AND “AS AVAILABLE” BASIS, AND COMPANY (AND OUR SUPPLIERS) EXPRESSLY DISCLAIM ANY AND ALL WARRANTIES AND CONDITIONS OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING ALL WARRANTIES OR CONDITIONS OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, QUIET ENJOYMENT, ACCURACY, OR NON-INFRINGEMENT.  WE (AND OUR SUPPLIERS) MAKE NO WARRANTY THAT THE SITE WILL MEET YOUR REQUIREMENTS, WILL BE AVAILABLE ON AN UNINTERRUPTED, TIMELY, SECURE, OR ERROR-FREE BASIS, OR WILL BE ACCURATE, RELIABLE, FREE OF VIRUSES OR OTHER HARMFUL CODE, COMPLETE, LEGAL, OR SAFE.  IF APPLICABLE LAW REQUIRES ANY WARRANTIES WITH RESPECT TO THE SITE, ALL SUCH WARRANTIES ARE LIMITED IN DURATION TO 90 DAYS FROM THE DATE OF FIRST USE. ",
  },
];
export const TERMS_OF_USE_GENERAL_DATA_LIST = [
  {
    title: "Changes",
    description:
      " These Terms are subject to occasional revision, and if we make any substantial changes, we may notify you by sending you an e-mail to the last e-mail address you provided to us (if any), and/or by prominently posting notice of the changes on our Site.  You are responsible for providing us with your most current e-mail address.  In the event that the last e-mail address that you have provided us is not valid, or for any reason is not capable of delivering to you the notice described above, our dispatch of the e-mail containing such notice will nonetheless constitute effective notice of the changes described in the notice.  Continued use of our Site following notice of such changes shall indicate your acknowledgement of such changes and agreement to be bound by the terms and conditions of such changes. ",
  },
  {
    title: "Dispute Resolution ",
    description:
      "Please read the following arbitration agreement in this Section (the “Arbitration Agreement”) carefully.  It requires you to arbitrate disputes with Company, its parent companies, subsidiaries, affiliates, successors and assigns and all of their respective officers, directors, employees, agents, and representatives (collectively, the “Company Parties”) and limits the manner in which you can seek relief from the Company Parties.  ",
  },
  {
    title: "Applicability of Arbitration Agreement",
    description:
      "You agree that any dispute between you and any of the Company Parties relating in any way to the Site, the services offered on the Site (the “Services”) or these Terms will be resolved by binding arbitration, rather than in court, except that (1) you and the Company Parties may assert individualized claims in small claims court if the claims qualify, remain in such court and advance solely on an individual, non-class basis; and (2) you or the Company Parties may seek equitable relief in court for infringement or other misuse of intellectual property rights (such as trademarks, trade dress, domain names, trade secrets, copyrights, and patents). This Arbitration Agreement shall survive the expiration or termination of these Terms and shall apply, without limitation, to all claims that arose or were asserted before you agreed to these Terms (in accordance with the preamble) or any prior version of these Terms. This Arbitration Agreement does not preclude you from bringing issues to the attention of federal, state or local agencies.  Such agencies can, if the law allows, seek relief against the Company Parties on your behalf.  For purposes of this Arbitration Agreement, “Dispute” will also include disputes that arose or involve facts occurring before the existence of this or any prior versions of the Agreement as well as claims that may arise after the termination of these Terms. ",
  },
  {
    title: "Informal Dispute Resolution",
    description:
      "There might be instances when a Dispute arises between you and Company. If that occurs, Company is committed to working with you to reach a reasonable resolution. You and Company agree that good faith informal efforts to resolve Disputes can result in a prompt, low‐cost and mutually beneficial outcome. You and Company therefore agree that before either party commences arbitration against the other (or initiates an action in small claims court if a party so elects), we will personally meet and confer telephonically or via videoconference, in a good faith effort to resolve informally any Dispute covered by this Arbitration Agreement (“Informal Dispute Resolution Conference”). If you are represented by counsel, your counsel may participate in the conference, but you will also participate in the conference. ",
    firstText:
      "The party initiating a Dispute must give notice to the other party in writing of its intent to initiate an Informal Dispute Resolution Conference (“Notice”), which shall occur within 45 days after the other party receives such Notice, unless an extension is mutually agreed upon by the parties. Notice to Company that you intend to initiate an Informal Dispute Resolution Conference should be sent by email to: inquiries@adapts.ai, or by regular mail to 20530 NE 24th PL, Sammamish, Washington 98074. The Notice must include: (1) your name, telephone number, mailing address, e‐mail address associated with your account (if you have one); (2) the name, telephone number, mailing address and e‐mail address of your counsel, if any; and (3) a description of your Dispute.  ",
    secondText:
      "The Informal Dispute Resolution Conference shall be individualized such that a separate conference must be held each time either party initiates a Dispute, even if the same law firm or group of law firms represents multiple users in similar cases, unless all parties agree; multiple individuals initiating a Dispute cannot participate in the same Informal Dispute Resolution Conference unless all parties agree. In the time between a party receiving the Notice and the Informal Dispute Resolution Conference, nothing in this Arbitration Agreement shall prohibit the parties from engaging in informal communications to resolve the initiating party’s Dispute. Engaging in the Informal Dispute Resolution Conference is a condition precedent and requirement that must be fulfilled before commencing arbitration. The statute of limitations and any filing fee deadlines shall be tolled while the parties engage in the Informal Dispute Resolution Conference process required by this section. ",
  },
  {
    title: "Arbitration Rules and Forum",
    description:
      " These Terms evidence a transaction involving interstate commerce; and notwithstanding any other provision herein with respect to the applicable substantive law, the Federal Arbitration Act, 9 U.S.C. § 1 et seq., will govern the interpretation and enforcement of this Arbitration Agreement and any arbitration proceedings. If the Informal Dispute Resolution Process described above does not resolve satisfactorily within 60 days after receipt of your Notice, you and Company agree that either party shall have the right to finally resolve the Dispute through binding arbitration. The Federal Arbitration Act governs the interpretation and enforcement of this Arbitration Agreement. The arbitration will be conducted by JAMS, an established alternative dispute resolution provider. Disputes involving claims and counterclaims with an amount in controversy under $250,000, not inclusive of attorneys’ fees and interest, shall be subject to JAMS’ most current version of the Streamlined Arbitration Rules and procedures available at http://www.jamsadr.com/rules-streamlined-arbitration/; all other claims shall be subject to JAMS’s most current version of the Comprehensive Arbitration Rules and Procedures, available at http://www.jamsadr.com/rules-comprehensive-arbitration/. JAMS’s rules are also available at www.jamsadr.com or by calling JAMS at 800-352-5267. A party who wishes to initiate arbitration must provide the other party with a request for arbitration (the “Request”). The Request must include: (1) the name, telephone number, mailing address, e‐mail address of the party seeking arbitration and the account username (if applicable) as well as the email address associated with any applicable account; (2) a statement of the legal claims being asserted and the factual bases of those claims; (3) a description of the remedy sought and an accurate, good‐faith calculation of the amount in controversy in United States Dollars; (4) a statement certifying completion of the Informal Dispute Resolution process as described above; and (5) evidence that the requesting party has paid any necessary filing fees in connection with such arbitration. ",
    secondText:
      "If the party requesting arbitration is represented by counsel, the Request shall also include counsel’s name, telephone number, mailing address, and email address. Such counsel must also sign the Request. By signing the Request, counsel certifies to the best of counsel’s knowledge, information, and belief, formed after an inquiry reasonable under the circumstances, that: (1) the Request is not being presented for any improper purpose, such as to harass, cause unnecessary delay, or needlessly increase the cost of dispute resolution; (2) the claims, defenses and other legal contentions are warranted by existing law or by a nonfrivolous argument for extending, modifying, or reversing existing law or for establishing new law; and (3) the factual and damages contentions have evidentiary support or, if specifically so identified, will likely have evidentiary support after a reasonable opportunity for further investigation or discovery. Unless you and Company otherwise agree, or the Batch Arbitration process discussed in Subsection 10.2(h) is triggered, the arbitration will be conducted in the county where you reside. Subject to the JAMS Rules, the arbitrator may direct a limited and reasonable exchange of information between the parties, consistent with the expedited nature of the arbitration. If the JAMS is not available to arbitrate, the parties will select an alternative arbitral forum. Your responsibility to pay any JAMS fees and costs will be solely as set forth in the applicable JAMS Rules. ",
    thirdText:
      "You and Company agree that all materials and documents exchanged during the arbitration proceedings shall be kept confidential and shall not be shared with anyone except the parties’ attorneys, accountants, or business advisors, and then subject to the condition that they agree to keep all materials and documents exchanged during the arbitration proceedings confidential. ",
  },
  {
    title: "Authority of Arbitrator",
    description:
      "The arbitrator shall have exclusive authority to resolve all disputes subject to arbitration hereunder including, without limitation, any dispute related to the interpretation, applicability, enforceability or formation of this Arbitration Agreement or any portion of the Arbitration Agreement, except for the following: (1) all Disputes arising out of or relating to the subsection entitled “Waiver of Class or Other Non-Individualized Relief,” including any claim that all or part of the subsection entitled “Waiver of Class or Other Non-Individualized Relief” is unenforceable, illegal, void or voidable, or that such subsection entitled “Waiver of Class or Other Non-Individualized Relief” has been breached, shall be decided by a court of competent jurisdiction and not by an arbitrator; (2) except as expressly contemplated in the subsection entitled “Batch Arbitration,” all Disputes about the payment of arbitration fees shall be decided only by a court of competent jurisdiction and not by an arbitrator; (3) all Disputes about whether either party has satisfied any condition precedent to arbitration shall be decided only by a court of competent jurisdiction and not by an arbitrator; and (4) all Disputes about which version of the Arbitration Agreement applies shall be decided only by a court of competent jurisdiction and not by an arbitrator.  The arbitration proceeding will not be consolidated with any other matters or joined with any other cases or parties, except as expressly provided in the subsection entitled “Batch Arbitration.” The arbitrator shall have the authority to grant motions dispositive of all or part of any claim or dispute. The arbitrator shall have the authority to award monetary damages and to grant any non-monetary remedy or relief available to an individual party under applicable law, the arbitral forum’s rules, and these Terms (including the Arbitration Agreement). The arbitrator shall issue a written award and statement of decision describing the essential findings and conclusions on which any award (or decision not to render an award) is based, including the calculation of any damages awarded. The arbitrator shall follow the applicable law. The award of the arbitrator is final and binding upon you and us. Judgment on the arbitration award may be entered in any court having jurisdiction. ",
  },
  {
    title: " Waiver of Jury Trial",
    description:
      " EXCEPT AS SPECIFIED IN SECTION 10.2(A)  YOU AND THE COMPANY PARTIES HEREBY WAIVE ANY CONSTITUTIONAL AND STATUTORY RIGHTS TO SUE IN COURT AND HAVE A TRIAL IN FRONT OF A JUDGE OR A JURY. You and the Company Parties are instead electing that all covered claims and disputes shall be resolved exclusively by arbitration under this Arbitration Agreement, except as specified in Section 10.2(a) above. An arbitrator can award on an individual basis the same damages and relief as a court and must follow these Terms as a court would. However, there is no judge or jury in arbitration, and court review of an arbitration award is subject to very limited review. ",
  },
  {
    title: "Waiver of Class or Other Non-Individualized Relief",
    description:
      "YOU AND COMPANY AGREE THAT, EXCEPT AS SPECIFIED IN SUBSECTION 10.2(H)  EACH OF US MAY BRING CLAIMS AGAINST THE OTHER ONLY ON AN INDIVIDUAL BASIS AND NOT ON A CLASS, REPRESENTATIVE, OR COLLECTIVE BASIS, AND THE PARTIES HEREBY WAIVE ALL RIGHTS TO HAVE ANY DISPUTE BE BROUGHT, HEARD, ADMINISTERED, RESOLVED, OR ARBITRATED ON A CLASS, COLLECTIVE, REPRESENTATIVE, OR MASS ACTION BASIS. ONLY INDIVIDUAL RELIEF IS AVAILABLE, AND DISPUTES OF MORE THAN ONE CUSTOMER OR USER CANNOT BE ARBITRATED OR CONSOLIDATED WITH THOSE OF ANY OTHER CUSTOMER OR USER. Subject to this Arbitration Agreement, the arbitrator may award declaratory or injunctive relief only in favor of the individual party seeking relief and only to the extent necessary to provide relief warranted by the party’s individual claim. Nothing in this paragraph is intended to, nor shall it, affect the terms and conditions under the Subsection 10.2(h) entitled “Batch Arbitration.” Notwithstanding anything to the contrary in this Arbitration Agreement, if a court decides by means of a final decision, not subject to any further appeal or recourse, that the limitations of this subsection, “Waiver of Class or Other Non-Individualized Relief,” are invalid or unenforceable as to a particular claim or request for relief (such as a request for public injunctive relief), you and Company agree that that particular claim or request for relief (and only that particular claim or request for relief) shall be severed from the arbitration and may be litigated in the state or federal courts located in the State of Washington. All other Disputes shall be arbitrated or litigated in small claims court. This subsection does not prevent you or Company from participating in a class-wide settlement of claims. ",
  },
  {
    title: "Attorneys’ Fees and Costs",
    description:
      "The parties shall bear their own attorneys’ fees and costs in arbitration unless the arbitrator finds that either the substance of the Dispute or the relief sought in the Request was frivolous or was brought for an improper purpose (as measured by the standards set forth in Federal Rule of Civil Procedure 11(b)). If you or Company need to invoke the authority of a court of competent jurisdiction to compel arbitration, then the party that obtains an order compelling arbitration in such action shall have the right to collect from the other party its reasonable costs, necessary disbursements, and reasonable attorneys’ fees incurred in securing an order compelling arbitration. The prevailing party in any court action relating to whether either party has satisfied any condition precedent to arbitration, including the Informal Dispute Resolution Process, is entitled to recover their reasonable costs, necessary disbursements, and reasonable attorneys’ fees and costs. ",
  },
  {
    title: "Batch Arbitration",
    description:
      " To increase the efficiency of administration and resolution of arbitrations, you and Company agree that in the event that there are 100 or more individual Requests of a substantially similar nature filed against Company by or with the assistance of the same law firm, group of law firms, or organizations, within a 30 day period (or as soon as possible thereafter), the JAMS shall (1) administer the arbitration demands in batches of 100 Requests per batch (plus, to the extent there are less than 100 Requests left over after the batching described above, a final batch consisting of the remaining Requests); (2) appoint one arbitrator for each batch; and (3) provide for the resolution of each batch as a single consolidated arbitration with one set of filing and administrative fees due per side per batch, one procedural calendar, one hearing (if any) in a place to be determined by the arbitrator, and one final award (“Batch Arbitration”).",
    firstText:
      "All parties agree that Requests are of a “substantially similar nature” if they arise out of or relate to the same event or factual scenario and raise the same or similar legal issues and seek the same or similar relief. To the extent the parties disagree on the application of the Batch Arbitration process, the disagreeing party shall advise the JAMS, and the JAMS shall appoint a sole standing arbitrator to determine the applicability of the Batch Arbitration process (“Administrative Arbitrator”). In an effort to expedite resolution of any such dispute by the Administrative Arbitrator, the parties agree the Administrative Arbitrator may set forth such procedures as are necessary to resolve any disputes promptly. The Administrative Arbitrator’s fees shall be paid by Company. ",
    secondText:
      "You and Company agree to cooperate in good faith with the JAMS to implement the Batch Arbitration process including the payment of single filing and administrative fees for batches of Requests, as well as any steps to minimize the time and costs of arbitration, which may include: (1) the appointment of a discovery special master to assist the arbitrator in the resolution of discovery disputes; and (2) the adoption of an expedited calendar of the arbitration proceedings. ",
    thirdText:
      "This Batch Arbitration provision shall in no way be interpreted as authorizing a class, collective and/or mass arbitration or action of any kind, or arbitration involving joint or consolidated claims under any circumstances, except as expressly set forth in this provision. ",
  },
  {
    title: "30-Day Right to Opt Out.",
    description:
      "You have the right to opt out of the provisions of this Arbitration Agreement by sending a timely written notice of your decision to opt out to the following address: 20530 NE 24th PL, Sammamish, Washington 98074, or email to inquiries@adapts.ai, within 30 days after first becoming subject to this Arbitration Agreement. Your notice must include your name and address and a clear statement that you want to opt out of this Arbitration Agreement. If you opt out of this Arbitration Agreement, all other parts of these Terms will continue to apply to you. Opting out of this Arbitration Agreement has no effect on any other arbitration agreements that you may currently have with us, or may enter into in the future with us. ",
  },
  {
    title: "Invalidity, Expiration",
    description:
      "Except as provided in the subsection entitled “Waiver of Class or Other Non-Individualized Relief”, if any part or parts of this Arbitration Agreement are found under the law to be invalid or unenforceable, then such specific part or parts shall be of no force and effect and shall be severed and the remainder of the Arbitration Agreement shall continue in full force and effect. You further agree that any Dispute that you have with Company as detailed in this Arbitration Agreement must be initiated via arbitration within the applicable statute of limitation for that claim or controversy, or it will be forever time barred. Likewise, you agree that all applicable statutes of limitation will apply to such arbitration in the same manner as those statutes of limitation would apply in the applicable court of competent jurisdiction. ",
  },
  {
    title: "Modification",
    description:
      "Notwithstanding any provision in these Terms to the contrary, we agree that if Company makes any future material change to this Arbitration Agreement, you may reject that change within 30 days of such change becoming effective by writing Company at the following address: 20530 NE 24th PL, Sammamish, Washington 98074, or email to inquiries@adapts.ai.  Unless you reject the change within 30 days of such change becoming effective by writing to Company in accordance with the foregoing, your continued use of the Site and/or Services, including the acceptance of products and services offered on the Site following the posting of changes to this Arbitration Agreement constitutes your acceptance of any such changes. Changes to this Arbitration Agreement do not provide you with a new opportunity to opt out of the Arbitration Agreement if you have previously agreed to a version of these Terms and did not validly opt out of arbitration. If you reject any change or update to this Arbitration Agreement, and you were bound by an existing agreement to arbitrate Disputes arising out of or relating in any way to your access to or use of the Services or of the Site, any communications you receive, any products sold or distributed through the Site, the Services, or these Terms, the provisions of this Arbitration Agreement as of the date you first accepted these Terms (or accepted any subsequent changes to these Terms) remain in full force and effect. Company will continue to honor any valid opt outs of the Arbitration Agreement that you made to a prior version of these Terms.  ",
  },
  {
    title: "Export",
    description:
      "The Site may be subject to U.S. export control laws and may be subject to export or import regulations in other countries. You agree not to export, reexport, or transfer, directly or indirectly, any U.S. technical data acquired from Company, or any products utilizing such data, in violation of the United States export laws or regulations. ",
  },
  {
    title: "Disclosures",
    description:
      "Company is located at the address in Section 10.8. If you are a California resident, you may report complaints to the Complaint Assistance Unit of the Division of Consumer Product of the California Department of Consumer Affairs by contacting them in writing at 400 R Street, Sacramento, CA 95814, or by telephone at (800) 952-5210. ",
  },
  {
    title: "Electronic Communications",
    description:
      "The communications between you and Company use electronic means, whether you use the Site or send us emails, or whether Company posts notices on the Site or communicates with you via email. For contractual purposes, you (a) consent to receive communications from Company in an electronic form; and (b) agree that all terms and conditions, agreements, notices, disclosures, and other communications that Company provides to you electronically satisfy any legal requirement that such communications would satisfy if it were be in a hardcopy writing. The foregoing does not affect your non-waivable rights. ",
  },
  {
    title: "Entire Terms",
    description:
      "These Terms constitute the entire agreement between you and us regarding the use of the Site. Our failure to exercise or enforce any right or provision of these Terms shall not operate as a waiver of such right or provision. The section titles in these Terms are for convenience only and have no legal or contractual effect. The word “including” means “including without limitation”.  If any provision of these Terms is, for any reason, held to be invalid or unenforceable, the other provisions of these Terms will be unimpaired and the invalid or unenforceable provision will be deemed modified so that it is valid and enforceable to the maximum extent permitted by law.  Your relationship to Company is that of an independent contractor, and neither party is an agent or partner of the other.  These Terms, and your rights and obligations herein, may not be assigned, subcontracted, delegated, or otherwise transferred by you without Company’s prior written consent, and any attempted assignment, subcontract, delegation, or transfer in violation of the foregoing will be null and void.  Company may freely assign these Terms.  The terms and conditions set forth in these Terms shall be binding upon assignees. ",
  },
  {
    title: "Copyright/Trademark Information",
    description:
      "Copyright © 2024 VerifyAI Inc. All rights reserved.  All trademarks, logos and service marks (“Marks”) displayed on the Site are our property or the property of other third parties. You are not permitted to use these Marks without our prior written consent or the consent of such third party which may own the Marks. ",
  },
];
export const BLOG_TABLE_OF_CONTENTS = [
  "Introduction","The Struggle of Developer Ramp-Up Time","The Hidden Cost of Lost Tribal Knowledge","When Documentation Fails to Evolve with Code","Strategies for Effective Software Maintenance","The Road Ahead"
]
// export const SOFTWARE_MODERNIZATION_BLOG = [
//   {
//     image: "/assets/images/blog/webp/software-modernization-blog.webp",
//     content:"<p>In today's fast-paced development environment, particularly boosted by GenAI code generation solutions, teams often face significant hurdles due to unfamiliarity of the codebase. From prolonged developer ramp-up times to the erosion of critical tribal knowledge, and outdated materials that no longer reflect the current state of the codebase, these challenges can severely impede developer velocity, productivity and new innovation.</p>"
//   },
//   {
//     title:"The Struggle of Developer Ramp-Up Time",
//     image: "/assets/images/blog/webp/software-modernization-blog.webp",
//     content:"<p>In today's fast-paced development environment, particularly boosted by GenAI code generation solutions, teams often face significant hurdles due to unfamiliarity of the codebase. From prolonged developer ramp-up times to the erosion of critical tribal knowledge, and outdated materials that no longer reflect the current state of the codebase, these challenges can severely impede developer velocity, productivity and new innovation.</p>"
//   },
//   {
//     title:"The Hidden Cost of Lost Tribal Knowledge",
//     image: "/assets/images/blog/webp/software-modernization-blog.webp",
//     content:'<p>Organizations thrive on the expertise of subject matter experts (SMEs) who possess a deep understanding of complex systems. However, when these key individuals leave, they often take with them invaluable insights that have never been formally documented. This "tribal knowledge" might include specific process flow or business workflows, design hacks or workarounds different from the initial architectural decisions, or even shortcuts that emerged from years of practical experience. The absence of a formal knowledge transfer process can leave teams scrambling, trying to decode legacy code and re-discover lost information.</p>'
//   },
//   {
//     title:"When Documentation Fails to Evolve with Code",
//     image: "/assets/images/blog/webp/software-modernization-blog.webp",
//     content:"<p>Software systems are living entities that continuously evolve. Yet, documentation frequently lags behind, leading to a disconnect between what is written and what is actually implemented. Developers might find themselves reading outdated guidelines, following obsolete workflows, or referencing code examples that no longer work. This misalignment not only confuses the team but also creates technical debt, as maintaining such documentation requires additional effort later.</p>"
//   },
//   {
//     title:"Strategies for Effective Software Maintenance",
//     image: "/assets/images/blog/webp/software-modernization-blog.webp",
//     content: ["<p>An effective strategy lies in not merely enforcing a documentation best practice policy withing the organization but to leverage the power of GenAI to aid the developers in automating these mundane tasks.</p>",
//       "<P>Addressing these challenges requires a multi-faceted approach:</P>",
//       "<ul><li><strong>Developer wiki for onboarding: </strong>You can generate detailed documentation for existing code using AI to product high-quality onboarding wiki that new team members can use to quickly ramp up</li></ul>",
//       "<ul><li><strong>In-line Comment generation into the Development Process: </strong>Leverage AI to generate in-line comments and descriptions for your code during development.</li></ul>",
//       "<ul><li><strong>Pull Request descriptions: </strong>Leveraging AI in the pull request process can not only speeds up reviews but also ensures that every PR is accompanied by consistent, up-to-date insights.</li></ul>",
//       "<ul><li><strong>Troubleshooting or Livesite Management: </strong> AI enhances incident response by surfacing relevant fixes, predicting issues from historical data, and reducing MTTR through smarter search capabilities. AI tools can generate incident response playbooks, logs of past issues, and troubleshooting guides enables engineers to resolve production incidents quickly.</li></ul>",
//       "<ul><li><strong>Cross-Team Collaboration: </strong>For projects involving multiple teams (e.g., frontend, backend, DevOps), a wiki can serve as a shared source of truth for inter-team dependencies, API contracts, and integration points. You can use AI tools to identify and document such interfaces or contracts where the code has some external dependency</li></ul>",
//       "<ul><li><strong>DevOps Simplification: </strong>Leverage AI tools that integrate with your CI/CD pipelines to flag outdated documentation or discrepancies between the documented processes and the current state of the code. They can detail the CI/CD pipeline configuration, deployment scripts, and rollback procedures ensuring that automated workflows are transparent and reproducible, even for engineers unfamiliar with the setup.</li></ul>",
//     ]
//   },
//    {
//     title:"The Road Ahead",
//     image: "/assets/images/blog/webp/software-modernization-blog.webp",
//      content: ["<p>In an industry where agility and rapid iteration are key, outdated documentation can become a significant bottleneck. By recognizing the impact of slow ramp-up times, the loss of tribal knowledge, and the risks of misaligned documentation, organizations can proactively implement strategies to overcome these challenges.</p>",
//       "<p>Embracing a culture of leveraging AI for radical improvements in code documentation will not only ease the transition for new developers but also safeguard the critical knowledge that drives your organization forward. At AdaptsAI, we are enabling these workflows for software engineering teams which strive for higher agility, efficiency, and resiliency to tackle the challenges of tomorrow.</p>"
//     ]
//   },
// ]
export const SOFTWARE_MODERNIZATION_BLOG = [
  {
    image: "/assets/images/blog/webp/software-modernization-blog.webp",
    content: [
      "<p class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base'>In today's fast-paced development environment, particularly boosted by GenAI code generation solutions, teams often face significant hurdles due to unfamiliarity of the codebase. From prolonged developer ramp-up times to the erosion of critical tribal knowledge, and outdated materials that no longer reflect the current state of the codebase, these challenges can severely impede developer velocity, productivity and new innovation.</p>",
    ],
  },
  {
    title:"The Struggle of Developer Ramp-Up Time",
    image: "/assets/images/blog/webp/software-modernization-blog.webp",
    content: [
      "<p class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base'>In today's fast-paced development environment, particularly boosted by GenAI code generation solutions, teams often face significant hurdles due to unfamiliarity of the codebase. From prolonged developer ramp-up times to the erosion of critical tribal knowledge, and outdated materials that no longer reflect the current state of the codebase, these challenges can severely impede developer velocity, productivity and new innovation.</p>",
    ],
  },
  {
    title:"The Hidden Cost of Lost Tribal Knowledge",
    image: "/assets/images/blog/webp/software-modernization-blog.webp",
    content: [
       '<p class="mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base">Organizations thrive on the expertise of subject matter experts (SMEs) who possess a deep understanding of complex systems. However, when these key individuals leave, they often take with them invaluable insights that have never been formally documented. This "tribal knowledge" might include specific process flow or business workflows, design hacks or workarounds different from the initial architectural decisions, or even shortcuts that emerged from years of practical experience. The absence of a formal knowledge transfer process can leave teams scrambling, trying to decode legacy code and re-discover lost information.</p>'
    ],
  },
     {
    title:"When Documentation Fails to Evolve with Code",
   image: "/assets/images/blog/webp/software-modernization-blog.webp",
   content: ["<p class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base'>Software systems are living entities that continuously evolve. Yet, documentation frequently lags behind, leading to a disconnect between what is written and what is actually implemented. Developers might find themselves reading outdated guidelines, following obsolete workflows, or referencing code examples that no longer work. This misalignment not only confuses the team but also creates technical debt, as maintaining such documentation requires additional effort later.</p>"]
  },
  {
    title:"Strategies for Effective Software Maintenance",
    image: "/assets/images/blog/webp/software-modernization-blog.webp",
    content: ["<p class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base'>An effective strategy lies in not merely enforcing a documentation best practice policy withing the organization but to leverage the power of GenAI to aid the developers in automating these mundane tasks.</p>",
      "<P class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base'>Addressing these challenges requires a multi-faceted approach:</P>",
      "<ul><li class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base list-disc'><strong>Developer wiki for onboarding: </strong>You can generate detailed documentation for existing code using AI to product high-quality onboarding wiki that new team members can use to quickly ramp up</li></ul>",
      "<ul><li class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base list-disc'><strong>In-line Comment generation into the Development Process: </strong>Leverage AI to generate in-line comments and descriptions for your code during development.</li></ul>",
     "<ul><li class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base list-disc'><strong>Pull Request descriptions: </strong>Leveraging AI in the pull request process can not only speeds up reviews but also ensures that every PR is accompanied by consistent, up-to-date insights.</li></ul>",
       "<ul><li class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base list-disc'><strong>Troubleshooting or Livesite Management: </strong> AI enhances incident response by surfacing relevant fixes, predicting issues from historical data, and reducing MTTR through smarter search capabilities. AI tools can generate incident response playbooks, logs of past issues, and troubleshooting guides enables engineers to resolve production incidents quickly.</li></ul>",
       "<ul><li class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base list-disc'><strong>Cross-Team Collaboration: </strong>For projects involving multiple teams (e.g., frontend, backend, DevOps), a wiki can serve as a shared source of truth for inter-team dependencies, API contracts, and integration points. You can use AI tools to identify and document such interfaces or contracts where the code has some external dependency</li></ul>",
      "<ul><li class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base ist-disc'><strong>DevOps Simplification: </strong>Leverage AI tools that integrate with your CI/CD pipelines to flag outdated documentation or discrepancies between the documented processes and the current state of the code. They can detail the CI/CD pipeline configuration, deployment scripts, and rollback procedures ensuring that automated workflows are transparent and reproducible, even for engineers unfamiliar with the setup.</li></ul>",
    ]
  },
   {
    title:"The Road Ahead",
   image: "/assets/images/blog/webp/software-modernization-blog.webp",
     content: ["<p class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base'>In an industry where agility and rapid iteration are key, outdated documentation can become a significant bottleneck. By recognizing the impact of slow ramp-up times, the loss of tribal knowledge, and the risks of misaligned documentation, organizations can proactively implement strategies to overcome these challenges.</p>",
      "<p class='mt-6 font-normal text-alabaster opacity-90 lg:max-w-[621px] leading-160 text-xs sm:text-sm md:text-base'>Embracing a culture of leveraging AI for radical improvements in code documentation will not only ease the transition for new developers but also safeguard the critical knowledge that drives your organization forward. At AdaptsAI, we are enabling these workflows for software engineering teams which strive for higher agility, efficiency, and resiliency to tackle the challenges of tomorrow.</p>"
   ]
 },

];
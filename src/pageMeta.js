import { ROUTES } from "./routes.js";

// [title, description] for each page in routes.js. scripts/generate-pages.mjs writes them
// into the HTML at build time. The homepage keeps the ones in index.html.
export const PAGES = {
  ABOUT: ["About Us", "Meet the team behind Grandma's Hive, working across digital strategy, digital design and development."],
  WORK: ["Our Work", "Selected work from Grandma's Hive: GTM OS, Simplified Management, GTM Publications and our podcast studio."],
  INSIGHTS: ["Insights", "Notes from Grandma's Hive on immersive web experiences, artificial intelligence and modern design systems."],
  CONTACT: ["Contact", "Talk to Grandma's Hive about your next marketing, strategy, design or technology project."],
  SERVICES: ["Services", "Strategy, design and development, content production and distribution from Grandma's Hive."],
  SERVICE_1: ["GTM OS: Customer Relationship Platform", "GTM OS is a CRM platform that helps businesses manage customer relationships, streamline sales pipelines and automate workflows."],
  SERVICE_2: ["Design and Development", "Digital products, websites and platforms that balance user experience, performance and long-term growth."],
  SERVICE_3: ["Podcast, Video and Content Production", "Podcasts, video, motion graphics and campaign assets, with planning, production, editing and delivery under one roof."],
  SERVICE_4: ["WebGL Development", "3D experiences built with WebGL that run directly in the browser."],
  SERVICE_5: ["Strategy", "We help businesses define what they're building, who it's for, and how it gets to market."],
  SERVICE_6: ["Brand Identity", "Brand identity that resonates with your audience and tells your story across every touchpoint."],
  SERVICE_7: ["Mobile App Development", "Mobile applications for iOS and Android, with native performance and cross-platform efficiency."],
  SERVICE_8: ["E-commerce Development", "E-commerce platforms with seamless shopping experiences that scale with your business."],
  SERVICE_9: ["Distribution and Paid Media", "We help brands connect content, campaigns and audiences through strategic distribution and performance-focused execution."],
  SERVICE_10: ["Cloud Solutions", "Migrate and manage your infrastructure on AWS, Azure and Google Cloud."],
  WORK_FANTOM: ["Simplified Management", "A project focused on simplifying operations, bringing processes and business systems into one place."],
  WORK_WING: ["GTM Publications", "A network of vertical newsrooms covering MarTech, FinTech, HRTech, CyberTech and SalesTech."],
  WORK_SWISHER: ["Podcast Studio", "A studio for conversations with founders, operators and the people feeding the trends."],
  PRIVACY: ["Privacy Policy", "How Grandma's Hive LLP collects, uses and protects your information."],
  TERMS: ["Terms and Conditions", "The terms that apply when you use the Grandma's Hive website and services."],
  REFUNDS: ["Refund and Cancellation Policy", "How refunds and cancellations work for Grandma's Hive services."],
};

export const HOME_TITLE = "Grandma's Hive: Marketing, Strategy, Design and Technology";
export const pageTitle = title => `${title} | Grandma's Hive`;

const titleByPath = Object.fromEntries(Object.entries(PAGES).map(([key, [title]]) => [ROUTES[key], pageTitle(title)]));
export const titleForPath = path => titleByPath[path.replace(/\/+$/, "")] || HOME_TITLE;

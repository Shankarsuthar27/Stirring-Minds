import "dotenv/config";
import { connectDB } from "../config/db";
import Deal from "../models/Deal";

const MONGO_URI = process.env.MONGO_URI as string;

const deals = [
  {
    title: "AWS Credits for Startups",
    description: "Get up to $5,000 in AWS credits to scale your startup infrastructure.",
    partnerName: "Amazon Web Services",
    partnerUrl: "https://aws.amazon.com",
    category: "cloud",
    accessLevel: "locked",
    eligibility: "Verified startups only. Must have a company website and domain email."
  },
  {
    title: "Notion Pro 6 Months",
    description: "Organize your product, docs, and tasks with Notion Pro for free.",
    partnerName: "Notion",
    partnerUrl: "https://www.notion.so",
    category: "productivity",
    accessLevel: "public",
    eligibility: "Available to all registered users."
  },
  {
    title: "Mixpanel Growth Plan Discount",
    description: "50% off analytics plan for 3 months for early-stage startups.",
    partnerName: "Mixpanel",
    partnerUrl: "https://mixpanel.com",
    category: "analytics",
    accessLevel: "locked",
    eligibility: "Verified users only. Startup should be < 2 years old."
  }
];

(async () => {
  await connectDB(MONGO_URI);

  await Deal.deleteMany({});
  await Deal.insertMany(deals);

  console.log("Seeded deals successfully");
  process.exit(0);
})();

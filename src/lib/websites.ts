/*
  Content for /websites, the page for business owners who want their whole
  online presence handled: website, social media and Meta ads.
  Edit copy, prices and terms here; the page reads everything from this file.
  businessEmail is the address this page and its quote form use (the home
  page uses site.email). Plans sell the three services alone
  (singlePlans) or together (comboPlans). Prices are USD "from" amounts;
  while a price is null its card shows "Fixed quote" instead. Each
  work entry lists only what was really handled for that client, and results
  are stated without numbers until the client's figures can be published.
  waLink builds the WhatsApp chat link
  with the message already typed; the page adds where the click came from
  (hero, floating, final) and any ?ref= tag so you can see each lead's source.
*/

export const businessEmail = "hello@labibkamran.com";
export const whatsappNumber = "923080002798";
export const whatsappMessage = "Hi Labib, I'd like help with my business online";

export function waLink(extra?: string) {
  const text = extra ? `${whatsappMessage} (${extra})` : whatsappMessage;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const hero = {
  label: "Websites, Meta ads and social media",
  headline: "Your website, Instagram and ads, built to bring sales",
  sub: "I handle the whole online side of your business. I build the website, run your Instagram and other social pages, and set up the Meta ads that send buyers to it. My clients are in Pakistan, Dubai, Canada and the US.",
  trust: ["One person for all of it", "Fixed quotes", "Clients in 4 countries"],
};

export const proof = {
  line: "Businesses in Pakistan · UAE · Canada · US",
  names: ["New Galaxy Furniture", "Soho Interior", "Bridgewater", "Fix Cheetah", "PlutoSec", "The Cyber Security"],
};

export type Pillar = {
  icon: "globe" | "social" | "ads";
  title: string;
  copy: string;
  includes: string[];
};

export const pillars: Pillar[] = [
  {
    icon: "globe",
    title: "Website",
    copy: "The place every post and ad leads to. It loads fast, works on a phone, and makes it easy to buy, book or message you.",
    includes: ["Online store, booking or business site", "WhatsApp and enquiry forms", "Search engine basics (SEO)", "Hosting and updates"],
  },
  {
    icon: "social",
    title: "Social media",
    copy: "An Instagram page that looks like a real, active business when a customer checks you out. The same goes for any other platform you need.",
    includes: ["Instagram, Facebook, TikTok and others", "Profile setup and branding", "Post and reel planning", "Regular posting"],
  },
  {
    icon: "ads",
    title: "Meta ads",
    copy: "Facebook and Instagram ads that put your products in front of people likely to buy, and send them to your site or WhatsApp.",
    includes: ["Campaign setup and targeting", "Ad designs and copy", "Tracking on your website", "Ongoing testing and tuning"],
  },
];

export type Service = {
  icon: "globe" | "calendar" | "cart" | "target" | "gauge" | "shield";
  title: string;
  copy: string;
  example?: { label: string; href: string };
};

export const services: Service[] = [
  {
    icon: "globe",
    title: "Business website",
    copy: "A fast, mobile-friendly site that explains what you do and turns visitors into calls and enquiries. Up to 8 pages, contact form and basic SEO.",
    example: { label: "plutosec.ca", href: "https://plutosec.ca" },
  },
  {
    icon: "calendar",
    title: "Booking website",
    copy: "Customers book appointments or service calls online, pick a time, and you get notified straight away.",
    example: { label: "fixcheetah.com", href: "https://fixcheetah.com" },
  },
  {
    icon: "cart",
    title: "Online store",
    copy: "Sell products online with card payments, delivery options and an admin panel you can run yourself.",
    example: { label: "newgalaxyfurnitures.com", href: "https://newgalaxyfurnitures.com" },
  },
  {
    icon: "target",
    title: "Lead-generation page",
    copy: "One focused page that collects enquiries and sends them to your email, WhatsApp or CRM.",
    example: { label: "bridgewater.ae", href: "https://bridgewater.ae" },
  },
  {
    icon: "gauge",
    title: "Redesign and speed fix",
    copy: "Your current site rebuilt to load fast, look current and work properly on phones.",
  },
  {
    icon: "shield",
    title: "Website care",
    copy: "Hosting, updates, backups and small changes every month, so you never have to think about it.",
  },
];

export type Work = {
  name: string;
  domain: string;
  href: string;
  business: string;
  line: string;
  handled: string[];
  result?: string;
  /** Instagram handle, without the @. */
  instagram?: string;
  desktop: string;
  phone?: string;
};

/** Clients where I handled more than the website; shown first, as large cards. */
export const growthWork: Work[] = [
  {
    name: "New Galaxy Furniture",
    domain: "newgalaxyfurnitures.com",
    href: "https://newgalaxyfurnitures.com",
    business: "Furniture store, Pakistan",
    line: "An online store for beds, sofas, dining sets and custom orders, with Meta ads bringing buyers to it.",
    handled: ["Online store", "Meta ads"],
    result: "Sales went up once the ads were running.",
    instagram: "newgalaxyfurnituress",
    desktop: "/clients/newgalaxy.webp",
    phone: "/websites/newgalaxy-phone.webp",
  },
  {
    name: "Soho Interior",
    domain: "sohointerior.pk",
    href: "https://sohointerior.pk",
    business: "Furniture and interior design, Islamabad",
    line: "A store and design-studio site that sells furniture and takes consultation requests, promoted with Meta ads.",
    handled: ["Online store", "Meta ads"],
    result: "The ads brought a solid rise in sales.",
    instagram: "sohointerior.pk",
    desktop: "/clients/sohointerior.webp",
    phone: "/websites/sohointerior-phone.webp",
  },
  {
    name: "Bridgewater Estates",
    domain: "bridgewater.ae",
    href: "https://bridgewater.ae",
    business: "Off-plan real estate, Dubai",
    line: "The full setup: a lead-generation website, the brand's Instagram, and the Meta ads that bring in property buyers.",
    handled: ["Website", "Instagram", "Meta ads"],
    result: "Website, Instagram and ads work as one, with solid results in sales.",
    instagram: "bridgewater_estates",
    desktop: "/clients/bridgewater.webp",
    phone: "/websites/bridgewater-phone.webp",
  },
];

export const work: Work[] = [
  {
    name: "Fix Cheetah",
    domain: "fixcheetah.com",
    href: "https://fixcheetah.com",
    business: "Appliance repair company, British Columbia, Canada",
    line: "Booking website where customers request a repair visit online.",
    handled: ["Booking website"],
    desktop: "/clients/fixcheetah.webp",
    phone: "/websites/fixcheetah-phone.webp",
  },
  {
    name: "Fix Cheetah Parts",
    domain: "shop.fixcheetah.com",
    href: "https://shop.fixcheetah.com",
    business: "The same company's parts store, Canada",
    line: "Online store for appliance parts, shipping within Canada.",
    handled: ["Online store"],
    desktop: "/clients/fixcheetah-shop.webp",
    phone: "/websites/fixcheetah-shop-phone.webp",
  },
  {
    name: "PlutoSec",
    domain: "plutosec.ca · plutosec.us",
    href: "https://plutosec.ca",
    business: "Cybersecurity company, Canada and US",
    line: "Company websites for two markets.",
    handled: ["Business website"],
    desktop: "/clients/plutosec.webp",
  },
  {
    name: "The Cyber Security",
    domain: "thecybersecurity.ca",
    href: "https://thecybersecurity.ca",
    business: "Cybersecurity course, Toronto",
    line: "Course website.",
    handled: ["Business website"],
    desktop: "/clients/thecybersecurity.webp",
    phone: "/websites/thecybersecurity-phone.webp",
  },
];

export const why = [
  {
    icon: "user" as const,
    title: "One person for the whole thing",
    copy: "You don't need a developer, a social media manager and an ads agency who never talk to each other. You message me.",
  },
  {
    icon: "target" as const,
    title: "Ads that land on a site built for them",
    copy: "People tap an ad on their phone and expect the product straight away. I build the page and the ad together, so nobody gets lost in between.",
  },
  {
    icon: "receipt" as const,
    title: "A fixed quote before work starts",
    copy: "You know the price, the timeline and what is covered each month up front.",
  },
  {
    icon: "shield" as const,
    title: "Real engineering behind it",
    copy: "I also build the backend of an AI system used by Pakistan's National Accountability Bureau, so your site gets the same care for security and reliability.",
  },
];

export const steps = [
  { title: "Quick call", time: "15 minutes", copy: "Your business, your customers, and what is and isn't working online today." },
  { title: "Plan and fixed quote", time: "Within 48 hours", copy: "What you need from website, social media and ads, with price and timeline in writing." },
  { title: "Build and launch", time: "Preview link", copy: "I build the site, get your social pages ready, and you review everything before it goes live." },
  { title: "Run and improve", time: "Every month", copy: "Posts go out, ads run, and I put more behind what is bringing you sales." },
];

export type Plan = {
  name: string;
  bestFor: string;
  /** Which of the three services the plan covers. */
  covers: { website: boolean; social: boolean; ads: boolean };
  includes: string[];
  billing: "One-time project" | "Monthly" | "Project, then monthly";
  /** USD "from" amount; null shows "Fixed quote". */
  price: number | null;
  example?: string;
  recommended?: boolean;
};

export const singlePlans: Plan[] = [
  {
    name: "Website only",
    bestFor: "You need a site, or a better one, and already have customers coming in",
    covers: { website: true, social: false, ads: false },
    includes: ["Business site, booking site or online store", "Built for phones first", "WhatsApp and enquiry forms", "Basic SEO and launch on your domain"],
    billing: "One-time project",
    price: null,
    example: "Fix Cheetah, PlutoSec",
  },
  {
    name: "Instagram only",
    bestFor: "Your page is quiet, or doesn't look like the business you run",
    covers: { website: false, social: true, ads: false },
    includes: ["Profile setup and branding", "Post and reel planning", "Regular posting", "Facebook, TikTok or others on request"],
    billing: "Monthly",
    price: null,
  },
  {
    name: "Meta ads only",
    bestFor: "You have a site or a WhatsApp number and want more buyers",
    covers: { website: false, social: false, ads: true },
    includes: ["Facebook and Instagram campaigns", "Audience targeting", "Ad designs and copy", "Results you can follow each month"],
    billing: "Monthly",
    price: null,
  },
];

export const comboPlans: Plan[] = [
  {
    name: "Instagram + Meta ads",
    bestFor: "You sell through Instagram or WhatsApp and don't need a website yet",
    covers: { website: false, social: true, ads: true },
    includes: ["Everything in Instagram only", "Everything in Meta ads only", "Ads lead to a page that looks active", "Your best posts can become ads"],
    billing: "Monthly",
    price: null,
  },
  {
    name: "Website + Instagram + Meta ads",
    bestFor: "You want your whole online presence handled by one person",
    covers: { website: true, social: true, ads: true },
    includes: ["A new website or online store", "Instagram and other platforms", "Meta ads that lead to your site", "Tracking from ad to enquiry or order"],
    billing: "Project, then monthly",
    price: null,
    example: "Bridgewater Estates",
    recommended: true,
  },
  {
    name: "Website + Meta ads",
    bestFor: "You handle your own posts and want a site that sells, with ads sending buyers to it",
    covers: { website: true, social: false, ads: true },
    includes: ["A new website or online store", "Meta ads that lead to your site", "Pages built to match each ad", "Tracking from ad to enquiry or order"],
    billing: "Project, then monthly",
    price: null,
    example: "New Galaxy Furniture, Soho Interior",
  },
];

/** What "a website" means in any plan above that includes one. */
export const websiteSizes = [
  { name: "Starter", detail: "Up to 5 pages with a contact form, WhatsApp button and basic SEO. For new and small businesses." },
  { name: "Business", detail: "Up to 10 pages with a booking or quote form, email notifications, analytics and speed tuning. For service businesses." },
  { name: "Store", detail: "Product catalog, card payments, delivery options, order emails and an admin panel. For selling products online." },
];

export const carePlan = {
  name: "Website care",
  bestFor: "A monthly add-on for any site, including ones I didn't build",
  includes: ["Hosting", "Updates", "Backups", "Uptime checks", "Changes as you need them"],
};

export const faqs = [
  {
    q: "Do you only build websites?",
    a: "No. I build the website, manage Instagram and other social media, and run Meta ads on Facebook and Instagram. You can take all of it or just the part you need.",
  },
  {
    q: "Which businesses have you run Meta ads for?",
    a: "New Galaxy Furniture and Soho Interior in Pakistan, and Bridgewater Estates, a real estate brokerage in Dubai. I also built their websites, and I handled Instagram for Bridgewater.",
  },
  {
    q: "Can you guarantee sales from ads?",
    a: "No, and be careful with anyone who does. Results depend on your product, price and budget. What I do is test different ads, drop the ones that don't sell, and put the budget behind the ones that do.",
  },
  {
    q: "Can I start with one service and add the others later?",
    a: "Yes. Start with only the website, only Instagram or only Meta ads, and I'll quote the next part when you want it.",
  },
  {
    q: "Is the ad budget included in your price?",
    a: "No. My quote covers the work. What you spend on ads goes to Meta, and you decide how much that is.",
  },
  {
    q: "How long does a website take?",
    a: "Most business websites take 2 to 4 weeks from the agreed plan to launch. Online stores take longer. Your quote includes a date.",
  },
  { q: "How do payments work?", a: "50% to start and 50% at launch, by bank transfer, Wise or Payoneer." },
  { q: "Do I own the website?", a: "Yes. The domain, the content and the code are yours." },
  {
    q: "Can I edit the site myself?",
    a: "Yes. I can set up a simple editor for your text and images and show you how to use it.",
  },
  {
    q: "Do you handle hosting and the domain?",
    a: "Yes. I can set up both, or work with the ones you already have.",
  },
  {
    q: "You're in Pakistan. How does that work across time zones?",
    a: "I already work with clients in Pakistan, Dubai, Canada and the US. We agree on call times that suit you, and I reply to messages the same day.",
  },
  {
    q: "I already have a website. Can you help?",
    a: "Yes. I can run your social media and ads with the site you have, redesign it, speed it up, or take over its maintenance.",
  },
  {
    q: "What happens after the website launches?",
    a: "I fix any bugs free for 30 days. After that you can join the monthly website care plan or pay per change.",
  },
];

export const needOptions = [
  ...[...singlePlans, ...comboPlans].map((p) => p.name),
  "Website redesign",
  carePlan.name,
  "Not sure yet",
];

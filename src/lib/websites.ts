/*
  Content for /websites, the page for business owners who want a website.
  Edit copy, prices and terms here; the page reads everything from this file.
  businessEmail is the address this page and its quote form use (the home
  page uses site.email). Prices are USD "from" amounts; while a price is null its card shows
  "Fixed quote" instead of a number, or its priceNote when it has one (the
  care plan is priced by the work each client wants covered). waLink builds the WhatsApp chat link
  with the message already typed; the page adds where the click came from
  (hero, floating, final) and any ?ref= tag so you can see each lead's source.
*/

export const businessEmail = "hello@labibkamran.com";
export const whatsappNumber = "923080002798";
export const whatsappMessage = "Hi Labib, I'm interested in a website for my business";

export function waLink(extra?: string) {
  const text = extra ? `${whatsappMessage} (${extra})` : whatsappMessage;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const hero = {
  label: "Websites for small and medium businesses",
  headline: "Websites that bring you customers, not just visitors",
  sub: "I design and build booking sites, online stores and business websites for companies in Canada, the US and Dubai. You get a fast, mobile-friendly site, a fixed quote, and one developer who answers your messages.",
  trust: ["Fixed quotes", "Replies the same day", "Clients in 3 countries"],
};

export const proof = {
  line: "Live sites for businesses in Canada · US · UAE",
  names: ["Fix Cheetah", "Bridgewater", "PlutoSec", "The Cyber Security"],
};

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
    example: { label: "shop.fixcheetah.com", href: "https://shop.fixcheetah.com" },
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
  domain: string;
  href: string;
  business: string;
  line: string;
  desktop: string;
  phone?: string;
};

export const work: Work[] = [
  {
    domain: "fixcheetah.com",
    href: "https://fixcheetah.com",
    business: "Appliance repair company, British Columbia, Canada",
    line: "Booking website where customers request a repair visit online.",
    desktop: "/clients/fixcheetah.webp",
    phone: "/websites/fixcheetah-phone.webp",
  },
  {
    domain: "shop.fixcheetah.com",
    href: "https://shop.fixcheetah.com",
    business: "The same company's parts store, Canada",
    line: "Online store for appliance parts, shipping within Canada.",
    desktop: "/clients/fixcheetah-shop.webp",
    phone: "/websites/fixcheetah-shop-phone.webp",
  },
  {
    domain: "bridgewater.ae",
    href: "https://bridgewater.ae",
    business: "Off-plan real estate, Dubai",
    line: "Lead-generation site that collects buyer enquiries.",
    desktop: "/clients/bridgewater.webp",
    phone: "/websites/bridgewater-phone.webp",
  },
  {
    domain: "plutosec.ca · plutosec.us",
    href: "https://plutosec.ca",
    business: "Cybersecurity company, Canada and US",
    line: "Company websites for two markets.",
    desktop: "/clients/plutosec.webp",
  },
  {
    domain: "thecybersecurity.ca",
    href: "https://thecybersecurity.ca",
    business: "Cybersecurity course, Toronto",
    line: "Course website.",
    desktop: "/clients/thecybersecurity.webp",
    phone: "/websites/thecybersecurity-phone.webp",
  },
];

export const why = [
  {
    icon: "user" as const,
    title: "One developer, start to finish",
    copy: "You talk to the person who builds your site. No account managers, no handoffs.",
  },
  {
    icon: "phone" as const,
    title: "Built for phones first",
    copy: "Most of your customers see your site on a phone, so every page is built and tested on one.",
  },
  {
    icon: "receipt" as const,
    title: "A fixed quote before work starts",
    copy: "You know the price and the timeline up front.",
  },
  {
    icon: "shield" as const,
    title: "Experience beyond websites",
    copy: "I also build the backend of an AI system used by Pakistan's National Accountability Bureau, so your site gets the same care for security and reliability.",
  },
];

export const steps = [
  { title: "Quick call", time: "15 minutes", copy: "Your business, your customers and what the site must do." },
  { title: "Plan and fixed quote", time: "Within 48 hours", copy: "Pages, features, timeline and price, in writing." },
  { title: "Design and build", time: "Preview link", copy: "A preview you can open and comment on at any time." },
  { title: "Launch and support", time: "On your domain", copy: "I put the site live, show you how to update it, and stay on for fixes." },
];

export type Package = {
  name: string;
  bestFor: string;
  includes: string[];
  price: number | null;
  per?: string;
  priceNote?: { label: string; detail: string };
  recommended?: boolean;
};

export const packages: Package[] = [
  {
    name: "Starter",
    bestFor: "New or small businesses that need to look professional online",
    includes: ["Up to 5 pages", "Mobile-friendly design", "Contact form", "WhatsApp button", "Basic SEO", "Launch on your domain"],
    price: null,
  },
  {
    name: "Business",
    bestFor: "Service businesses that want bookings or leads",
    includes: [
      "Up to 10 pages",
      "Booking or quote form",
      "Email notifications",
      "Google Business Profile link",
      "Analytics",
      "Speed tuning",
    ],
    price: null,
    recommended: true,
  },
  {
    name: "Store",
    bestFor: "Businesses selling products online",
    includes: ["Product catalog", "Card payments", "Delivery options", "Order emails", "Admin panel"],
    price: null,
  },
];

export const carePlan: Package = {
  name: "Care plan",
  bestFor: "Any site, including ones I didn't build",
  includes: ["Hosting", "Updates", "Backups", "Uptime checks", "Changes as you need them"],
  price: null,
  per: "month",
  priceNote: { label: "Based on your needs", detail: "Priced by the work you want covered each month" },
};

export const faqs = [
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
    a: "I already work with clients in Canada, the US and Dubai. We agree on call times that suit you, and I reply to messages the same day.",
  },
  {
    q: "I already have a website. Can you help?",
    a: "Yes. I can redesign it, speed it up, or take over its maintenance.",
  },
  {
    q: "What happens after launch?",
    a: "I fix any bugs free for 30 days. After that you can join the monthly care plan or pay per change.",
  },
];

export const needOptions = [
  "New website",
  "Booking site",
  "Online store",
  "Landing page",
  "Redesign",
  "Care plan",
  "Not sure yet",
];

export interface ChannelItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  iconName:
    | "map-pin"
    | "instagram"
    | "facebook"
    | "globe"
    | "search"
    | "building-2";
}

export interface StepItem {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const heroContent = {
  eyebrow: "SARAL DIGITAL BY SARAL ONE",
  headline: "Manage your digital presence from one dashboard.",
  description:
    "Manage your Google Business Profile, Instagram, Facebook, website and local SEO activities in one place. Use AI-powered tools to plan content, automate routine tasks and stay connected with your customers.",
  primaryCta: { label: "Book a Free Demo", href: "/contact" },
  secondaryCta: { label: "Explore Features", href: "/features" },
  trustPoints: [
    "Manage multiple digital channels.",
    "Automate repetitive marketing tasks.",
    "Support for multiple business locations.",
  ],
} as const;

export const walkthroughContent = {
  heading: "See Saral Digital in action.",
  description:
    "A quick walkthrough of how your business can manage its digital presence and marketing activity from one dashboard.",
  placeholderTitle: "Product Walkthrough Video",
  placeholderSubtitle:
    "Interactive walkthrough video coming soon. Book a live demo for a guided tour of the Saral Digital workspace.",
} as const;

export const digitalChannels: ChannelItem[] = [
  {
    id: "google-business-profile",
    title: "Google Business Profile Management",
    description:
      "Keep your business details, profile posts, photos, and customer reviews organised and up to date from one place.",
    badge: "Local Discovery",
    iconName: "map-pin",
  },
  {
    id: "instagram-management",
    title: "Instagram Management",
    description:
      "Plan posts, schedule content where supported, and manage Instagram comments and messages without switching tools.",
    badge: "Social Channel",
    iconName: "instagram",
  },
  {
    id: "facebook-management",
    title: "Facebook Management",
    description:
      "Maintain an active Facebook business page with scheduled updates, AI-assisted captions, and unified inbox responses.",
    badge: "Social Channel",
    iconName: "facebook",
  },
  {
    id: "website-management",
    title: "Website Management",
    description:
      "Create and manage your business website, connect your own domain, and keep business information consistent.",
    badge: "Web Presence",
    iconName: "globe",
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description:
      "Track local keywords, monitor competitor activity, and keep your local business signals structured and consistent.",
    badge: "Search Visibility",
    iconName: "search",
  },
  {
    id: "multi-location-management",
    title: "Multi-location Management",
    description:
      "Oversee multiple business branches or storefronts from a single dashboard with location-level organisation.",
    badge: "Multi-Branch",
    iconName: "building-2",
  },
];

export const socialAutomationContent = {
  eyebrow: "Social Media Automation",
  heading: "Plan, create and manage social content with AI.",
  description:
    "Keep your social channels active without spending hours every week drafting posts or switching between apps.",
  features: [
    "AI-powered social media post assistance",
    "Content planning and scheduling",
    "Automated publishing where supported",
    "Comments and messages management",
    "Instagram and Facebook management",
  ],
} as const;

export const localSeoContent = {
  eyebrow: "Google Business Profile & Local SEO",
  heading: "Build a stronger local presence.",
  description:
    "Stay on top of how local customers find your business, read your reviews, and compare your profile with nearby competitors.",
  features: [
    "Google Business Profile management",
    "Google profile posts",
    "Review monitoring and management",
    "Local keyword tracking",
    "Competitor analysis",
    "Website updates using business profile information, if supported",
  ],
} as const;

export const websiteLeadContent = {
  eyebrow: "Website & Lead Capture",
  heading: "Give customers an easier way to find and contact you.",
  description:
    "Turn local discovery into direct enquiries with a clean business website, custom domain support, and built-in lead capture tools.",
  features: [
    "Business website creation and management",
    "Own domain connection",
    "Lead capture forms",
    "QR codes for offline-to-online discovery",
    "Hosting and website management where included in the selected plan",
  ],
} as const;

export const optionalAddonContent = {
  badge: "Optional Paid Add-on",
  heading: "Add WhatsApp messages for new leads.",
  description:
    "Connect optional WhatsApp messaging workflows for incoming enquiries from your digital channels. Availability and pricing are subject to your selected plan and product confirmation.",
  note: "Optional paid add-on — not included as a standard feature. Subject to actual product and pricing confirmation.",
} as const;

export const howItWorksSteps: StepItem[] = [
  {
    stepNumber: "01",
    title: "Connect your channels.",
    description:
      "Link your Google Business Profile, Instagram, Facebook, and website details inside your Saral Digital workspace.",
  },
  {
    stepNumber: "02",
    title: "Set up your content and preferences.",
    description:
      "Configure your business information, brand tone, target locations, and content preferences for AI-assisted drafting.",
  },
  {
    stepNumber: "03",
    title: "Manage and automate.",
    description:
      "Schedule social posts, publish profile updates where supported, respond to reviews and messages, and capture leads.",
  },
  {
    stepNumber: "04",
    title: "Review your activity.",
    description:
      "Monitor scheduled content, local keyword tracking, review activity, and incoming enquiries from one clear dashboard.",
  },
];

export const benefitsContent = {
  eyebrow: "Why Saral Digital",
  heading: "Spend less time managing separate marketing tasks.",
  description:
    "Built for businesses that want a practical, organised way to stay visible online without juggling disconnected tools.",
  items: [
    "Keep digital activities organised.",
    "Reduce repetitive marketing work.",
    "Stay active across supported channels.",
    "Manage multiple locations more easily.",
    "Make it easier for customers to find and contact your business.",
  ],
} as const;

export const demoCtaContent = {
  heading: "See how Saral Digital can fit your business.",
  description:
    "Book a walkthrough with the Saral One team to see how Saral Digital fits your channels, locations, and workflow.",
  primaryCta: { label: "Book a Free Demo", href: "/contact" },
  secondaryCta: {
    label: "Login to Saral Digital",
    href: "https://login.saralone.com",
  },
} as const;

export const faqItems: FaqItem[] = [
  {
    id: "what-is-saral-digital",
    question: "What is Saral Digital?",
    answer:
      "Saral Digital is a standalone digital presence management software product by Saral One. It brings Google Business Profile management, Instagram and Facebook management, website management, local SEO tracking, and lead capture together in one dashboard.",
  },
  {
    id: "channels-supported",
    question: "Which digital channels can I manage with Saral Digital?",
    answer:
      "You can manage your Google Business Profile, Instagram, Facebook, and business website from one workspace, along with local SEO monitoring and multi-location organisation.",
  },
  {
    id: "ai-social-content",
    question: "How does AI help with social media management?",
    answer:
      "Saral Digital provides AI-powered social media post assistance to help you plan and draft content, schedule posts, automate publishing where supported, and manage comments and messages for Instagram and Facebook.",
  },
  {
    id: "google-rankings",
    question: "Does Saral Digital guarantee #1 Google rankings?",
    answer:
      "No. Search rankings depend on many external factors controlled by search engines. Saral Digital helps you keep your Google Business Profile active, manage reviews, track local keywords, and monitor competitors so you can maintain a stronger, more consistent local presence.",
  },
  {
    id: "multiple-locations",
    question: "Can I manage multiple business locations?",
    answer:
      "Yes. Saral Digital supports multi-location management so businesses with more than one branch or storefront can organise profiles, updates, and local activity from a single dashboard.",
  },
  {
    id: "website-and-domain",
    question: "Can I create a business website and connect my own domain?",
    answer:
      "Yes. Saral Digital supports business website creation and management, connecting your own domain, lead capture forms, and QR codes. Hosting and website management are available where included in your selected plan.",
  },
  {
    id: "whatsapp-addon",
    question: "Is WhatsApp messaging for new leads included by default?",
    answer:
      "No. WhatsApp messaging for new leads is an optional paid add-on and is subject to actual product and pricing confirmation.",
  },
  {
    id: "how-to-get-started",
    question: "How do I get started or book a demo?",
    answer:
      "You can request a free demo using the enquiry form on our Book a Demo page. Existing users can sign in directly via login.saralone.com.",
  },
];

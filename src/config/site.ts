export const siteConfig = {
  name: "Saral Digital",
  fullName: "Saral Digital by Saral One",
  parentBrand: "Saral One",
  description:
    "Manage Google Business Profile, Instagram, Facebook, website and local SEO activities from one dashboard with Saral Digital by Saral One.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://digital.saralone.com",
  parentUrl: process.env.NEXT_PUBLIC_PARENT_URL || "https://saralone.com",
  loginUrl: process.env.NEXT_PUBLIC_LOGIN_URL || "https://login.saralone.com",
  demoBookingUrl:
    "https://crm.saralone.com/book/saralone/rahul-rajpoot/saral-digital-gmb-and-meta-automation-demo",
  demoPath: "/contact",
  parentContactUrl: "https://saralone.com/contact",
  navLinks: [
    { label: "Features", href: "/features" },
    { label: "Videos", href: "/videos" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "FAQ", href: "/faq" },
    { label: "Saral One Home", href: "https://saralone.com", external: true },
  ],
  footerLinks: {
    product: [
      { label: "Features", href: "/features" },
      { label: "Video Showcase", href: "/videos" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "FAQ", href: "/faq" },
      { label: "Book a Trial", href: "/contact" },
    ],
    platform: [
      { label: "Login to Saral Digital", href: "https://login.saralone.com", external: true },
      { label: "Saral One Home", href: "https://saralone.com", external: true },
      { label: "Contact", href: "/contact" },
    ],
  },
} as const;

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ChevronDown, Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";

type ToolPage = {
  title: string;
  category: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  description: string;
  image: string;
  alt: string;
  primary: string;
  secondary: string;
  benefits: { title: string; description: string }[];
  steps: { title: string; description: string }[];
  questions: { question: string; answer: string }[];
};

const tools: Record<string, ToolPage> = {
  "free-qr-code-generator": {
    title: "Free QR Code Generator", category: "Free Tool", eyebrow: "FREE QR CODE TOOL",
    headline: "Create QR codes,", highlight: "ready to share.",
    description: "Make a QR code for a website, contact detail, menu or campaign. Set up your code in a few steps and share it across print and digital channels.",
    image: "/images/gui/card-generator.svg", alt: "QR code generator preview", primary: "Create a QR code", secondary: "Explore all features",
    benefits: [
      { title: "Quick to create", description: "Turn a link or business destination into a QR code in a few simple steps." },
      { title: "Made for real use", description: "Share your code on packaging, menus, cards, posters and social channels." },
      { title: "Keep it on brand", description: "Give customers a clear, convenient path to the information they need." },
    ],
    steps: [{ title: "Choose a destination", description: "Add the website or information you want people to open." }, { title: "Prepare your code", description: "Set up the QR code for your campaign or business use." }, { title: "Share it anywhere", description: "Download and use it in print or digital materials." }],
    questions: [{ question: "What can I link to with a QR code?", answer: "You can direct people to a website, menu, contact details, social page or other online destination." }, { question: "Where can I use my QR code?", answer: "Use QR codes on print materials, product packaging, storefronts, menus and digital campaigns." }, { question: "Do customers need an app to scan it?", answer: "Most modern smartphones can scan QR codes with their built-in camera." }],
  },
  "dynamic-qr-code": {
    title: "Dynamic QR Code", category: "Sell & Earn", eyebrow: "DYNAMIC QR FOR BUSINESS",
    headline: "Print once,", highlight: "change the destination anytime.",
    description: "Create QR experiences that can keep up with your business. Update where a code sends people as offers, menus, products and campaigns change.",
    image: "/images/gui/card-dynamic.svg", alt: "Dynamic QR code product preview", primary: "Explore dynamic QR", secondary: "View pricing",
    benefits: [{ title: "Print once", description: "Put a single code on cards, packaging, labels or counter displays." }, { title: "Change the destination", description: "Refresh the page behind your code when your offer or information changes." }, { title: "Use it again", description: "Keep the same printed code useful across seasons, products and campaigns." }],
    steps: [{ title: "Create your code", description: "Choose the first page or experience to connect to your QR code." }, { title: "Put it to work", description: "Add the code to packaging, menus, signage or client materials." }, { title: "Update when needed", description: "Change the destination to match your latest business need." }],
    questions: [{ question: "What makes a QR code dynamic?", answer: "A dynamic QR code points to an editable destination, so you can update the page people reach after scanning." }, { question: "Do I need to reprint the code after an update?", answer: "The code can continue to be used when its destination changes, so existing print materials can stay in circulation." }, { question: "Who can use dynamic QR codes?", answer: "They work well for businesses and agencies managing menus, product information, reviews, offers and campaigns." }],
  },
  "instant-website": {
    title: "Instant Website", category: "Ready in 5 Minutes", eyebrow: "A BUSINESS WEBSITE, MADE SIMPLE",
    headline: "Your business website,", highlight: "ready in minutes.",
    description: "Give your business a clear online home with a streamlined website setup. Bring key details, services and contact options together in one link customers can use.",
    image: "/images/gui/card.svg", alt: "Instant website preview", primary: "Build your website", secondary: "See how it works",
    benefits: [{ title: "A proper online home", description: "Help customers find your services and business details in one place." }, { title: "A trustworthy first look", description: "Present essential information in a polished, easy-to-follow format." }, { title: "One link to share", description: "Send your website through messages, social profiles, print or a QR code." }],
    steps: [{ title: "Add your business details", description: "Bring together the information customers need to know." }, { title: "Choose your look", description: "Set up a clean page that fits your business and its services." }, { title: "Publish and share", description: "Put your website link to work across your customer touchpoints." }],
    questions: [{ question: "What do I need to get started?", answer: "Start with your business name, contact details and the services or information you want customers to see." }, { question: "Can I share the website on social media?", answer: "Yes. Share the website link through social profiles, messages, email or a QR code." }, { question: "Is this useful for a local business?", answer: "It is designed to help local businesses present their services, contact options and key details online." }],
  },
  "review-booster-qr": {
    title: "Review Booster QR", category: "Reputation", eyebrow: "MAKE CUSTOMER FEEDBACK EASIER",
    headline: "Turn great service into", highlight: "more reviews.",
    description: "Give happy customers a simple way to find your review page. Put a review QR code where feedback naturally happens—in store, after a visit or with an order.",
    image: "/images/gui/review-booster.webp", alt: "Review collection QR preview", primary: "Explore review tools", secondary: "Talk to our team",
    benefits: [{ title: "Make reviews easy", description: "Send customers straight to the place where they can share feedback." }, { title: "Ask at the right moment", description: "Place QR codes at counters, on receipts or in follow-up messages." }, { title: "Support your reputation", description: "Build a consistent habit of inviting customers to share their experience." }],
    steps: [{ title: "Choose your review page", description: "Connect the QR code to the review destination you want customers to visit." }, { title: "Add it to your customer journey", description: "Display it at checkout, on a standee, or with a service follow-up." }, { title: "Invite feedback", description: "Let customers scan and share their experience in a few taps." }],
    questions: [{ question: "Where should I place a review QR code?", answer: "Use it at checkout, on table displays, packaging, receipts or follow-up messages." }, { question: "Can I use it for more than one location?", answer: "You can create a customer feedback flow suited to your business locations and review destinations." }, { question: "Does the customer need to install anything?", answer: "Customers scan the code with their phone camera and continue to the linked review page." }],
  },
  "smart-digital-card": {
    title: "Smart Digital Card", category: "Smart Card", eyebrow: "A BETTER WAY TO SHARE CONTACTS",
    headline: "Your details,", highlight: "one scan away.",
    description: "Share your contact information, social profiles and business links from one digital card. Make it easy for new connections to find and save your details.",
    image: "/images/gui/nfc-smart-card.webp", alt: "Smart digital business card preview", primary: "Create a digital card", secondary: "Explore all features",
    benefits: [{ title: "Share in a moment", description: "Let people reach your key details from a QR code or card link." }, { title: "Keep everything together", description: "Bring contact information, social links and your website into one profile." }, { title: "Make a lasting impression", description: "Give introductions a polished, easy-to-remember next step." }],
    steps: [{ title: "Build your profile", description: "Add your name, role, contact details and important links." }, { title: "Choose how to share", description: "Use a digital link, QR code or compatible NFC card." }, { title: "Connect with people", description: "Let a quick scan make it easier to save and revisit your details." }],
    questions: [{ question: "What can I include on a digital card?", answer: "Include contact details, social profiles, a website and other useful business links." }, { question: "How do people open my card?", answer: "Share a link or let someone scan your QR code or tap a compatible NFC card." }, { question: "Can I use one for my team?", answer: "Digital cards are useful for individuals and teams who want a consistent way to share their information." }],
  },
  "bio-links-page": {
    title: "Bio Links Page", category: "Links & Website", eyebrow: "ALL YOUR IMPORTANT LINKS",
    headline: "One profile,", highlight: "all your links.",
    description: "Bring your website, social profiles, offers and key destinations together on one mobile-friendly page. Share a single link wherever your audience finds you.",
    image: "/images/gui/bio-link.webp", alt: "Bio links landing page preview", primary: "Create your links page", secondary: "Explore all features",
    benefits: [{ title: "One link to remember", description: "Give your audience one clear destination for your online presence." }, { title: "Keep links organised", description: "Put your most useful pages, profiles and actions together." }, { title: "Made for sharing", description: "Add your page to social bios, messages, campaigns and printed QR codes." }],
    steps: [{ title: "Add your destinations", description: "Collect your website, social profiles and important links." }, { title: "Arrange your page", description: "Put the most useful actions where visitors can find them quickly." }, { title: "Share one link", description: "Use your page wherever you want people to discover more." }],
    questions: [{ question: "What is a bio links page?", answer: "It is a single shareable page that brings together links to your website, social profiles and other destinations." }, { question: "Where can I share it?", answer: "Add the page to social profile bios, messages, email signatures and QR codes." }, { question: "Can I change the links later?", answer: "You can update the page as your campaigns, offers and online destinations change." }],
  },
  "smart-digital-menu": {
    title: "Smart Digital Menu", category: "Hospitality", eyebrow: "A MENU THAT IS EASY TO UPDATE",
    headline: "Make your menu", highlight: "ready for every table.",
    description: "Give guests a simple way to browse your menu from their phone. Keep dishes, descriptions and prices together in a digital experience that is easy to share.",
    image: "/images/gui/smart-menu.webp", alt: "Smart digital restaurant menu preview", primary: "Explore digital menus", secondary: "Talk to our team",
    benefits: [{ title: "Easy to browse", description: "Help guests see your dishes and offerings from their own phone." }, { title: "Simple to refresh", description: "Keep menu information current as your items and prices change." }, { title: "Made for hospitality", description: "Share your menu with a QR code on tables, counters or takeout materials." }],
    steps: [{ title: "Add your menu", description: "Bring your dishes, descriptions and prices into one page." }, { title: "Share the QR code", description: "Place it on tables, menus, counters or takeaway packaging." }, { title: "Keep it current", description: "Update the menu when items or prices change." }],
    questions: [{ question: "How do guests open the digital menu?", answer: "Guests scan a QR code with their phone camera and open the menu in their browser." }, { question: "Can I change items and prices?", answer: "The digital menu can be updated as your offerings and prices change." }, { question: "Who is it for?", answer: "It is suited to restaurants, cafes, hotels and other hospitality businesses." }],
  },
  "appointment-scheduling": {
    title: "Appointment Scheduling", category: "Bookings", eyebrow: "BOOKINGS THAT FIT YOUR DAY",
    headline: "Make it easier", highlight: "to book a time.",
    description: "Give customers a clear way to request or schedule an appointment. Share your booking link and make the next step easier for your team and customers.",
    image: "/images/gui/appointment-scheduling.webp", alt: "Appointment scheduling interface preview", primary: "Explore appointment tools", secondary: "Talk to our team",
    benefits: [{ title: "A clear booking path", description: "Let customers find the next step without searching through messages." }, { title: "Less back and forth", description: "Make it simpler to coordinate appointment requests and availability." }, { title: "Easy to share", description: "Put your booking link on your website, social profiles or digital card." }],
    steps: [{ title: "Set up your booking details", description: "Share the services and information customers need before booking." }, { title: "Make your link available", description: "Add the booking destination to the places customers already visit." }, { title: "Manage incoming requests", description: "Keep appointment conversations moving with a clear process." }],
    questions: [{ question: "Which businesses can use appointment scheduling?", answer: "It can support service businesses such as clinics, salons, consultants and local professionals." }, { question: "Can customers book from a link?", answer: "Share a booking destination through your website, social profiles or customer messages." }, { question: "Can I use it alongside my other tools?", answer: "Appointment links can sit alongside your other customer-facing pages and channels." }],
  },
  "composer-content-calendar": {
    title: "Composer & Content Calendar", category: "Publishing", eyebrow: "PLAN AND PUBLISH WITH CLARITY",
    headline: "Your content plan,", highlight: "all in one place.",
    description: "Draft posts, organise upcoming content and keep your publishing schedule visible. Give your team a more considered way to plan what goes live and when.",
    image: "/images/gui/social-planner.webp", alt: "Social publishing calendar preview", primary: "Explore publishing tools", secondary: "Explore all features",
    benefits: [{ title: "Plan ahead", description: "See upcoming posts and keep your publishing work organised." }, { title: "Create with context", description: "Work on content with the schedule and channel in view." }, { title: "Stay consistent", description: "Give your team a shared view of what is ready and what comes next." }],
    steps: [{ title: "Draft your content", description: "Write and prepare content for the channels you manage." }, { title: "Set your schedule", description: "Organise posts into a calendar your team can follow." }, { title: "Publish and review", description: "Keep publishing work visible as your plan moves forward." }],
    questions: [{ question: "What does a content calendar help with?", answer: "It gives your team a view of planned posts and helps organise publishing across channels." }, { question: "Can I plan content in advance?", answer: "Yes. Prepare upcoming content and place it on your publishing calendar." }, { question: "Who is this useful for?", answer: "It can help business owners, marketing teams and agencies coordinate publishing work." }],
  },
  "ai-agent-autopilot": {
    title: "AI Agent & Autopilot", category: "AI", eyebrow: "AI SUPPORT FOR EVERYDAY WORK",
    headline: "Let your AI agent", highlight: "handle the next step.",
    description: "Put AI to work across customer conversations and routine workflows. Support your team with faster responses, organised follow-ups and useful automation.",
    image: "/images/gui/ai-agent-autopilot.webp", alt: "AI agent and workflow automation preview", primary: "Explore AI automation", secondary: "Talk to our team",
    benefits: [{ title: "Respond sooner", description: "Support timely responses when new enquiries arrive." }, { title: "Keep work moving", description: "Connect routine steps and follow-ups into a clearer workflow." }, { title: "Support your team", description: "Give people more room to focus on conversations that need their attention." }],
    steps: [{ title: "Choose a workflow", description: "Identify a repeated customer or team task that could use support." }, { title: "Set the right context", description: "Define the information and actions that guide the AI experience." }, { title: "Review and improve", description: "Keep an eye on outcomes and refine the workflow as you learn." }],
    questions: [{ question: "What can an AI agent help with?", answer: "An AI agent can support customer responses, lead handling and routine workflow steps, depending on how it is configured." }, { question: "Can my team stay involved?", answer: "Yes. Teams can review conversations and take over when a customer needs personal attention." }, { question: "Can workflows be tailored?", answer: "Workflows can be shaped around your business process, channels and customer needs." }],
  },
};

export const toolSlugs = Object.keys(tools);

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = tools[slug];
  if (!tool) return buildPageMetadata({ title: "Tool Not Found", description: "Explore Saral Digital tools.", path: `/tools/${slug}` });
  return buildPageMetadata({ title: tool.title, description: tool.description, path: `/tools/${slug}` });
}

async function ToolPageContent({ params }: Props) {
  const { slug } = await params;
  const tool = tools[slug];
  if (!tool) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_90%_15%,#FFF0E5_0%,transparent_42%),radial-gradient(ellipse_at_0%_85%,#EAF1FC_0%,transparent_45%),#FFFFFF]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
          <div>
            <Link href="/features" className="text-sm font-semibold text-[#2878F0] hover:underline">Features / {tool.title}</Link>
            <p className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F06B21]"><Sparkles className="h-4 w-4" />{tool.eyebrow}</p>
            <h1 className="font-heading mt-4 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-[#0A1F4D] sm:text-5xl lg:text-6xl">{tool.headline} <span className="text-[#F47726]">{tool.highlight}</span></h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#52617A] sm:text-lg">{tool.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#F47726] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(244,119,38,0.2)] transition hover:bg-[#E96819]">{tool.primary}<ArrowRight className="h-4 w-4" /></Link>
              <Link href="/features" className="inline-flex min-h-12 items-center rounded-xl border border-[#DCE3EF] bg-white px-6 py-3 text-sm font-semibold text-[#172746] transition hover:border-[#2878F0]">{tool.secondary}</Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#52617A]">{["Built for growing businesses", "Simple to get started", "Support when you need it"].map((item) => <span key={item} className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-600" />{item}</span>)}</div>
          </div>
          <div className="relative flex min-h-[300px] items-center justify-center rounded-[28px] border border-[#E6EBF3] bg-white/80 p-6 shadow-[0_22px_60px_rgba(10,31,77,0.09)] sm:min-h-[400px] sm:p-10">
            <div aria-hidden="true" className="absolute inset-5 rounded-[22px] bg-[linear-gradient(135deg,#FFF4EB,#F0F5FF)]" />
            <Image src={tool.image} alt={tool.alt} width={760} height={600} priority className="relative h-auto max-h-[360px] w-full object-contain" sizes="(max-width: 1024px) 100vw, 48vw" />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F06B21]">WHY {tool.category.toUpperCase()}</p><h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0A1F4D] sm:text-4xl">Made to make your work easier</h2></div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">{tool.benefits.map((benefit, index) => <article key={benefit.title} className="rounded-2xl border border-[#E5EAF2] bg-white p-6 shadow-[0_8px_24px_rgba(10,31,77,0.04)] sm:p-7"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0E5] text-sm font-bold text-[#F06B21]">0{index + 1}</span><h3 className="font-heading mt-5 text-xl font-bold text-[#0A1F4D]">{benefit.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#52617A]">{benefit.description}</p></article>)}</div>
        </div>
      </section>

      <section className="py-14 sm:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F06B21]">HOW IT WORKS</p><h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0A1F4D] sm:text-4xl">A straightforward way to get started</h2></div><div className="mt-9 grid gap-4 md:grid-cols-3">{tool.steps.map((step, index) => <article key={step.title} className="relative rounded-2xl border border-[#E5EAF2] bg-white p-6 sm:p-7"><span className="text-sm font-bold text-[#F06B21]">STEP {index + 1}</span><h3 className="font-heading mt-4 text-xl font-bold text-[#0A1F4D]">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#52617A]">{step.description}</p></article>)}</div></div></section>

      <section className="bg-[#F5F7FB] py-14 sm:py-20"><div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"><h2 className="font-heading text-center text-3xl font-bold tracking-tight text-[#0A1F4D] sm:text-4xl">{tool.title} questions</h2><div className="mt-8 space-y-3">{tool.questions.map((item) => <details key={item.question} className="group rounded-2xl border border-[#E3E9F2] bg-white p-5 open:shadow-sm"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#172746]"><span>{item.question}</span><ChevronDown className="h-4 w-4 shrink-0 text-[#7D8796] transition group-open:rotate-180" /></summary><p className="mt-3 pr-8 text-sm leading-relaxed text-[#52617A]">{item.answer}</p></details>)}</div></div></section>

      <section className="bg-[linear-gradient(115deg,#FFF3EA,#F2F6FF)] py-14 sm:py-20"><div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F06B21]">SARAL DIGITAL</p><h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0A1F4D] sm:text-4xl">Put {tool.title.toLowerCase()} to work for your business</h2><p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#52617A]">Explore how Saral Digital can help you bring more of your customer-facing work together.</p><Link href="/contact" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#F47726] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#E96819]">Talk to our team<ArrowRight className="h-4 w-4" /></Link></div></section>
    </>
  );
}

export default function ToolPageRoute({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-white" />}>
      <ToolPageContent params={params} />
    </Suspense>
  );
}

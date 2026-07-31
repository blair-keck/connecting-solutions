/**
 * Central content source for the Connecting Solutions marketing site.
 *
 * All business copy lives here rather than being hardcoded in components so the
 * site reads as data-driven and a future migration to Contentstack is a matter
 * of swapping this module for a CMS fetch. Keep every value serializable
 * (strings, numbers, plain objects) — reference icons by their lucide-react name
 * rather than importing components, so the shape maps cleanly onto a CMS.
 */

/** Names of lucide-react icons used across the site. */
export type IconName =
  | "Gauge"
  | "Boxes"
  | "GitBranch"
  | "Layers"
  | "Rocket"
  | "Workflow"
  | "ArrowRight"
  | "Github"
  | "Linkedin"
  | "Mail";

export type NavLink = {
  label: string;
  href: string;
};

export type CallToAction = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  description: string;
  icon: IconName;
};

export type Project = {
  name: string;
  summary: string;
  /** Measurable, outcome-focused result — the headline of the case. */
  outcome: string;
  role: string;
  stack: string[];
};

export type Technology = {
  name: string;
  /** One-line note on how it's used, kept short. */
  note: string;
};

export const siteConfig = {
  name: "Connecting Solutions",
  tagline: "Modern Web Development, AI-Accelerated Delivery",
  description:
    "Connecting Solutions helps businesses modernize websites, migrate legacy platforms, and build faster developer workflows with Next.js, headless CMS, and AI-accelerated engineering.",
  url: "https://connecting-solutions.com",
  email: "bkeck@connecting-solutions.com",
  social: {
    github: "https://github.com/blair-keck",
    linkedin: "https://www.linkedin.com/in/blair-keck",
  },
} as const;

/**
 * Single source of truth for the "Schedule a Consultation" action — every CTA
 * reads from this, so swapping in a real booking link (e.g. Cal.com/Calendly)
 * later updates them all at once. For now it's a pre-filled mailto, so the
 * visitor lands on a started email instead of a blank one.
 */
export const scheduleUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
  "Consultation inquiry — Connecting Solutions",
)}&body=${encodeURIComponent(
  "Hi Blair,\n\nI'd like to talk about a project:\n\n• Company / site:\n• What we're trying to do:\n• Rough timeline:\n\nThanks!",
)}`;

export const nav = {
  links: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Technology", href: "#technology" },
    { label: "About", href: "#about" },
  ] satisfies NavLink[],
  cta: { label: "Schedule a Consultation", href: scheduleUrl },
} as const;

export const hero = {
  eyebrow: "Consulting for modern web teams",
  headline: ["Modern Web Development.", "AI-Accelerated Delivery."],
  subhead:
    "Connecting Solutions helps businesses modernize aging websites, migrate legacy platforms, and build developer workflows that ship faster — pairing senior engineering judgment with AI-accelerated delivery.",
  primaryCta: {
    label: "Schedule a Consultation",
    href: scheduleUrl,
  } satisfies CallToAction,
  secondaryCta: { label: "View My Work", href: "#work" } satisfies CallToAction,
} as const;

export const featuredWork = {
  heading: "Featured Work",
  subheading:
    "Selected engagements where modern architecture replaced legacy friction — measured by outcomes, not tech stacks.",
  projects: [
    {
      name: "SourceToYou",
      summary:
        "Rebuilt a marketing platform off a legacy CMS onto a modern headless architecture, giving the content team direct control and dramatically faster page delivery.",
      outcome: "Legacy platform fully migrated to a modern headless stack",
      role: "Lead frontend engineer & migration architect",
      stack: ["Next.js", "Contentstack", "shadcn/ui", "Tailwind", "Vercel"],
    },
    {
      name: "doTERRA",
      summary:
        "Built complex, enterprise-grade product pages from Figma to production React at speed, using AI-assisted development to compress build timelines without cutting quality.",
      outcome: "Figma-to-React product pages shipped rapidly at enterprise scale",
      role: "Content Architect, Enterprise web",
      stack: ["React", "TypeScript", "Contentstack", "Figma"],
    },
  ] satisfies Project[],
} as const;

export const services = {
  heading: "Services",
  subheading:
    "Focused on the work that moves the needle — modernizing the web experiences and the workflows that build them.",
  items: [
    {
      title: "Legacy Website Modernization",
      description:
        "Migrate aging sites off brittle legacy platforms onto a modern, maintainable stack — without losing content, SEO, or momentum.",
      icon: "Layers",
    },
    {
      title: "Next.js & React Development",
      description:
        "Production frontend engineering with Next.js, React, and TypeScript — fast, accessible, and built to scale with your team.",
      icon: "Rocket",
    },
    {
      title: "Headless CMS Architecture",
      description:
        "Design and implement headless content models — including Contentstack — that give editors control and developers clean APIs.",
      icon: "Boxes",
    },
    {
      title: "Frontend Architecture",
      description:
        "Component systems, design-system integration, and codebase structure that stays clean and easy to maintain as it grows.",
      icon: "GitBranch",
    },
    {
      title: "Performance Optimization",
      description:
        "Diagnose and fix the bottlenecks that hurt Core Web Vitals, conversion, and developer velocity alike.",
      icon: "Gauge",
    },
    {
      title: "AI-Accelerated Workflows",
      description:
        "Introduce AI-assisted engineering practices that speed up delivery where it makes sense — applied with judgment, not hype.",
      icon: "Workflow",
    },
  ] satisfies Service[],
} as const;

export const technologies = {
  heading: "Technology Stack",
  subheading:
    "The tools I reach for to build fast, durable, and maintainable web experiences.",
  items: [
    { name: "Next.js", note: "App Router, Server Components" },
    { name: "React", note: "Modern component architecture" },
    { name: "TypeScript", note: "Strict, end to end" },
    { name: "Tailwind CSS", note: "Design-system-driven styling" },
    { name: "shadcn/ui", note: "Accessible component foundation" },
    { name: "Contentstack", note: "Enterprise headless CMS" },
    { name: "Vercel", note: "Deployment & edge delivery" },
    { name: "Claude Code", note: "AI-accelerated engineering" },
  ] satisfies Technology[],
} as const;

export const about = {
  heading: "About Blair",
  paragraphs: [
    "I'm Blair Keck, a Content Architect at doTERRA and the consultant behind Connecting Solutions. I help companies modernize their websites, migrate off legacy platforms, and build the developer workflows that make shipping faster feel routine.",
    "My work spans enterprise Contentstack architecture, Figma-to-React development, and full legacy-to-Next.js migrations — most recently rebuilding the SourceToYou site on a modern headless stack. I use Claude Code professionally every day, which is how AI-accelerated delivery moved from a talking point to how I actually work.",
    "Connecting Solutions is where that experience is available to your team: senior engineering judgment focused on solving real business problems, not selling AI for its own sake.",
  ],
  highlights: [
    "Content Architect at doTERRA",
    "Enterprise Contentstack experience",
    "Next.js, React & TypeScript",
    "Daily Claude Code practitioner",
  ],
} as const;

export const cta = {
  heading: "Let's modernize what you've built.",
  subheading:
    "Whether it's a legacy migration, a performance problem, or a workflow that's slowing your team down — let's talk about where Connecting Solutions can help.",
  primary: {
    label: "Schedule a Consultation",
    href: scheduleUrl,
  } satisfies CallToAction,
} as const;

export const footer = {
  tagline: "Modern web development. AI-accelerated delivery.",
  nav: nav.links,
  social: [
    { label: "GitHub", href: siteConfig.social.github, icon: "Github" },
    { label: "LinkedIn", href: siteConfig.social.linkedin, icon: "Linkedin" },
    { label: "Email", href: `mailto:${siteConfig.email}`, icon: "Mail" },
  ] as { label: string; href: string; icon: IconName }[],
  copyright: `© ${new Date().getFullYear()} Connecting Solutions LLC. All rights reserved.`,
} as const;

# Connecting Solutions - Project Handoff

## Project Overview

This repository is the marketing website for Connecting Solutions LLC.

The goal is not to build a generic freelancer portfolio. The website should position Blair Keck as a senior consultant who helps companies modernize websites, migrate legacy platforms, improve developer workflows, and accelerate software delivery using AI.

The site should feel similar in quality and polish to Vercel, Linear, Stripe, or Raycast.

Design goals:

- Clean
- Premium
- Minimal
- Fast
- Accessible
- Mobile-first
- Lots of whitespace
- Strong typography
- No unnecessary animations
- No "AI hype"

The messaging should emphasize solving business problems rather than selling AI.

---

# About Blair

Blair is:

- Content Architect at doTERRA
- Enterprise experience with Contentstack CMS
- Experienced with Next.js, React, TypeScript and Vercel
- Uses Claude Code professionally every day
- Successfully migrated the SourceToYou website from a legacy platform to Next.js, Contentstack, shadcn/ui, Tailwind and Vercel
- Built complex Figma-to-React pages rapidly using AI-assisted development

Connecting Solutions is the consulting business that showcases these capabilities.

---

# Business Positioning

Primary positioning:

Modern Web Development.
AI-Accelerated Delivery.

Helping businesses modernize websites, migrate legacy platforms, improve developer workflows and build scalable digital experiences.

Services may include:

- Legacy website modernization
- Next.js / React development
- Headless CMS architecture
- Contentstack consulting
- Frontend architecture
- Performance optimization
- AI-assisted engineering workflows
- AI workflow automation where appropriate

Avoid positioning the company as "just another AI agency."

---

# Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui v4
- Lucide Icons
- Vercel
- GitHub

---

# Current Project Status

Completed:

✅ GitHub repository created

Repository:
https://github.com/blair-keck/connecting-solutions

✅ Local development environment

- Homebrew
- Node
- Git
- SSH authentication

✅ Next.js project initialized

✅ Tailwind CSS configured

✅ shadcn/ui initialized

Nova preset selected

Button component installed

Utilities configured

globals.css updated

✅ Repository pushed to GitHub

✅ Vercel project created

✅ Domain connected

connecting-solutions.com

www.connecting-solutions.com

Both show:

Valid Configuration

Automatic deployments from GitHub are working.

---

# Existing AI Instructions

CLAUDE.md forwards to AGENTS.md.

AGENTS.md already contains Next.js 16 guidance plus project conventions.

Respect those instructions.

---

# Desired Architecture

Organize the application into reusable components.

src/

app/

components/

layout/

navbar.tsx

footer.tsx

sections/

hero.tsx

featured-work.tsx

services.tsx

technologies.tsx

about.tsx

cta.tsx

ui/

(shadcn components)

lib/

content.ts

The homepage should compose sections rather than contain all implementation directly.

---

# Content Strategy

Create a content.ts file under src/lib.

Business copy should live there instead of being hardcoded inside components.

Future migration to Contentstack should be straightforward.

---

# Homepage Structure

Navbar

Hero

Featured Work

Services

Technology Stack

About Blair

Call To Action

Footer

---

# Hero Section

Headline:

Modern Web Development.
AI-Accelerated Delivery.

Supporting copy should explain that Connecting Solutions helps businesses modernize websites, migrate legacy applications and build better developer workflows using AI.

Primary CTA:

Schedule a Consultation

Secondary CTA:

View My Work

No hero illustration is required.

Typography and whitespace should carry the design.

---

# Featured Work

Highlight projects such as:

SourceToYou migration

Legacy platform migrated to:

- Next.js
- Contentstack
- shadcn/ui
- Tailwind
- Vercel

Enterprise product page development at doTERRA

Focus on measurable outcomes rather than listing technologies.

---

# Design Direction

Inspiration:

- Vercel
- Linear
- Stripe
- Raycast

Avoid:

- giant gradients
- glassmorphism
- busy backgrounds
- excessive animations
- generic freelancer aesthetics

Use shadcn components wherever possible.

---

# Development Principles

Prefer Server Components.

Use Client Components only when necessary.

Prefer composition over abstraction.

Strict TypeScript.

Avoid any.

Keep components focused and reusable.

Tailwind utilities first.

Use shadcn before creating custom UI.

Maintain accessibility.

Keep the codebase clean and easy to maintain.

---

# Immediate Next Steps

1. Create the folder structure under components/layout and components/sections.

2. Create a reusable content.ts file.

3. Replace the default Next.js starter page.

4. Build the Hero section.

5. Build the Navbar.

6. Build Featured Work.

7. Continue implementing the homepage one section at a time.

Please work incrementally, keeping commits small and the architecture clean.
<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Connecting Solutions

## Project Purpose

Marketing website for Connecting Solutions LLC.

Present Blair Keck as a senior consultant specializing in:

- Modern React & Next.js development
- AI-assisted software engineering
- Headless CMS architecture
- Legacy application modernization

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Lucide React
- Vercel

## Architecture

- Prefer Server Components.
- Use Client Components only when necessary.
- Keep components focused and composable.
- Avoid unnecessary abstraction.

## Folder Structure

src/
  app/
  components/
    layout/
    sections/
    ui/
  lib/

## Styling

- Tailwind utilities first.
- Use shadcn components whenever possible.
- Keep custom CSS to a minimum.
- Use CSS variables for colors and spacing.

## Accessibility

- Semantic HTML.
- Keyboard accessible.
- WCAG AA contrast.
- Proper aria labels when needed.

## Code Style

- Strict TypeScript.
- Avoid `any`.
- Favor readability over cleverness.

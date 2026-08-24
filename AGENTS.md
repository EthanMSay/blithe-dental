<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
# Blithe Dental Project Guidelines

## Project

This project is a ground-up redesign of the existing Jade T. Ong, DDS, Inc. dental practice website.

The existing website is a content reference only. Do not reproduce its legacy HTML, table-based layouts, Flash components, inline styling, or outdated implementation patterns.

## Development Principles

- Use Next.js App Router, TypeScript, and Tailwind CSS.
- Follow the Next.js version-specific guidance above.
- Prefer simple, maintainable implementations over unnecessary abstractions.
- Do not add dependencies unless they provide a clear benefit.
- Keep components reasonably small and reusable when reuse is actually needed.
- Use semantic HTML and accessible controls.
- Build responsive layouts for mobile, tablet, and desktop.
- Avoid unrelated changes when completing a requested task.
- Do not introduce a backend, database, authentication, or other infrastructure unless explicitly required.
- Do not invent practice information, services, credentials, testimonials, office hours, insurance information, or other factual content.

## Design Direction

The site should feel modern, clean, calm, professional, and welcoming rather than clinical or corporate.

Prioritize:
- clear typography
- generous spacing
- strong visual hierarchy
- accessible contrast
- simple navigation
- prominent appointment/contact actions
- high-quality photography
- restrained animation

Avoid:
- excessive gradients
- excessive shadows
- glassmorphism
- unnecessary animation
- overly rounded interfaces
- generic SaaS-style UI
- cluttered layouts

## Workflow

Make changes incrementally.

Before making a large architectural or dependency change, explain why it is necessary.

When completing a task:
1. Keep the change scoped to the request.
2. Preserve existing working functionality.
3. Check TypeScript and lint errors.
4. Consider mobile behavior and accessibility.
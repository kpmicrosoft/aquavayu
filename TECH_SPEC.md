# Tech Specification — Aquavayu Website

## Overview
A content-driven marketing site for Aquavayu built with Next.js (React), Mantine (UI), and Sanity (headless CMS). Focus: fast static pages, editable content, and a maintainable component library.

## Goals
- Fast, SEO-friendly site with static generation and incremental updates.
- Easy content editing for non-technical users via Sanity Studio.
- Reusable UI components with Mantine and theming.

## Tech Stack
- Frontend: Next.js 14+ (TypeScript)
- UI: Mantine
- CMS: Sanity (v3+) for content and media
- Hosting: Azure (frontend and API) and Sanity's hosted dataset/studio (or deployable to Azure)
- Data fetching: Sanity GROQ + Next.js SSG/ISR

## Core Features
- Home, About, Blog/News, Case Studies, Contact
- Reusable components: Hero, CTA, Card, Grid, Footer, Nav
- Responsive layout and dark/light theme toggle
- SEO: meta tags, Open Graph, sitemap.xml, robots.txt
- Image optimization via Next.js Image and Sanity CDN

## Architecture
- pages/ (or app/ if using App Router) for route layout
- `components/` for shared UI components
- `lib/sanity/` for Sanity client and GROQ helpers
- `schemas/` for Sanity content models (post, author, page, siteSettings)
- `styles/` for global theme tokens (Mantine provider)

## Sanity Schemas (high level)
- siteSettings: siteTitle, description, logo, social links
- page: title, slug, content (blocks), seo
- post: title, slug, excerpt, author ref, publishedAt, coverImage, body
- author: name, bio, avatar
- caseStudy: title, slug, summary, body, images

## Pages & Data Flow
- Home: SSG with `getStaticProps` fetching featured content
- Blog index: SSG list of posts
- Post page: SSG per post + fallback/ISR for updates
- Generic page: SSG by slug
- Contact: simple form (Netlify Functions / Vercel Serverless or 3rd party like Formspree)

## UI / Theming
- MantineProvider at root with theme tokens and color scheme state persisted to `localStorage`.
- Header with navigation, mobile drawer, and theme toggle.
- Footer with site links and social icons.

## Development Setup (local)
- Node 18+ recommended
- Clone repo
- Install frontend deps: `npm install` or `pnpm install`
- Set Sanity project ID and dataset via `.env.local`

## Sanity Setup Steps
1. Create Sanity project or use existing account.
2. Initialize studio with schemas in `studio/` or manage separately.
3. Define content models and seed initial content.
4. Configure CORS for local dev and production domain.

## Deployment
- Frontend: Azure Static Web Apps (recommended) or Azure App Service.
	- Use Azure Static Web Apps for static pages and serverless API routes via Azure Functions.
	- Configure a GitHub Actions workflow (or Azure DevOps) to build and deploy the Next.js app automatically on push.
	- Set environment variables (Sanity project ID, dataset, read token) in the Static Web App configuration or via Azure Key Vault.
- Sanity: use the hosted dataset (recommended). Deploy Sanity Studio as a separate Static Web App or to Azure App Service if you want the studio publicly available.

### Azure-specific notes
- If you need SSR or advanced Next.js features that require a Node runtime, consider Azure App Service or an Azure Container Instance with a Node container.
- For Static Web Apps, set `app_location` to `/` and `api_location` to `api` in the deployment config; use Azure Functions for serverless endpoints if needed.
- Use Azure Key Vault to store production secrets, and grant the deployment pipeline read access during builds.

## Security & Performance
- Limit public dataset write access; use read-only tokens in frontend.
- Use Next.js Image for optimized images.
- Enable ISR for frequently updated content.

## Next Steps (implementation plan)
1. Initialize Next.js project with Mantine and TypeScript.
2. Scaffold folder structure and sample components.
3. Add Sanity client and basic schemas; connect to frontend.
4. Implement Home and Blog pages and basic CMS-driven content.

---

Created on 2026-02-01.

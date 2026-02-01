# Sanity Studio — Aquavayu

This folder contains a minimal Sanity Studio scaffold for the Aquavayu site.

Quick start:

1. Install dependencies:

```bash
cd studio
npm install
```

2. Create a Sanity project (if you don't have one) and set these environment variables locally in a `.env` or your shell:

```
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
```

3. Run the studio locally:

```bash
npm run dev
```

Notes:
- This is a minimal scaffold: after installing, you may need to run `sanity login` and `sanity init` if you haven't created a project yet.
- For deployment, build the studio and deploy the output to Azure Static Web Apps or App Service.

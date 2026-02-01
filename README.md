# Aquavayu — Next.js + Mantine Starter

Quick start for local development and Azure deployment notes.

Prerequisites:
- Node 18+
- Azure CLI (for manual Azure operations)

Install and run locally:

```bash
npm install
npm run dev
```

Deploy to Azure Static Web Apps (recommended):

1. Push your repo to GitHub.
2. Create an Azure Static Web App from the Azure Portal or with the Azure CLI. Example CLI (replace placeholders):

```bash
az login
az group create --name aquavayu-rg --location eastus
az staticwebapp create \
	--name aquavayu-swa \
	--resource-group aquavayu-rg \
	--source https://github.com/<OWNER>/<REPO> \
	--branch main \
	--location "East US" \
	--app-location "/" \
	--api-location "api"
```

3. Configure environment variables for SANITY_PROJECT_ID, SANITY_DATASET, and SANITY_READ_TOKEN in the Static Web App settings (or use Key Vault).

Required GitHub repository secrets (add these under Settings → Secrets → Actions):

- `AZURE_STATIC_WEB_APPS_API_TOKEN` — token for the Static Web App deployment (from the Azure Portal)
- `SANITY_PROJECT_ID` — your Sanity project id
- `SANITY_DATASET` — usually `production`
- `SANITY_READ_TOKEN` — read-only token for Sanity queries during build (if your dataset is private)

The repository already contains a GitHub Actions workflow at `.github/workflows/azure-static-web-apps.yml` which builds the app and deploys the `.next` output to the Static Web App when you push to `main`.

To trigger a deploy:

```bash
# 1) Push your changes to GitHub
git add .
git commit -m "Prepare for SWA deploy"
git push origin main

# 2) Ensure the repository secrets (above) are set in GitHub
```

Notes:
- If your Next.js app requires a Node runtime for SSR beyond the Static Web Apps capability, use Azure App Service or deploy a container instead.
- For automated builds, the Static Web Apps creation above wires up a GitHub Actions workflow to build and deploy on pushes to `main`.


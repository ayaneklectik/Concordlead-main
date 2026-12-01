# Concord Leads

Production deployment for the Concord Leads website. This repository is a single Next.js application; it does not require a separate frontend, backend, or database service.

## Requirements

- Docker with BuildKit support
- A domain pointed to your VPS
- Resend account and a verified sender address
- Google Apps Script webhook connected to the lead spreadsheet

## Deploy with Dokploy

1. In Dokploy, create an Application and connect `ayaneklectik/Concordlead-main`.
2. Select the `main` branch.
3. Choose **Dockerfile** as the build type and use the repository root as the build path.
4. Set the application port to `3000`.
5. Add the environment variables below in the application's Environment section.
6. Add your domain to the application and enable HTTPS.
7. Deploy. The Docker image builds the app and runs the Next.js standalone server.

### Required environment variables

| Variable | Description |
| --- | --- |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Full Google Apps Script deployment URL that receives lead submissions |
| `RESEND_API_KEY` | Resend API key used to send lead notifications |
| `RESEND_FROM_EMAIL` | Verified Resend sender, for example `Concord Leads <leads@your-domain.com>` |

Do not commit real credentials or webhook URLs to Git. Set them in Dokploy. Redeploy after changing environment variables.

## Health check

Dokploy and Docker can use:

- Path: `/api/health`
- Port: `3000`
- Expected response: HTTP 200 with `{"status":"ok"}`

The Docker image also includes a health check for this endpoint.

## Local development

```bash
npm ci
npm run dev
```

For local form testing, create a local `.env.local` with the three required environment variables. Never commit that file.

## Lead submission protection

The discovery-call endpoint validates field lengths and payload size and applies a small in-process rate limit (5 requests per IP per 15 minutes). This is a basic abuse barrier, not a substitute for a shared Redis-backed limiter or edge-level bot protection if the app is later scaled to multiple replicas.

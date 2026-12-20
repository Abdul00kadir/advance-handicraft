# Advance Handicrafts — B2B Corporate Portfolio

Modern, responsive B2B manufacturer portfolio website for **Advance Handicrafts** (Moradabad, Uttar Pradesh), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**. Designed for zero-backend deployment on **Vercel**.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Updating Products (Single File)

1. Drop your own product images into `public/products/` (recommended ratio: `4:3`, light neutral backdrop).
2. Edit **`src/data/products.ts`** to add, update, or reorder products (`title`, `category`, `image`, `material`, `finish`, `dimensions`, `shapeUsage`).
3. The `/products` grid and filter tabs update automatically.

## Updating the Gift Products Catalog

- Replace **`public/Gift.pdf`** with your actual Gift Products Catalog PDF (keep the exact filename `Gift.pdf`).
- Optionally add your PowerPoint presentation deck at **`public/Gift.pptx`** (keep the exact filename `Gift.pptx`). The **Download PPTX** button detects it automatically once present.

## Brand & Contact Configuration

Edit **`src/data/site.ts`** to update business details, WhatsApp number, default pre-filled message, address, GSTIN, or legal policy links.

## Deploying to Vercel

Push this repository to GitHub/GitLab/Bitbucket and import it in [Vercel](https://vercel.com). No environment variables, backend API, or database are required.

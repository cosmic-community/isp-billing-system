# ISP Billing System

![App Preview](https://imgix.cosmicjs.com/3443b6c0-8737-11f1-ac64-27ec44a0100e-autopilot-photo-1473341304170-971dccb5ac1e-1784880659492.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A modern, responsive billing management dashboard for Internet Service Providers built with Next.js and [Cosmic](https://www.cosmicjs.com). Manage packages, customers, invoices, and business expenses all in one beautiful interface.

## Features

- 📊 **Dashboard Overview** — Real-time stats on revenue, active customers, pending invoices, and monthly expenses
- 👤 **Customer Management** — Browse customers with connection status, assigned packages, and contact details
- 📦 **Package Catalog** — View internet plans with speeds, pricing, and active status
- 🧾 **Invoice Tracking** — Monitor billing periods, amounts, and payment statuses
- 💰 **Expense Management** — Track operational costs (products, salaries, rent) by category
- 📱 **Fully Responsive** — Optimized experience across mobile, tablet, and desktop

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a631dbdd8e32f8df93cb30e&clone_repository=6a631ec0d8e32f8df93cb35f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: isp billing system 
> dashboard 
> customers 
> packages 
> management cost (product, selary, rent)
> management"

### Code Generation Prompt

> Build a Next.js application for a website called "Isp billing system". The content is managed in Cosmic CMS with the following object types: packages, customers, invoices, expenses. Create a beautiful, modern, responsive design with a homepage and pages for each content type. User instructions: isp billing system, dashboard, customers, packages, management cost (product, salary, rent), management

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** — App Router with Server Components
- **React 19** — Latest React features
- **TypeScript** — Strict type safety
- **Tailwind CSS** — Utility-first styling
- **Cosmic** — Headless CMS for content management

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with the ISP billing bucket

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd isp-billing-system

# Install dependencies
bun install

# Set up environment variables (see below)

# Run the development server
bun run dev
```

Set the following environment variables:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all customers with their packages (depth=1 for connected objects)
const { objects: customers } = await cosmic.objects
  .find({ type: 'customers' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch invoices with connected customer data
const { objects: invoices } = await cosmic.objects
  .find({ type: 'invoices' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application leverages your existing Cosmic content model:

- **packages** — Internet plans with speed, price, and status
- **customers** — Subscriber records with connected package relationships
- **invoices** — Billing records connected to customers
- **expenses** — Operational cost tracking by category

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) with the `depth` parameter to resolve connected objects. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project into Vercel
3. Add environment variables in the Vercel dashboard
4. Deploy

### Netlify

1. Connect your repository
2. Set build command to `bun run build`
3. Add environment variables
4. Deploy

<!-- README_END -->
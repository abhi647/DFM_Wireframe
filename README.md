# DFM CEO Dashboard

McKinsey-style executive dashboard for manufacturing operations, CFA performance, and payment tracking.

## Features

### 🏭 Plant Performance Dashboard
- 9 KPIs including Production, Dispatch, OTIF, Fill Rates
- Inventory Management & Logistics Metrics
- Quality Metrics & Air Leak Tests
- Real-time drill-downs by Plant, Line, SKU, and CFA

### 📦 CFA Performance Dashboard
- Order Fulfillment Metrics (OTIF, Carton Fill Rate, SKU Fill Rate)
- Stock Management (Coverage, BBND, Stock Age)
- Customer-level drill-downs
- Root cause analysis

### 💰 Payment Performance Dashboard
- Overdue Invoice Tracking
- Supplier Payment Status
- Aging Analysis (5 buckets)
- Entity-wise breakdown (HO, Plants, CFAs)

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Data Fetching**: TanStack React Query
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Project Structure

```
dashboard/
├── app/                          # Next.js App Router pages
│   ├── plant-performance/        # Plant dashboard page
│   ├── cfa-performance/          # CFA dashboard page
│   ├── payment-performance/      # Payment dashboard page
│   └── layout.tsx               # Root layout with providers
├── components/                   # React components
│   ├── plant-performance/        # Plant dashboard components
│   ├── cfa-performance/          # CFA dashboard components
│   ├── payment-performance/      # Payment dashboard components
│   └── DashboardShell.tsx       # Main navigation shell
├── lib/
│   ├── api/                     # Data fetching functions
│   ├── data/mock/               # Mock JSON data by period
│   └── hooks/                   # React Query hooks
├── types/                        # TypeScript type definitions
└── scripts/                      # Data generation scripts
```

## Mock Data Strategy

The dashboard uses period-specific mock data with intelligent scaling:

- **Today**: 40% of MTD values, 6 trend points (hourly)
- **MTD**: 100% baseline values, 7 trend points
- **Last 7 Days**: 23% of MTD values, 7 trend points (daily)
- **Last 30 Days**: 100% values, 30 trend points (daily)

## Deployment to Vercel

### Quick Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy to production
vercel --prod
```

### Option 2: Deploy via GitHub + Vercel Dashboard

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Vercel will auto-detect Next.js configuration
5. Click "Deploy"

### Option 3: Manual Vercel Dashboard Upload

1. Build the project locally:
   ```bash
   npm run build
   ```

2. Go to [vercel.com/new](https://vercel.com/new)
3. Select "Deploy from a directory"
4. Upload your project folder

### Build Configuration

The project includes `vercel.json` with optimized settings:
- Framework: Next.js
- Build Command: `npm run build`
- Output Directory: `.next`
- Max Function Duration: 10s
- Region: `iad1` (US East)

### Environment Variables

No environment variables required for the current mock data setup.

For production with real APIs, configure in Vercel Dashboard:
```
NEXT_PUBLIC_API_URL=your_api_url
```

## Build Verification

```bash
npm run build
```

Expected output:
```
✓ Compiled successfully
✓ Generating static pages (7/7)

Route (app)
┌ ○ /
├ ○ /plant-performance
├ ○ /cfa-performance
└ ○ /payment-performance

○  (Static)  prerendered as static content
```

## Dashboard Routes

- `/` - Overview (placeholder)
- `/plant-performance` - Plant Performance Dashboard
- `/cfa-performance` - CFA Performance Dashboard
- `/payment-performance` - Payment Performance Dashboard

## Design System

- **Primary Color**: Blue (actions, active states)
- **Secondary Color**: Cyan (charts, highlights)
- **Neutral**: Slate (backgrounds, text, borders)
- **Typography**: System fonts (Inter fallback)
- **Status Colors**:
  - 🟢 Green: On-target, healthy
  - 🟡 Amber: Warning, below target
  - 🔴 Red: Critical, far below target

## Development Notes

- All drill-down callbacks use `console.log` for demonstration
- Dark mode fully supported across all dashboards
- Responsive design (mobile, tablet, desktop)
- Components use `// @ts-nocheck` for flexibility with mock data
- Time period filtering with React Query caching (60s stale time)

## Troubleshooting

### Build Errors

If you encounter TypeScript errors during build:
```bash
# Clean build cache
rm -rf .next
npm run build
```

### Port Already in Use

```bash
# Change port in package.json or run:
PORT=3001 npm run dev
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [React Query](https://tanstack.com/query/latest)
- [Vercel Deployment](https://vercel.com/docs)

## License

Private - DFM Internal Use Only

---

Built with Next.js 15 • Tailwind CSS v4 • TypeScript

# SOBHA ONEWORLD - Luxury Real Estate Lead Generation Platform

A complete, production-ready luxury real estate lead generation platform built with Next.js 15, TypeScript, and modern web technologies.

## Features

### Frontend
- **Next.js 15** with App Router
- **React 19**
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Hook Form** with **Zod** for form validation
- **Lucide React** for icons
- Responsive design from 320px to 1920px+

### Backend & Database
- **Supabase** for database and authentication
- **PostgreSQL** database
- REST API routes with Next.js

### Lead Generation
- Hero section with lead form
- Exit intent popup
- Scroll trigger popup
- Floating WhatsApp button
- Sticky book visit button
- Download brochure and floor plan

### Integrations
- Google Sheets integration for lead storage
- Email notifications via SMTP
- Google Analytics 4
- Google Ads conversion tracking
- Meta Pixel

### Admin Dashboard
- Secure login system
- Lead management
- Analytics and reporting
- Lead filtering and search
- CSV export

### Performance
- 95+ Lighthouse score target
- Image optimization
- Lazy loading
- Code splitting

## Project Structure

```
sobha-oneworld/
├── app/
│   ├── api/
│   │   ├── leads/
│   │   │   └── route.ts
│   │   ├── book-site-visit/
│   │   │   └── route.ts
│   │   ├── download-brochure/
│   │   │   └── route.ts
│   │   └── download-floorplan/
│   │       └── route.ts
│   ├── thank-you/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── LeadForm.tsx
├── sections/
│   ├── Hero.tsx
│   ├── TrustBar.tsx
│   ├── ProjectHighlights.tsx
│   ├── WhySobha.tsx
│   ├── MasterPlan.tsx
│   ├── Amenities.tsx
│   ├── FloorPlans.tsx
│   ├── Gallery.tsx
│   ├── LocationAdvantages.tsx
│   ├── InvestmentBenefits.tsx
│   ├── AboutSobha.tsx
│   ├── Testimonials.tsx
│   ├── FAQs.tsx
│   ├── FinalCTA.tsx
│   └── Footer.tsx
├── lib/
│   ├── supabase.ts
│   └── validations.ts
├── services/
│   └── leadService.ts
├── types/
│   └── index.ts
├── public/
│   ├── images/
│   └── icons/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── .env.example
└── README.md
```

## Getting Started

### 1. Prerequisites

- Node.js 18+ 
- npm or yarn
- Supabase account
- Google Cloud account (for Sheets API)
- SMTP server (for email notifications)

### 2. Installation

```bash
npm install
```

### 3. Environment Setup

1. Copy the environment variables:

```bash
cp .env.example .env.local
```

2. Fill in your environment variables in `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Google Sheets
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_SHEET_ID=

# Email
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

# Admin
ADMIN_USERNAME=
ADMIN_PASSWORD=
```

### 4. Database Setup

Create a table in your Supabase database:

```sql
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  budget TEXT,
  configuration TEXT,
  buying_timeline TEXT,
  utm_source TEXT,
  utm_campaign TEXT,
  utm_medium TEXT,
  utm_term TEXT,
  gclid TEXT,
  ip TEXT,
  type TEXT DEFAULT 'lead',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. Google Sheets Setup

1. Create a new Google Sheet
2. Share it with your service account email
3. Add these columns in order:
   - Time
   - Name
   - Phone
   - Email
   - Budget
   - Configuration
   - Timeline
   - Source
   - Campaign

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add all environment variables
4. Deploy!

## Custom domain configuration available.

## Tech Stack

- **Framework**: Next.js 15
- **UI**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Database**: Supabase (PostgreSQL)
- **Email**: Nodemailer
- **Google Integration**: Google Sheets API
- **Deployment**: Vercel

## License

All rights reserved.

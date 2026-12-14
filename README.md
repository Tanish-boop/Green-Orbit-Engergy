# NEXGREEN RENEWABLE ENERGY PRIVATE LIMITED

<div align="center">
  <img src="public/logo.png" alt="NEXGREEN RENEWABLE ENERGY PRIVATE LIMITED Logo" width="550" />

  <p align="center">
    <strong>Govt. Approved CleanTech Startup • Clean Energy Lifecycle &amp; Sustainability Solutions</strong>
  </p>

  <p align="center">
    <a href="https://nexgreenrenew.com"><strong>🌐 Official Website: nexgreenrenew.com</strong></a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Govt.%20Approved-CleanTech%20Startup-16a34a?style=for-the-badge&logo=shield" alt="Govt Approved Startup" />
    <img src="https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19.2-blue?style=for-the-badge&logo=react" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Prisma-ORM-2d3748?style=for-the-badge&logo=prisma" alt="Prisma ORM" />
    <img src="https://img.shields.io/badge/PostgreSQL-Database-336791?style=for-the-badge&logo=postgresql" alt="PostgreSQL" />
    <img src="https://img.shields.io/badge/Razorpay-Verified-0c2340?style=for-the-badge&logo=razorpay" alt="Razorpay" />
  </p>
</div>

---

## 📖 Executive Overview

**NEXGREEN RENEWABLE ENERGY PRIVATE LIMITED** is an Indian Government–approved CleanTech startup headquartered in Pune, Maharashtra. We operate an enterprise digital operations platform designed to deliver professional solar lifecycle management, rooftop efficiency restoration, and certified electronic waste recycling.

Our end-to-end software stack streamlines field technician dispatch, automated voltage diagnostics, double-entry escrow payment clearing, and multi-channel customer communications (WhatsApp, SMS, and Email).

### 🌟 Key Business Verticals

1. **Solar Panel RO Cleaning & Power Restoration**
   - High-grade purified Reverse Osmosis (RO) soft-water wash eliminating hard water scaling and calcium staining.
   - Restores power generation output by up to **35%**.
   - Senior-citizen friendly model: certified technicians handle complete rooftop access and safety lines with zero climbing required by homeowners.

2. **Solar Health Diagnostics & Inverter Audits**
   - Pre-wash and post-wash voltage output diagnosis, wiring degradation audit, and hot-spot scans.
   - Instant digital inspection certificates with generation improvement metrics.

3. **Panel Removal & Rooftop Reinstallation**
   - Safe structural dismantling, frame re-alignment, and rewiring during roof waterproofing, renovations, or property relocation.

4. **Annual Maintenance Contracts (AMC)**
   - Quarterly automated cleaning schedules, priority emergency dispatches, and free diagnostics.

5. **Enterprise E-Waste Management Division**
   - Certified IT Asset Disposition (ITAD), NIST SP 800-88 cryptographic disk sanitization, and physical shredding.
   - CPCB / MPCB Form-2 recycling certificate generation and zero-landfill ESG compliance manifests.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    subgraph ClientLayer["Frontend & Client Layer"]
        UserWeb["Customer Portal\n(Next.js App Router)"]
        TechPWA["Field Technician PWA\n(Mobile Optimized)"]
        AdminConsole["Executive Command Center\n(Analytics & Ledger)"]
    end

    subgraph AppServer["Application & Business Logic"]
        NextServer["Next.js Server Actions & API Routes"]
        AuthModule["Jose JWT + Argon2 Auth\n(HttpOnly Cookies)"]
        EscrowEngine["Double-Entry Ledger\n& Escrow Vault"]
        AIMonitor["AI Output Predictor\n& Chatbot Assistant"]
    end

    subgraph DataLayer["Persistence & Caching"]
        PG[(PostgreSQL Database)]
        PrismaORM["Prisma Client"]
        RedisCache[("Redis Cache & Rate Limiting")]
    end

    subgraph ExternalGateways["Third-Party Integrations"]
        RazorpayGateway["Razorpay Payments\n(UPI / Cards / NetBanking)"]
        TwilioService["Twilio WhatsApp API\n& Bulk SMS Dispatch"]
        ResendMail["Resend & SMTP Mailer"]
        CloudinaryMedia["Cloudinary Signed Uploads\n(Receipts & Proofs)"]
    end

    UserWeb -->|HTTPS| NextServer
    TechPWA -->|HTTPS| NextServer
    AdminConsole -->|HTTPS| NextServer

    NextServer --> AuthModule
    NextServer --> EscrowEngine
    NextServer --> AIMonitor

    NextServer --> PrismaORM
    PrismaORM --> PG
    NextServer --> RedisCache

    EscrowEngine --> RazorpayGateway
    NextServer --> TwilioService
    NextServer --> ResendMail
    NextServer --> CloudinaryMedia
```

---

## 🚀 Key Platform Features

### 👤 1. Customer Self-Service Portal (`/dashboard`, `/book`)
- **Frictionless Booking Flow**: Select solar services, enter 6-digit pincode for automated territory verification, and pay an initial ₹99 scheduling fee.
- **Real-Time Technician Tracking**: View assigned specialist details, star ratings, and live dispatch ETA.
- **Interactive WhatsApp Bot Simulator**: Test and simulate end-to-end customer conversational actions in sandbox mode.
- **Automated Tax Invoicing**: Instant GST-compliant PDF invoice downloads with automated computation and verification badges.
- **Service History**: Historical solar voltage records, wash logs, and before/after proof image gallery.

### 🔧 2. Field Technician PWA Console (`/technician`)
- **Duty Roster & Geo-Attendance**: Clock in/out with live timestamp logging.
- **Job Pipeline & Inspection Workflow**: Upload pre-service panel photos, record live DC voltage readings, complete safety checklists, and submit completion manifests.
- **Instant Client Quotations**: Trigger admin quote requests when supplementary panel maintenance or rewiring is identified on-site.

### 💼 3. Executive Admin Command Center (`/admin`)
- **Financial & Escrow Clearing**: Reconcile Razorpay transactions and direct UPI/NEFT bank receipts with audit-ready double-entry ledger tracking (`RENEWSERV_ESCROW` ➔ `RENEWSERV_REVENUE`).
- **Field Force Dispatch Desk**: Assign qualified technicians to open bookings based on regional pin code clusters in Pune & PCMC.
- **Dynamic System Settings**: Manage GSTIN codes, official support desk coordinates, email SMTP relays, and booking fee configurations in real time.
- **Audit Logs & Security Telemetry**: Track administrative activity, IP addresses, and user-agent fingerprints for enterprise audit readiness.

### ♻️ 4. Sustainability & E-Waste Management (`/e-waste`)
- Dedicated multi-step wizard for corporate electronics disposal.
- Form-2 CPCB transfer receipt requests, asset destruction certifications, and EPR audit support.

---

## 🛠️ Technology Stack

| Domain | Technologies |
| :--- | :--- |
| **Frontend Framework** | [Next.js](https://nextjs.org/) 16 (App Router), [React](https://react.dev/) 19 |
| **Styling & UI** | [Tailwind CSS](https://tailwindcss.com/) v4, [Lucide React](https://lucide.dev/), [Framer Motion](https://www.framer.com/motion/) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) 5 |
| **Database & ORM** | [PostgreSQL](https://www.postgresql.org/), [Prisma ORM](https://www.prisma.io/) v6 |
| **Authentication & Crypto** | [Jose](https://github.com/panva/jose) (JWT), [Argon2](https://github.com/ranisalt/node-argon2), AES-256 field encryption with blind index |
| **Payments** | [Razorpay](https://razorpay.com/) Payment Gateway, Manual UPI/NEFT UTR Reconciliation |
| **Messaging & Notifications** | [Twilio](https://www.twilio.com/) (WhatsApp & SMS), [Resend](https://resend.com/) / [Nodemailer](https://nodemailer.com/) (Email), Fast2SMS |
| **Media Management** | [Cloudinary](https://cloudinary.com/) (Signed secure uploads for proof receipts) |
| **Performance & Cache** | [ioredis](https://github.com/redis/ioredis), Token bucket rate limiting |

---

## 📂 Project Directory Structure

```text
├── prisma/
│   ├── schema.prisma        # Complete relational schema (User, Booking, Quote, Invoice, Ledger, etc.)
│   └── seed.ts              # Database seeding script with demo datasets
├── public/
│   ├── logo.png             # Official brand logo (transparent background)
│   ├── logo-light.png       # Light brand logo (for dark backgrounds)
│   ├── icon.png             # 512x512 application icon
│   └── robots.txt           # Production search crawler rules
├── src/
│   ├── app/
│   │   ├── admin/           # Executive Admin Command Center
│   │   ├── api/             # RESTful API Route Handlers (Auth, Bookings, Checkout, Invoices, Webhooks)
│   │   ├── area/[slug]/     # Programmatic local SEO landing pages (Pune, PCMC, Bavdhan, India)
│   │   ├── book/            # Multi-step customer booking wizard
│   │   ├── checkout/        # Razorpay & UPI payment checkout desk
│   │   ├── dashboard/       # Client management portal & WhatsApp simulator
│   │   ├── e-waste/         # Enterprise E-Waste & EPR compliance portal
│   │   ├── layout.tsx       # Root layout, metadata & OpenGraph tags
│   │   ├── page.tsx         # High-converting customer landing page
│   │   ├── robots.ts        # Dynamic robots configuration
│   │   └── sitemap.ts       # Dynamic XML sitemap generator
│   ├── lib/
│   │   ├── auth.ts          # Session tokens, cookie verification, and role guards
│   │   ├── crypto.ts        # AES-256 field encryption and deterministic blind indexing
│   │   ├── db.ts            # Singleton Prisma client instance
│   │   ├── mailer.ts        # Transporter & transactional email templates
│   │   ├── paymentResolution.ts # Double-entry escrow ledger accounting
│   │   ├── rateLimit.ts     # IP-based sliding window rate limiter
│   │   ├── sms.ts           # SMS gateway dispatcher
│   │   └── whatsapp.ts      # Automated WhatsApp webhook and outbound notifications
│   └── proxy.ts             # Route guard middleware
├── .env.example             # Comprehensive configuration template
├── package.json             # Application dependencies and scripts
└── tsconfig.json            # TypeScript configuration
```

---

## ⚡ Getting Started (Local Development)

### 1. Prerequisites
- **Node.js**: `v20.x` or later
- **PostgreSQL**: `v15.x` or later (or local Supabase/Neon instance)
- **Git**

### 2. Clone Repository
```bash
git clone https://github.com/Tanish-boop/Green-Orbit-Engergy.git nexgreen
cd nexgreen
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Configure Environment
Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```
Fill in your local PostgreSQL connection string and security keys:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/nexgreen_db?schema=public"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
JWT_SECRET="nexgreen-super-secret-development-key"
ENCRYPTION_KEY="0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
BLIND_INDEX_KEY="abcdef0123456789abcdef0123456789abcdef0123456789abcdef0123456789"
```

### 5. Run Database Migrations & Seed
```bash
npx prisma db push
npx prisma db seed
```

### 6. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔒 Security & Privacy Standards

- **Zero Plaintext PII Storage**: Customer phone numbers and email addresses are encrypted at rest using **AES-256-GCM**. Exact-match lookups are achieved via cryptographic blind indexing using HMAC-SHA256.
- **Double-Entry Escrow Ledger**: Customer payments remain securely held in escrow until technician verification photos and output voltage improvements are confirmed.
- **HttpOnly Secure Cookies**: Sessions utilize strict JWT tokens with `SameSite=Strict` and short-lived expiration windows to mitigate XSS and CSRF risks.
- **NIST SP 800-88 Data Sanitization**: E-Waste hardware asset retirement follows recognized industrial sanitization guidelines with formal compliance certificates issued.

---

## 🏢 Corporate & Legal Information

- **Company Name**: **NEXGREEN RENEWABLE ENERGY PRIVATE LIMITED**
- **Status**: Government Approved CleanTech Startup
- **Official Domain**: [https://nexgreenrenew.com](https://nexgreenrenew.com)
- **Corporate Headquarters**: Pune, Maharashtra, India
- **Customer Helpline**: `+91 9765539107`
- **Official Email**: `support@nexgreenrenew.com`

---

## 📄 License

Copyright &copy; 2026 **NEXGREEN RENEWABLE ENERGY PRIVATE LIMITED**. All rights reserved.
Unauthorized copying, modification, distribution, or reproduction of this software via any medium is strictly prohibited.

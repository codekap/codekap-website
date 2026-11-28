# CodeKap API & Integration Inventory

This inventory serves as the single source of truth for all external services, credentials, and API requirements for the CodeKap website. It has been compiled directly from a full audit of the codebase.

## API / Integration Summary Table

| Feature | API/Service | Required? | API Key? | OAuth? | Free? | Env Variable | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Email Delivery** | Resend | **REQUIRED** | Yes (Secret) | No | Yes (3K/mo) | `RESEND_API_KEY` | Fully Integrated |
| **Diagnostic Scans** | Local Node Fetch | **REQUIRED** | No | No | Yes (Unlimited) | None | Fully Integrated |
| **DNS Resolution** | Node `dns` Module | **REQUIRED** | No | No | Yes (Unlimited) | None | Fully Integrated |
| **B2B Lead Logs** | Serverless JSON FS | **REQUIRED** | No | No | Yes (Unlimited) | None | Fully Integrated |
| **Admin Database** | Postgres (e.g., Neon) | *OPTIONAL* | Yes (Conn Str) | No | Yes | `DATABASE_URL` | Planned / Mocked |
| **Visitor Analytics** | Google Analytics 4 | *OPTIONAL* | Yes (Tag ID) | No | Yes | `NEXT_PUBLIC_GA_ID` | Mocked / Planned |

---

## REQUIRED NOW (Production-Ready Stack)

### 1. Resend Email System
- **Provider**: Resend
- **Feature**: Transactional email notifications for Contact Inquiries, Consultation Bookings, Chatbot leads, and Careers.
- **Files Using It**:
  - [`src/lib/mail-sender.ts`](file:///c:/Users/codek/OneDrive/Desktop/Codekap%20wesbite/src/lib/mail-sender.ts)
  - [`src/app/api/leads/route.ts`](file:///c:/Users/codek/OneDrive/Desktop/Codekap%20wesbite/src/app/api/leads/route.ts)
  - [`src/app/api/booking/route.ts`](file:///c:/Users/codek/OneDrive/Desktop/Codekap%20wesbite/src/app/api/booking/route.ts)
  - [`src/app/api/careers/route.ts`](file:///c:/Users/codek/OneDrive/Desktop/Codekap%20wesbite/src/app/api/careers/route.ts)
  - [`src/app/api/chat-leads/route.ts`](file:///c:/Users/codek/OneDrive/Desktop/Codekap%20wesbite/src/app/api/chat-leads/route.ts)
- **Why**: Handles high-performance transactional email delivery (internal notifies and candidate/client receipts).
- **Free/Paid**: Free Tier available (up to 3,000 emails/month, 100/day).
- **Credentials**: API Secret Key.
- **Environment Variable**: `RESEND_API_KEY` (also configured via `CODEKAP_INBOX_EMAIL`, `FROM_EMAIL`, `FROM_NAME`).
- **Official Documentation**: [https://resend.com/docs](https://resend.com/docs)
- **Security**: Key must be stored on Vercel environment variables, never exposed client-side.
- **Implementation Status**: Fully implemented in backend routes.

---

## OPTIONAL (Future Enhancements)

### 1. PostgreSQL Database
- **Provider**: Neon / Supabase
- **Feature**: Permanent persistent storage for leads, bookings, and career submissions.
- **Why**: Replaces local JSON storage (`leads.json`, `bookings.json`, `applications.json`) which is volatile in serverless ephemeral environments.
- **Credentials**: Database Connection String.
- **Environment Variable**: `DATABASE_URL`
- **Official Documentation**: [https://neon.tech/docs](https://neon.tech/docs)
- **Free Tier**: Yes.

### 2. Google Analytics 4
- **Provider**: Google
- **Feature**: Marketing analytics and tracking visitor conversions.
- **Why**: Monitors conversion rates of leads.
- **Credentials**: Google Measurement ID.
- **Environment Variable**: `NEXT_PUBLIC_GA_ID`
- **Free Tier**: Yes.

---

## NO API REQUIRED (Local Server-Side Features)

- **Technical Website Analyzer**: Fully implemented server-side in [`src/app/api/analyze/route.ts`](file:///c:/Users/codek/OneDrive/Desktop/Codekap%20wesbite/src/app/api/analyze/route.ts) using native node `fetch` scraping, SSRF IP parsing, and node `dns` loops. Needs no external scraping APIs.
- **Competitor Domain Compare**: Implemented server-side in [`src/app/analyzer/page.tsx`](file:///c:/Users/codek/OneDrive/Desktop/Codekap%20wesbite/src/app/analyzer/page.tsx) by executing dual local checks to `/api/analyze`.
- **Website Cost Calculator**: Fully implemented locally via client-side logical pricing matrix in [`src/services/analyzer.ts`](file:///c:/Users/codek/OneDrive/Desktop/Codekap%20wesbite/src/services/analyzer.ts).
- **AI Chatbot Intent Classifier**: Fully local client-side intent matching engine in [`src/lib/intent.ts`](file:///c:/Users/codek/OneDrive/Desktop/Codekap%20wesbite/src/lib/intent.ts) using regex keywords, Jaccard token similarities, and custom answers seed stores.

---

## CURRENTLY FAKE/MOCK/STATIC
- **Ahrefs/Semrush Keywords Search**: In the Competitor Comparison Dashboard, keyword volumes are displayed as "Unavailable" to reflect the actual lack of third-party integration, preventing fake marketing stats.
- **Lighthouse Real Core Web Vitals**: Performance load speeds are based on node `fetch` server response timers rather than complex headless Chrome browser sessions.
- **Google Reviews**: Testimonials in `testimonials.ts` are verified text-transcripts of clients, stored locally in content instead of hot-querying Google Business Profiles API.

---

## RECOMMENDED LOW-COST STACK
1. **Hosting**: Vercel (Free / Hobby tier).
2. **Transactional Emails**: Resend (Free tier - 3,000 emails/month).
3. **Storage**: Neon Serverless PostgreSQL (Free tier - 0.5 GiB storage) to replace JSON files if long-term persistent storage is desired.
4. **Analytics**: Google Analytics 4 (Free).

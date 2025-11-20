# TutorMint — Cursor reference guide

Clear. Practical. Ready for Cursor to implement the web MVP.

---

# 1 Overview

TutorMint is a mobile-first web app for booking micro tutoring sessions and paying tutors with cUSD via MiniPay. Build a polished Next.js TypeScript app. Focus on reliable booking and real payments. Ship a demo.

Local asset (landing screenshot)

```
/mnt/data/fa7ba779-2e86-449c-9fba-4930c7505811.png
```

---

# 2 Project goals

* Fully working web MVP.
* Sign up with phone and optional Web3 signature.
* Browse tutors, book slots, pay using MiniPay deep link or WalletConnect.
* Record payments and lesson completions.
* Fast UX and clean UI matching the design tokens.

---

# 3 Must-have features (MVP)

* Auth: phone OTP and optional wallet signature login.
* Tutor profiles: list, filter, search, profile page.
* Booking: choose slot, create pending booking.
* Payment: open MiniPay with prefilled transfer or WalletConnect request.
* Booking lifecycle: pending → paid → completed → rated.
* Dashboard: tutor earnings and learner bookings.
* Simple messaging for scheduling (optional lightweight).
* Logging and monitoring.

---

# 4 Nice-to-have (post-MVP)

* In-app audio/video calls.
* Group classes.
* Micro-scholarships and rewards.
* Certificate issuance (optional NFT).

---

# 5 Tech stack & versions

Frontend

* Next.js 14 with App Router
* React 18
* TypeScript 5.x
* Tailwind CSS 3.4.6
* framer-motion 7.6.8
* lucide-react
  Install

```bash
npx create-next-app@latest tutor-mint-web --typescript
cd tutor-mint-web
npm install tailwindcss@3.4.6 postcss@8 autoprefixer@10 framer-motion@7.6.8 lucide-react clsx axios
npx tailwindcss init -p
```

Backend

* Node.js 18+
* TypeScript 5.x
* Express 4.18
* Mongoose 7.x
* dotenv
* bcryptjs
* jsonwebtoken
  Install

```bash
mkdir tutor-mint-api && cd tutor-mint-api
npm init -y
npm install express mongoose dotenv bcryptjs jsonwebtoken helmet express-rate-limit cors
npm install -D typescript ts-node-dev @types/express @types/node @types/jsonwebtoken jest supertest @types/jest
npx tsc --init
```

Other

* MongoDB Atlas for DB.
* Vercel for frontend deploy.
* Render, Railway or Fly for backend.
* Sentry for error monitoring.

---

# 6 Repo layout (monorepo recommended)

```
/repo
  /apps
    /web       # Next.js app
    /api       # Express backend
  /packages
    /ui        # shared UI primitives
    /lib       # shared utils: api client, date helpers
README.md
```

---

# 7 UI pages & routes (web)

* `/` Home / Landing
* `/signup` Phone OTP flow
* `/login` Wallet signature option
* `/tutors` List with filters and search
* `/tutors/[id]` Tutor profile and booking panel
* `/bookings` Learner bookings
* `/dashboard` Tutor earnings and schedule
* `/payment/callback` Payment callback or status page
* `/docs` Tiny docs / integration notes

---

# 8 Core UI components

* `Nav` top nav
* `Hero` hero block
* `FeatureCard`
* `TutorCard`
* `BookingPanel`
* `BookingModal`
* `PaymentButton` opens MiniPay deep link or WalletConnect
* `Toast` notifications
* `Avatar`, `Rating`, `Badge`, `Footer`

Provide props interfaces in TypeScript for each component. Keep components small and testable.

---

# 9 API spec (HTTP JSON)

Base: `https://api.tutormint.example`

Auth

```
POST /api/auth/phone
body: { phone: string }
res: { sessionId: string, user?: { _id, phone, name, role, address } }

POST /api/auth/verify
body: { sessionId: string, code: string }
res: { token: JWT, user }

POST /api/auth/signature
body: { address: string, signature: string }
res: { token: JWT, user }
```

Tutors

```
GET /api/tutors?skill=&q=&page=
res: { tutors: [...], meta }

GET /api/tutors/:id
res: { tutor }

POST /api/tutors
auth: tutor
body: { name, bio, skills: string[], pricePer30m }
res: { tutor }
```

Bookings

```
POST /api/bookings
auth: learner
body: { tutorId, slotAt: ISOString, amount: number } 
res: { booking }  // status pending

POST /api/bookings/:id/pay
auth: learner
body: { txHash?: string, provider: 'minipay'|'walletconnect' }
res: { booking } // status paid when tx verified

POST /api/bookings/:id/confirm
auth: tutor
body: {}
res: { booking } // status completed

GET /api/bookings
auth: user
res: { bookings: [...] }
```

Payments verification

```
POST /api/payments/verify
body: { txHash }
res: { verified: boolean, details }
```

---

# 10 Data models (Mongoose + TypeScript)

// User model

```ts
import mongoose from 'mongoose';

export interface IUser extends mongoose.Document {
  phone?: string;
  address?: string;
  name: string;
  role: 'learner'|'tutor';
  bio?: string;
  skills?: string[];
  pricePer30m?: number;
  rating?: number;
  createdAt: Date;
}

const UserSchema = new mongoose.Schema<IUser>({
  phone: { type: String, index: true, sparse: true },
  address: { type: String, index: true, sparse: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['learner','tutor'], required: true },
  bio: String,
  skills: [String],
  pricePer30m: Number,
  rating: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model<IUser>('User', UserSchema);
```

// Booking model

```ts
import mongoose from 'mongoose';

export interface IBooking extends mongoose.Document {
  tutor: mongoose.Types.ObjectId;
  learner: mongoose.Types.ObjectId;
  slotAt: Date;
  status: 'pending'|'paid'|'completed'|'cancelled';
  amount: number;
  txHash?: string;
}

const BookingSchema = new mongoose.Schema<IBooking>({
  tutor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  learner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  slotAt: { type: Date, required: true },
  status: { type: String, enum: ['pending','paid','completed','cancelled'], default: 'pending' },
  amount: { type: Number, required: true },
  txHash: String
}, { timestamps: true });

export default mongoose.model<IBooking>('Booking', BookingSchema);
```

---

# 11 Auth flow

* Phone OTP: use Twilio or any SMS provider. Issue short sessionId. Verify OTP server-side. Issue JWT.
* Wallet signature: issue nonce. User signs message with MiniPay address. Verify signature on server. Link address to user.

Security

* JWT expiry short (1 hour) with refresh token.
* Rate limit OTP endpoints.
* Validate phone and address uniqueness.

---

# 12 MiniPay integration (practical)

Two approaches

A. Deep link (fastest for MVP)

* Frontend builds deep link to MiniPay:

```
minipay://send?to=<addressOrPhone>&amount=<amount>&currency=cUSD&callback=<appCallbackUrl>
```

* Use `window.open(url)` or anchor.
* Provide `callback` page `/payment/callback` to receive status or txHash if MiniPay returns it.
* If no callback, poll Celo explorer for transfer using txHash from wallet or query transfers between two addresses.

B. WalletConnect (backup)

* Integrate WalletConnect to request transfer from user wallet.
* Use `@walletconnect/web3-provider` or `@walletconnect/client`.

Server responsibilities

* Store booking with status pending.
* After payment verify txHash on Celo testnet/mainnet.
* Update booking status and notify users.

---

# 13 Payment verification approach

* Use Celo explorer API or a light RPC provider.
* Verify:

  * tx exists
  * from address equals learner address
  * to address equals tutor address
  * token equals cUSD contract
  * amount >= expected amount
* Mark booking as paid once verified.

---

# 14 Seed data

Create 3 tutors:

```json
[
  { "name":"Jane Okafor", "skills":["Web Development"], "pricePer30m":8, "rating":4.9, "avatar":"/public/images/tutor-jane.jpg" },
  { "name":"Omar Ahmed", "skills":["Data Science"], "pricePer30m":10, "rating":4.8, "avatar":"/public/images/tutor-omar.jpg" },
  { "name":"Ada Ekpere", "skills":["UX Design"], "pricePer30m":7, "rating":4.9, "avatar":"/public/images/tutor-ada.jpg" }
]
```

---

# 15 Dev environment setup

Frontend

```bash
cd apps/web
cp .env.local.example .env.local
npm install
npm run dev
```

Backend

```bash
cd apps/api
cp .env.example .env
# set MONGODB_URI JWT_SECRET SENTRY_DSN CELO_NODE_URL
npm install
npm run dev
```

---

# 16 Testing

Backend

* Jest unit tests for controllers and services.
* Supertest for endpoint integration tests.
* Test payment verification logic with mocked RPC responses.

Frontend

* React Testing Library for components
* Cypress for end-to-end: sign up flow, booking flow, payment redirect flow

Add test scripts

```json
"scripts": {
  "test": "jest",
  "test:ci": "jest --runInBand"
}
```

---

# 17 CI / CD

* GitHub Actions

  * Run tests
  * Linting
  * Deploy to staging on push to main
* Frontend to Vercel automatic on push.
* Backend to Render or Railway.

Sample GH Actions job

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: node-version: 18
      - run: npm ci
      - run: npm test
```

---

# 18 Monitoring & logs

* Sentry for exceptions front and back.
* Use structured logs (pino).
* Track metrics: booking created, payments attempted, payments verified, errors.
* Set alerts for failed payment verification above threshold.

---

# 19 Security checklist

* Validate all incoming data with Zod or Joi.
* Escape outputs rendered from DB.
* Rate limit auth endpoints.
* Use HTTPS.
* Secrets in environment store.
* No private keys in repo.
* If running any relayer or escrow, store private key in Vault and use limited permissions.

---

# 20 Performance & accessibility

* Use Next.js Image optimization.
* Lazy load tutor images.
* Provide server side rendering for home and tutor pages.
* Ensure keyboard focus states.
* Contrast ratios at least AA.

---

# 21 Error handling & UX

* Show clear error messages for payments and bookings.
* Retry logic for network failures with exponential backoff.
* Show loading states and toasts for success and failure.

---

# 22 Deployment checklist

Frontend

* Vercel project connected to repo.
* ENV: NEXT_PUBLIC_API_URL, NEXT_PUBLIC_SENTRY_DSN
  Backend
* Deploy to Render or Fly.
* ENV: MONGODB_URI, JWT_SECRET, SENTRY_DSN, CELO_NODE_URL

---

# 23 Demo script for judges (30–60s)

1. Sign up with phone.
2. Browse tutors and open a profile.
3. Book 30 minutes. Price shows in cUSD.
4. Press Pay. MiniPay opens. Confirm transfer.
5. Return. Booking marked paid. Tutor earnings updated.
6. Rate tutor.

Record phone screen or web browser.

---

# 24 Migration plan to Expo React Native

* Use shared `packages/ui` primitives with `react-native-web` friendly components.
* Convert pages to screens.
* Use same API client and business logic.
* For MiniPay deep link use `Linking.openURL` in RN.
* Prioritize screens: Tutor list, Tutor profile with booking, Booking flow.

---

# 25 Cursor task list and prompt snippets

Use these exact tasks with Cursor for best output.

Task 1 — scaffold web app

```
Create Next.js TypeScript app skeleton in /apps/web with Tailwind. Add pages: index, tutors, tutors/[id], bookings, login, signup, payment/callback. Include global layout, header, footer, and color tokens per design. Commit.
```

Task 2 — implement backend

```
Create Express TypeScript app in /apps/api. Add models User and Booking per schema. Add auth endpoints phone OTP and signature. Add tutors endpoints and booking endpoints. Add payment verify endpoint that accepts txHash and verifies via CELO RPC. Use env variables. Commit.
```

Task 3 — Tutor list UI

```
Implement /tutors page. Use TutorCard component. Fetch from GET /api/tutors. Implement filters by skill and search. Use Tailwind and responsive layout. Add skeleton loaders. Commit.
```

Task 4 — Booking flow UI

```
On tutors/[id] implement booking panel. Allow selecting date/time slot, amount display, create booking POST /api/bookings and then open MiniPay deep link using PaymentButton. Implement payment callback page to poll payment status and show success. Commit.
```

Task 5 — Auth UI

```
Implement phone OTP signup at /signup and wallet signature login at /login. Use form validation. Save JWT to localStorage. Add logout.
```

Task 6 — Tests

```
Add Jest tests for booking endpoints and React Testing Library tests for TutorCard. Add sample Supertest integration test for booking creation.
```

Include each task as single commit step. Ask Cursor to produce PR-like patches per task.

---

# 26 Environment variables (example)

```
MONGODB_URI=
JWT_SECRET=
SENTRY_DSN=
CELO_NODE_URL=https://alfajores-forno.celo-testnet.org
FRONTEND_URL=http://localhost:3000
TWILIO_SID=
TWILIO_TOKEN=
TWILIO_FROM=
```

---

# 27 Acceptance criteria for each feature

* Sign up issues produce clear user messages.
* Booking endpoint rejects overlapping slots for same tutor.
* Payment verification requires txHash check on CELO node and correct token.
* Tutor earnings page shows sum of verified payments.

---

# 28 Final notes

* Keep API surface small and tested.
* Prioritize secure payment verification.
* Seed the DB with 3 tutors and demo bookings.
* Use the landing page screenshot path above as design reference:

```
/mnt/data/fa7ba779-2e86-449c-9fba-4930c7505811.png
```

---

If you want I will:

* generate initial repository files for the backend API with models and controllers, or
* scaffold the Next.js app pages and components for the core flows.

Tell me which to scaffold first and I will produce the full code.

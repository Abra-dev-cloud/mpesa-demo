# 📱 M-Pesa STK Push Demo — Daraja API Integration

> A production-ready M-Pesa STK Push integration using Safaricom's Daraja API. Enter a phone number and amount — an M-Pesa prompt fires on the customer's phone instantly.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Daraja](https://img.shields.io/badge/Daraja-API-green?style=flat-square)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=flat-square&logo=vercel)

## ✨ Features

- **Real STK Push** — Triggers actual M-Pesa prompts via Daraja sandbox
- **OAuth2 token generation** — Auto-fetches and uses Daraja access tokens
- **Secure password hashing** — `Base64(shortcode + passkey + timestamp)`
- **Callback URL handler** — Receives and processes Safaricom payment confirmations
- **Status polling** — Frontend polls every 3s until confirmed or failed
- **Phone number validation** — Accepts 07XX, 01XX, +254, 254 formats
- **Amount presets** — Quick KES 50 / 100 / 500 / 1K / 2.5K / 5K buttons
- **90s timeout** — Graceful expiry with retry option
- **Go-live ready** — Swap 4 env vars, zero code changes

## 🚀 Quick Start

### 1. Get Daraja credentials (free)
1. Go to [developer.safaricom.co.ke](https://developer.safaricom.co.ke)
2. Create an account → Create App → Select **Lipa Na M-Pesa Sandbox**
3. Copy your **Consumer Key** and **Consumer Secret**

### 2. Clone & install
```bash
git clone https://github.com/your-username/mpesa-demo.git
cd mpesa-demo
npm install
```

### 3. Configure environment
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
MPESA_CONSUMER_KEY=your_consumer_key
MPESA_CONSUMER_SECRET=your_consumer_secret
MPESA_SHORTCODE=174379
MPESA_PASSKEY=bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919
NEXT_PUBLIC_BASE_URL=https://your-app.vercel.app
```

### 4. Deploy to Vercel first (callback URL needs to be public)
```bash
git init && git add . && git commit -m "feat: M-Pesa STK Push integration"
git remote add origin https://github.com/YOUR_USERNAME/mpesa-demo.git
git push -u origin main
```
Then: **vercel.com → New Project → Add env vars → Deploy**

Update `NEXT_PUBLIC_BASE_URL` to your Vercel URL.

## 🏗️ Project Structure

```
mpesa-demo/
├── app/
│   ├── api/mpesa/
│   │   ├── token/route.ts       # GET  — fetch Daraja OAuth token
│   │   ├── stkpush/route.ts     # POST — initiate STK push
│   │   ├── callback/route.ts    # POST — Safaricom payment callback
│   │   └── status/route.ts      # GET  — poll transaction status
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                 # Main UI
├── components/
│   ├── PhoneInput.tsx           # Kenyan phone number input + validation
│   ├── AmountInput.tsx          # Amount input with KES presets
│   └── PaymentStatusScreen.tsx  # Requesting / Waiting / Success / Failed screens
├── hooks/
│   └── usePayment.ts            # Full payment lifecycle state machine
└── lib/
    ├── daraja.ts                # Daraja helpers, formatters, transaction store
    └── types.ts                 # TypeScript interfaces
```

## 🔌 API Reference

### `POST /api/mpesa/stkpush`
```json
{ "phone": "0712345678", "amount": 100, "description": "Order #1234" }
```
Returns `{ checkoutRequestId, merchantRequestId, message }`

### `GET /api/mpesa/status?id=<checkoutRequestId>`
Returns `{ status: "pending" | "success" | "failed", mpesaReceiptNumber?, ... }`

### `POST /api/mpesa/callback`
Safaricom posts here after payment. Updates transaction store.

## 🔑 Going Live (when you get your Till)

Replace 4 env vars — **zero code changes:**

```env
MPESA_CONSUMER_KEY=live_consumer_key
MPESA_CONSUMER_SECRET=live_consumer_secret
MPESA_SHORTCODE=your_till_number
MPESA_PASSKEY=your_live_passkey
```

Also change `DARAJA_BASE` in `lib/daraja.ts`:
```ts
// from:
export const DARAJA_BASE = 'https://sandbox.safaricom.co.ke'
// to:
export const DARAJA_BASE = 'https://api.safaricom.co.ke'
```

## 🗺️ Roadmap

- [ ] Till number display (Option 2 — manual pay)
- [ ] Paybill support (C2B)
- [ ] Payment history with PostgreSQL
- [ ] Email receipt on success
- [ ] Webhook signature verification
- [ ] Admin dashboard (total collected, transactions table)
- [ ] Multi-currency (KES/USD display)

## 📝 License

MIT — fork it, integrate it, bill your clients for it.

---

Built by [Abraham Cheruiyot](https://abraham-portfolio-blush.vercel.app/) · Nairobi, Kenya

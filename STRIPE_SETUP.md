# 💳 STRIPE SETUP - SIMPLE VERSION (5 Minutes)

## 🎯 What We Built

**Super simple Stripe integration:**
- ✅ Hosted checkout (Stripe's page, not yours)
- ✅ No webhooks needed (for MVP)
- ✅ No product setup required
- ✅ Works in 5 minutes

**Handles:**
- Monthly subscriptions ($97/month)
- One-time payments ($1,997 bootcamp)
- Test mode (fake payments)
- Live mode (real money)

---

## 🚀 Setup (5 Minutes Total)

### Step 1: Create Stripe Account (2 min)

1. Go to: **https://dashboard.stripe.com/register**
2. Sign up with email
3. Stay in **TEST MODE** (toggle in top right)

### Step 2: Get API Key (1 min)

1. Click: **Developers** (top menu)
2. Click: **API Keys**
3. Copy: **Secret key** (starts with `sk_test_`)

Example: `sk_test_51Abc123...xyz`

### Step 3: Add to App (2 min)

In your terminal:

```bash
cd ailaunchpad

# Add to .env.local
echo "STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE" >> .env.local
echo "NEXT_PUBLIC_URL=http://localhost:3000" >> .env.local
```

Or manually edit `.env.local`:
```env
ANTHROPIC_API_KEY=sk-ant-...
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
STRIPE_SECRET_KEY=sk_test_51Abc123xyz  ← Add this
NEXT_PUBLIC_URL=http://localhost:3000   ← Add this
```

### Step 4: Test! (2 min)

```bash
npm run dev
```

1. Go to: http://localhost:3000
2. Click: "Start Free Assessment"
3. Complete quiz
4. Click: "Complete Enrollment"
5. **You'll see Stripe checkout!** ✨

**Test card (always works):**
```
Card: 4242 4242 4242 4242
Expiry: 12/34 (any future date)
CVC: 123 (any 3 digits)
ZIP: 12345 (any 5 digits)
```

Click "Pay" → Redirects to success page! 🎉

---

## ✅ IT WORKS! What Just Happened?

1. User clicks "Complete Enrollment"
2. Your app calls Stripe API
3. Stripe creates checkout session
4. User redirects to Stripe's page
5. User enters card (on Stripe's secure site)
6. Payment succeeds
7. User redirects back to your `/success` page

**You never touch card data. Stripe handles everything.** 🔒

---

## 💰 Going LIVE (When Ready to Charge Real Money)

### Step 1: Activate Stripe Account

Stripe will ask for:
- Business details
- Bank account (for payouts)
- Verify identity

Do this in: **Settings** → **Activate account**

### Step 2: Get LIVE API Key

1. Toggle **Test mode OFF** (top right)
2. Go to: **Developers** → **API Keys**
3. Copy: **Secret key** (now starts with `sk_live_`)

### Step 3: Update Vercel

```bash
# Update Stripe key to LIVE
vercel env rm STRIPE_SECRET_KEY production
vercel env add STRIPE_SECRET_KEY
# Paste: sk_live_your_real_key
# Select: Production only

# Update app URL
vercel env rm NEXT_PUBLIC_URL production
vercel env add NEXT_PUBLIC_URL
# Enter: https://ailaunchpad.com
# Select: Production only

# Redeploy
vercel --prod
```

**Done! Accepting REAL payments!** 💵

---

## 📊 Manage Payments (Stripe Dashboard)

### View All Payments
**Dashboard → Payments**
- See every transaction
- Filter by date, amount, status

### View Subscriptions
**Dashboard → Customers**
- See all subscribers
- Cancel, pause, or edit subscriptions

### Issue Refunds
**Payments → Click payment → Refund**
- Full or partial refunds
- Instant processing

---

## 🧪 More Test Cards

**Success:**
`4242 4242 4242 4242` - Always works

**Declined:**
`4000 0000 0000 0002` - Card declined

**Insufficient funds:**
`4000 0000 0000 9995` - Insufficient funds

**3D Secure:**
`4000 0027 6000 3184` - Triggers auth step

Full list: https://stripe.com/docs/testing#cards

---

## 💸 What Stripe Costs

**Per transaction:**
- 2.9% + $0.30

**Examples:**
- $97 monthly → You pay $3.11 (keep $93.89)
- $1,997 bootcamp → You pay $58.21 (keep $1,938.79)

**With 100 monthly users:**
- Revenue: $9,700/mo
- Stripe fees: $311/mo
- You keep: $9,389/mo ✅

**No monthly fees. No setup fees. Just per-transaction.**

---

## 🆘 Troubleshooting

### "Invalid API key" error

**Check:**
- Key starts with `sk_test_` (test) or `sk_live_` (live)
- No spaces before/after in .env.local
- Restart dev server: Kill and run `npm run dev` again

### Checkout doesn't redirect

**Check:**
- NEXT_PUBLIC_URL is set in .env.local
- Local: `http://localhost:3000`
- Production: Your actual domain

### Payment works but user doesn't get access

**This is normal for MVP!**

Stripe takes payment, but we haven't built the "grant access" part yet.

**For now:**
1. Check Stripe Dashboard for payment
2. Manually grant access (or wait for database integration)

**Later:** Add webhooks to auto-grant access

---

## 🎯 What's Next?

Your payments work NOW. But you can enhance:

### Coming Soon:
1. **Database** - Store user payments
2. **Webhooks** - Auto-grant access after payment
3. **Customer Portal** - Let users manage subscriptions
4. **Discount Codes** - LAUNCH50 = 50% off
5. **Failed Payment Recovery** - Auto-retry

**I can help with all of these when ready!**

---

## ✅ Summary

**What you have NOW:**
- ✅ Accept credit cards
- ✅ Monthly subscriptions ($97)
- ✅ One-time payments ($1,997)
- ✅ Test mode (safe testing)
- ✅ 5-minute setup
- ✅ Ready for production

**What it cost:**
- Stripe: Free to set up
- Fees: Only when you make money (2.9% + $0.30)

**Time to implement:**
- Me: 15 minutes to code
- You: 5 minutes to setup

**That's it. Payments work. Simple.** 🎉

Ready to make money! 💰

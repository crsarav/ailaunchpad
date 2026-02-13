# ⚡ VERCEL DEPLOYMENT - QUICK REFERENCE

## 🎯 5-MINUTE DEPLOYMENT (Copy-Paste Commands)

### 1. PREPARE (30 seconds)
```bash
tar -xzf ailaunchpad-vercel-ready.tar.gz
cd ailaunchpad
```

### 2. INSTALL VERCEL CLI (30 seconds)
```bash
npm install -g vercel
```

### 3. LOGIN (30 seconds)
```bash
vercel login
# Opens browser → Sign in with GitHub
```

### 4. DEPLOY! (2 minutes)
```bash
vercel
```
Press Y/Enter for all prompts.

**You'll get:** `https://ailaunchpad-xyz.vercel.app` ✅

### 5. ADD API KEYS (2 minutes)
```bash
# Anthropic
vercel env add ANTHROPIC_API_KEY
# Paste: sk-ant-api03-...
# Select: Production, Preview, Development (all)

# Twilio SID
vercel env add TWILIO_ACCOUNT_SID
# Paste: ACyour-sid-here

# Twilio Token
vercel env add TWILIO_AUTH_TOKEN
# Paste: your-auth-token
```

### 6. REDEPLOY (1 minute)
```bash
vercel --prod
```

## ✅ DONE! TEST IT:
Visit: `https://your-app.vercel.app`

---

## 🔑 WHERE TO GET API KEYS

**Anthropic:**
→ https://console.anthropic.com/
→ API Keys → Create Key
→ Copy: `sk-ant-api03-...`

**Twilio:**
→ https://console.twilio.com/
→ Dashboard shows Account SID
→ Auth Token (click eye icon to reveal)

---

## 🧪 VERIFY DEPLOYMENT

| Test | URL | Expected |
|------|-----|----------|
| Landing | `/` | Purple page, pricing |
| Onboarding | `/onboarding` | Quiz works |
| Dashboard | `/dashboard` | Gamification UI |
| AI Chat | Type in dashboard | AI responds |

---

## 🆘 TROUBLESHOOTING

**Build fails?**
```bash
npm install
npm run build
# If works locally, check Vercel logs
```

**AI not responding?**
- Check env var: `ANTHROPIC_API_KEY`
- Check API credits: console.anthropic.com
- Check logs: Vercel → Functions → /api/mentor

**Deploy from GitHub instead?**
1. Push to GitHub first
2. Vercel.com → New Project
3. Import from GitHub
4. Add env vars in dashboard

---

## 💰 VERCEL PRICING

**Hobby (Free):**
- Testing only
- 100 GB bandwidth

**Pro ($20/month):** ⭐ Use this
- Production ready
- 1 TB bandwidth
- Custom domains
- Analytics

**Costs at scale:**
- 100 users: $20/mo
- 500 users: $30-50/mo
- 1000 users: $100-150/mo

---

## 📞 NEED HELP?

Show me:
- Deployment URL
- Error messages
- Function logs

I'll help fix it! 🚀

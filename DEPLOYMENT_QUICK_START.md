# Quick Deployment Guide

## 🚀 Railway (Backend) - 5 Minutes

1. **Go to Railway:** https://railway.app
2. **New Project** → **Deploy from GitHub repo**
3. **Select your repo**
4. **Add Environment Variables:**
   ```
   NODE_ENV=production
   ADMIN_PASSWORD=your_secure_password
   ALLOWED_ORIGINS=https://your-vercel-app.vercel.app
   RESEND_API_KEY=re_...
   RESEND_FROM_EMAIL=noreply@yourdomain.com
   RESEND_TO_EMAIL=your-email@gmail.com
   # ... (add all other env vars from .env)
   ```
5. **Copy Railway URL:** `https://your-app.up.railway.app`

## 🌐 Vercel (Frontend) - 5 Minutes

1. **Go to Vercel:** https://vercel.com
2. **Add New Project** → **Import GitHub repo**
3. **Configure:**
   - Framework: Vite
   - Build Command: `npm run build:client`
   - Output Directory: `dist/public`
4. **Add Environment Variables:**
   ```
   VITE_API_BASE_URL=https://your-app.up.railway.app
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   # ... (all VITE_ prefixed vars)
   ```
5. **Deploy!**

## ✅ Update CORS

After Vercel deploys, update Railway's `ALLOWED_ORIGINS`:
```
ALLOWED_ORIGINS=https://your-app.vercel.app
```

## 🎉 Done!

- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-app.up.railway.app`

See `DEPLOYMENT.md` for detailed instructions.

# Quick Deployment Guide

## ⚠️ Important: Railway Free Tier Limitation

Railway's free tier only allows **database deployments**, not applications. Use **Render** (free) instead for the backend.

## 🚀 Render (Backend) - 5 Minutes (FREE)

1. **Go to Render:** https://render.com
2. **Sign up** with GitHub
3. **New** → **Web Service**
4. **Connect your GitHub repo**
5. **Configure:**
   - Name: `nesthome-backend`
   - Environment: `Node`
   - Build Command: `npm install && npm run build:server`
   - Start Command: `npm start`
   - Plan: **Free**
6. **Add Environment Variables:**
   ```
   NODE_ENV=production
   PORT=10000
   ADMIN_PASSWORD=your_secure_password
   ALLOWED_ORIGINS=https://your-vercel-app.vercel.app
   RESEND_API_KEY=re_...
   RESEND_FROM_EMAIL=noreply@yourdomain.com
   RESEND_TO_EMAIL=your-email@gmail.com
   # ... (add all other env vars from .env)
   ```
7. **Deploy!** Get URL: `https://nesthome-backend.onrender.com`

## 🌐 Vercel (Frontend) - 5 Minutes

1. **Go to Vercel:** https://vercel.com
2. **Add New Project** → **Import GitHub repo**
3. **Configure:**
   - Framework: Vite
   - Build Command: `npm run build:client`
   - Output Directory: `dist/public`
4. **Add Environment Variables:**
   ```
   VITE_API_BASE_URL=https://nesthome-backend.onrender.com
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   # ... (all VITE_ prefixed vars)
   ```
5. **Deploy!**

## ✅ Update CORS

After Vercel deploys, update Render's `ALLOWED_ORIGINS`:
```
ALLOWED_ORIGINS=https://your-app.vercel.app
```

## 🎉 Done!

- Frontend: `https://your-app.vercel.app`
- Backend: `https://nesthome-backend.onrender.com`

**Note:** Render free tier spins down after 15 min inactivity (first request may be slow).

See `DEPLOYMENT_ALTERNATIVES.md` for more hosting options.

# Deployment Guide: Vercel (Frontend) + Backend Hosting

This guide will help you deploy the Nesthome website with the frontend on Vercel and the backend on a hosting service.

**Note:** Railway's free tier only allows database deployments. For free backend hosting, see `DEPLOYMENT_ALTERNATIVES.md` for options like Render, Fly.io, or Cyclic.

## 🆓 Recommended: Render (Free Tier Available)

See `DEPLOYMENT_ALTERNATIVES.md` for detailed Render setup, or continue below for Railway (paid) setup.

## 📋 Prerequisites

- GitHub account
- Vercel account (free tier works)
- Railway account (free tier works)
- All environment variables ready

## 🚀 Part 1: Deploy Backend to Railway

### Step 1: Prepare Your Repository

1. Push your code to GitHub (if not already done)
2. Make sure all sensitive files are in `.gitignore`

### Step 2: Create Railway Project

1. Go to [Railway](https://railway.app/)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose your repository
5. Railway will auto-detect the project

### Step 3: Configure Railway

1. **Set Build Command:**
   - Railway should auto-detect, but verify: `npm run build:server`

2. **Set Start Command:**
   - Should be: `npm start`

3. **Configure Environment Variables:**
   Click on your service → Variables tab → Add these:

```bash
# Server Configuration
NODE_ENV=production
PORT=5000

# Admin Authentication
ADMIN_PASSWORD=your_secure_password_here

# CORS - Add your Vercel frontend URL
ALLOWED_ORIGINS=https://your-app.vercel.app,https://your-custom-domain.com

# Firebase Configuration (if using)
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Email Configuration (Resend)
RESEND_API_KEY=re_your_resend_api_key
RESEND_FROM_EMAIL=noreply@yourdomain.com
RESEND_FROM_NAME=Nesthome
RESEND_TO_EMAIL=your-email@gmail.com

# Google Sheets (if using)
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour key here\n-----END PRIVATE KEY-----\n"
GOOGLE_SPREADSHEET_ID=your_spreadsheet_id
```

4. **Get Your Railway URL:**
   - After deployment, Railway will provide a URL like: `https://your-app.up.railway.app`
   - Copy this URL - you'll need it for Vercel

### Step 4: Deploy

1. Railway will automatically deploy when you push to GitHub
2. Check the "Deployments" tab for build logs
3. Once deployed, test the health endpoint: `https://your-app.up.railway.app/api/health`

---

## 🌐 Part 2: Deploy Frontend to Vercel

### Step 1: Connect Repository

1. Go to [Vercel](https://vercel.com/)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect it's a Vite project

### Step 2: Configure Vercel

1. **Framework Preset:** Vite (auto-detected)

2. **Build Settings:**
   - **Root Directory:** Leave as `.` (root)
   - **Build Command:** `npm run build:client`
   - **Output Directory:** `dist/public`
   - **Install Command:** `npm install`

3. **Environment Variables:**
   Add these in Vercel dashboard → Settings → Environment Variables:

```bash
# API Base URL - Your Railway backend URL
VITE_API_BASE_URL=https://your-app.up.railway.app

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

**Important:** 
- Replace `https://your-app.up.railway.app` with your actual Railway backend URL
- All Firebase variables must have `VITE_` prefix for client-side access

### Step 3: Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Vercel will provide a URL like: `https://your-app.vercel.app`

### Step 4: Update CORS in Railway

1. Go back to Railway
2. Update `ALLOWED_ORIGINS` to include your Vercel URL:
   ```bash
   ALLOWED_ORIGINS=https://your-app.vercel.app,https://your-custom-domain.com
   ```
3. Railway will automatically redeploy

---

## ✅ Verification Steps

### Test Backend (Railway)
```bash
curl https://your-app.up.railway.app/api/health
# Should return: {"status":"ok","timestamp":"..."}
```

### Test Frontend (Vercel)
1. Visit your Vercel URL
2. Open browser console (F12)
3. Check for any API errors
4. Test submitting a lead form
5. Test admin login at `/admin`

### Test API Connection
1. Open browser console on your Vercel site
2. Run: `fetch('https://your-app.up.railway.app/api/health').then(r => r.json()).then(console.log)`
3. Should return the health check response

---

## 🔧 Troubleshooting

### CORS Errors
- **Symptom:** `Access-Control-Allow-Origin` errors in browser console
- **Fix:** Make sure `ALLOWED_ORIGINS` in Railway includes your exact Vercel URL (with `https://`)

### API Not Found (404)
- **Symptom:** API calls return 404
- **Fix:** 
  - Verify `VITE_API_BASE_URL` is set correctly in Vercel
  - Check Railway deployment is successful
  - Verify the Railway URL is correct

### Environment Variables Not Working
- **Frontend:** All client-side vars must have `VITE_` prefix
- **Backend:** No prefix needed for server-side vars
- **Fix:** Restart deployments after adding env vars

### Build Failures
- **Vercel:** Check build logs, ensure `build:client` script works locally
- **Railway:** Check deployment logs, ensure `build:server` script works locally

---

## 🔄 Continuous Deployment

Both platforms support automatic deployments:

- **Railway:** Deploys on every push to your main branch
- **Vercel:** Deploys on every push to your main branch

To disable auto-deploy, configure in each platform's settings.

---

## 📝 Custom Domain Setup

### Vercel (Frontend)
1. Go to Vercel project → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `ALLOWED_ORIGINS` in Railway to include your custom domain

### Railway (Backend)
1. Go to Railway project → Settings → Domains
2. Generate a custom domain (or use your own)
3. Update `VITE_API_BASE_URL` in Vercel to use the new domain

---

## 🔐 Security Checklist

- [ ] Strong `ADMIN_PASSWORD` set in Railway
- [ ] `ALLOWED_ORIGINS` only includes your domains
- [ ] All sensitive keys are in environment variables (not in code)
- [ ] `.env` file is in `.gitignore`
- [ ] Service account JSON files are not committed
- [ ] HTTPS enabled on both platforms (automatic)

---

## 📊 Monitoring

### Railway
- Check "Metrics" tab for CPU, Memory, Network usage
- Check "Deployments" tab for deployment history
- Check logs in real-time

### Vercel
- Check "Analytics" for traffic
- Check "Functions" for API usage (if using Vercel Functions)
- Check deployment logs

---

## 💰 Cost Estimation

### Free Tier Limits:
- **Vercel:** 100GB bandwidth/month, unlimited deployments
- **Railway:** $5 credit/month (usually enough for small apps)

### If You Exceed:
- **Vercel:** Upgrade to Pro ($20/month)
- **Railway:** Pay-as-you-go pricing

---

## 🆘 Support

- **Vercel Docs:** https://vercel.com/docs
- **Railway Docs:** https://docs.railway.app
- **Project Issues:** Check deployment logs in both platforms

---

## 🎉 You're Done!

Your application should now be live:
- **Frontend:** `https://your-app.vercel.app`
- **Backend:** `https://your-app.up.railway.app`

Both will automatically deploy on every git push! 🚀

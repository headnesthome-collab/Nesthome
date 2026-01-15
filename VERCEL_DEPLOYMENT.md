# Vercel Deployment Guide for Nesthome

Yes, you can deploy this project on Vercel! However, the current setup uses Express with Vite middleware, which requires some adaptation for Vercel's serverless architecture.

## 🎯 Deployment Options

### Option 1: Frontend on Vercel + Backend on Separate Service (Recommended)

**Best for**: Production deployments with full control

1. **Deploy Frontend to Vercel**
   - Build command: `npm run build`
   - Output directory: `dist/public`
   - Framework: Other

2. **Deploy Backend Separately**
   - Use Railway, Render, or Fly.io for the Express server
   - Update frontend API calls to point to backend URL

### Option 2: Full Stack on Vercel (Requires Refactoring)

**Best for**: Simpler deployments, but requires code changes

The current Express setup needs to be converted to Vercel serverless functions.

## 🚀 Quick Start: Frontend-Only Deployment

If you want to deploy just the frontend to Vercel:

1. **Update API calls** to use environment variable for backend URL
2. **Deploy frontend** to Vercel
3. **Deploy backend** to Railway/Render/Fly.io

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Ready for deployment"
   git remote add origin <your-repo>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Other
     - **Root Directory**: `./`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist/public`
     - **Install Command**: `npm install`

3. **Add Environment Variables**
   In Vercel Dashboard > Settings > Environment Variables:
   
   ```
   # Firebase (Client-side - must have VITE_ prefix)
   VITE_FIREBASE_API_KEY=your_key
   VITE_FIREBASE_AUTH_DOMAIN=your_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   
   # Backend API URL (if deploying backend separately)
   VITE_API_URL=https://your-backend.railway.app
   ```

4. **Deploy**
   - Click "Deploy"
   - Your site will be live!

## 🔧 Alternative: Deploy Backend to Railway/Render

### Railway (Recommended for Express apps)

1. Go to [railway.app](https://railway.app)
2. New Project > Deploy from GitHub
3. Select your repository
4. Railway auto-detects Node.js
5. Add environment variables
6. Deploy!

### Render

1. Go to [render.com](https://render.com)
2. New > Web Service
3. Connect GitHub repo
4. Configure:
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
5. Add environment variables
6. Deploy!

## 📝 Environment Variables Checklist

Add these in your hosting platform:

### Frontend (Vercel)
- All `VITE_*` variables for Firebase
- `VITE_API_URL` (if backend is separate)

### Backend (Railway/Render)
- `ADMIN_PASSWORD`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `RESEND_FROM_NAME`
- `RESEND_TO_EMAIL`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `GOOGLE_SPREADSHEET_ID`
- `NODE_ENV=production`
- `PORT` (usually auto-set)

## 🎯 Recommended Architecture

```
Frontend (Vercel)
  ↓ API calls
Backend API (Railway/Render)
  ↓
Firebase (Database)
Google Sheets (Data Sync)
Resend (Email)
```

## ⚠️ Important Notes

1. **CORS**: If frontend and backend are on different domains, enable CORS in your Express app
2. **API URLs**: Update frontend to use environment variable for API base URL
3. **Build**: Make sure `npm run build` works locally before deploying
4. **Environment Variables**: All `VITE_*` variables are exposed to the client

## 🐛 Troubleshooting

### Build Fails
- Check Node.js version (Vercel uses 18.x by default)
- Verify all dependencies are in `package.json`
- Check build logs in Vercel dashboard

### API Calls Fail
- Verify backend is deployed and accessible
- Check CORS settings
- Verify API URL in environment variables

### Environment Variables Not Working
- Client-side vars must have `VITE_` prefix
- Redeploy after adding new variables
- Check variable names are exact (case-sensitive)

## 📞 Need Help?

- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app
- Render Docs: https://render.com/docs

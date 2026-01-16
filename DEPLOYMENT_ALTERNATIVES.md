# Deployment Alternatives for Backend

Railway's free tier only allows database deployments. Here are free alternatives for hosting your backend:

## 🆓 Free Backend Hosting Options

### Option 1: Render (Recommended - Free Tier Available)

**Why Render:**
- ✅ Free tier with 750 hours/month
- ✅ Automatic deployments from GitHub
- ✅ Easy environment variable management
- ✅ Similar to Railway

**Setup Steps:**

1. Go to [Render](https://render.com/)
2. Sign up with GitHub
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name:** nesthome-backend
   - **Environment:** Node
   - **Build Command:** `npm run build:server`
   - **Start Command:** `npm start`
   - **Plan:** Free

6. Add all environment variables (same as Railway)
7. Deploy!

**Render URL Format:** `https://nesthome-backend.onrender.com`

**Note:** Free tier services spin down after 15 minutes of inactivity (first request may be slow).

---

### Option 2: Fly.io (Free Tier Available)

**Why Fly.io:**
- ✅ Generous free tier
- ✅ Global edge deployment
- ✅ No cold starts

**Setup Steps:**

1. Install Fly CLI: `curl -L https://fly.io/install.sh | sh`
2. Sign up: `fly auth signup`
3. Create app: `fly launch` (in your project directory)
4. Deploy: `fly deploy`

**Fly.io URL Format:** `https://your-app.fly.dev`

---

### Option 3: Cyclic.sh (Free Tier Available)

**Why Cyclic:**
- ✅ Serverless Node.js
- ✅ Free tier available
- ✅ Auto-scaling

**Setup Steps:**

1. Go to [Cyclic](https://cyclic.sh/)
2. Sign up with GitHub
3. Connect repository
4. Auto-detects Node.js projects
5. Add environment variables
6. Deploy!

---

### Option 4: Keep Frontend & Backend Together on Vercel

**Why This Works:**
- ✅ Everything in one place
- ✅ Free tier is generous
- ✅ No CORS issues

**Setup Steps:**

1. Create `api/` folder in your project root
2. Move server code to Vercel serverless functions
3. Or use Vercel's monorepo support

**Note:** Requires restructuring to use Vercel serverless functions.

---

### Option 5: Railway (Paid - $5/month)

If you want to stick with Railway:
- Upgrade to Hobby plan ($5/month)
- Includes $5 credit monthly
- Usually enough for small apps

---

## 🔄 Quick Migration Guide (Render)

Since Render is most similar to Railway, here's a quick guide:

### 1. Update CORS Configuration

In your `.env` or Render environment variables, set:
```bash
ALLOWED_ORIGINS=https://your-app.vercel.app
```

### 2. Update Vercel Environment Variables

Change `VITE_API_BASE_URL` to your Render URL:
```bash
VITE_API_BASE_URL=https://nesthome-backend.onrender.com
```

### 3. Render Configuration

Create `render.yaml` in your project root:

```yaml
services:
  - type: web
    name: nesthome-backend
    env: node
    buildCommand: npm run build:server
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: PORT
        value: 10000
      # Add all other env vars in Render dashboard
```

**Note:** Render uses port 10000 by default (or `$PORT` env var).

---

## 📝 Updated Deployment Steps (Using Render)

### Backend on Render:

1. **Sign up:** https://render.com
2. **New Web Service** → Connect GitHub repo
3. **Settings:**
   - Build Command: `npm run build:server`
   - Start Command: `npm start`
4. **Environment Variables:** Add all from your `.env`
5. **Deploy!** Get URL: `https://your-app.onrender.com`

### Frontend on Vercel:

1. Same as before
2. Set `VITE_API_BASE_URL=https://your-app.onrender.com`
3. Deploy!

---

## 💡 Recommendation

**For Free Tier:** Use **Render** - it's the closest alternative to Railway with a free tier.

**For Production:** Consider upgrading Railway ($5/month) or using Render's paid plans for better performance.

---

## 🔧 Update Server Port Configuration

Render uses port 10000 by default. Update your server to use the PORT environment variable (which you already do):

```typescript
const port = parseInt(process.env.PORT || '5000', 10);
```

This will automatically work with Render's `$PORT` variable.

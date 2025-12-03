# 🔥 Firebase Setup - Step by Step

**Time needed: 5 minutes**

---

## ✅ Step 1: Open Firebase Console

1. **Go to:** https://console.firebase.google.com
2. You'll see a page with "Get started" button
3. **Click "Create a project"**

---

## ✅ Step 2: Create Your Project

You'll see a form. Fill it like this:

**Project name:** `nesthome-leads`

**Then click "Continue"**

---

## ✅ Step 3: Enable Google Analytics (Optional)

You'll see: "Enable Google Analytics for this project?"

**Just click "Create project"** (skip analytics)

**Wait 30 seconds** while it creates...

---

## ✅ Step 4: When Ready, Click "Continue"

You'll go to your project dashboard.

---

## ✅ Step 5: Create Web App

On the dashboard, you'll see options. Look for the **Web icon** (looks like `<>`)

**Click it**

You'll see: "Register app"
- App nickname: `nesthome-web`
- **Click "Register app"**

---

## ✅ Step 6: Copy Your Config

After registering, you'll see code like this:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "nesthome-leads.firebaseapp.com",
  projectId: "nesthome-leads",
  storageBucket: "nesthome-leads.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

**⭐ COPY THE ENTIRE CONFIG ⭐**

---

## ✅ Step 7: Enable Realtime Database

Back in Firebase console:

1. **Left menu** → Find **"Build"** section
2. Click **"Realtime Database"**
3. Click **"Create Database"**
4. Choose region: **asia-southeast1** (India)
5. Click **"Enable"**

---

## ✅ Step 8: Send Me the Config

**Paste this in the chat:**

```
I have the Firebase config:

[PASTE YOUR CONFIG HERE]
```

---

## 🎯 Done!

That's all! Once you send me the config, I'll:
- ✅ Connect it to your website
- ✅ Test the lead storage
- ✅ Everything will work automatically

---

**Need help?** Let me know where you're stuck!

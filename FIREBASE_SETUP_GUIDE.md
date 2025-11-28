# 🔥 Firebase Lead Storage Setup Guide

## ⏱️ Time Required: 5 minutes

---

## **Step 1: Create Firebase Project**

1. Go to: **https://console.firebase.google.com**
2. Click **"Create a project"**
3. Enter: **nesthome-leads**
4. Click **Continue**
5. Choose your location (India preferred)
6. Click **Create project**
7. Wait for it to complete (~2 minutes)

---

## **Step 2: Create Realtime Database**

1. In left sidebar, click **Build** → **Realtime Database**
2. Click **Create Database**
3. Select location: **asia-southeast1** (closest to India)
4. Choose: **Start in test mode** (for now)
5. Click **Enable**
6. Copy the database URL (looks like: `https://your-project.firebaseio.com`)

---

## **Step 3: Enable Anonymous Auth**

1. Go to **Build** → **Authentication**
2. Click **Get Started**
3. Click on **Anonymous** provider
4. Toggle **Enable** → Click **Save**

---

## **Step 4: Get Your API Key**

1. Click **Project Settings** (gear icon top-left)
2. Click **Your apps** section
3. Look for **Web App** - if none exists, click **Add app** and select **Web**
4. You'll see a code block with credentials:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project.firebaseio.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

**Copy all these values** ⬆️

---

## **Step 5: Update Your Code**

1. Open your project in Replit
2. Go to: `client/src/lib/firebase.ts`
3. Replace lines 6-14 with your Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "PASTE_YOUR_AUTH_DOMAIN",
  databaseURL: "PASTE_YOUR_DATABASE_URL",
  projectId: "PASTE_YOUR_PROJECT_ID",
  storageBucket: "PASTE_YOUR_STORAGE_BUCKET",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID",
  appId: "PASTE_YOUR_APP_ID"
};
```

4. **Save the file**
5. **Restart your app**

---

## **Step 6: Test It!**

1. Open your website
2. Fill out the form and submit
3. Go to Firebase Console → **Realtime Database**
4. You should see your leads appearing! ✅

---

## **Step 7: Access Your Leads in Admin**

1. Go to: `yoursite.com/admin`
2. Password: `admin123`
3. **See all your leads!** 📊

---

## **✅ You're Done!**

Your leads are now **permanently stored** in Firebase Cloud! 🎉

- Leads persist forever
- No data loss
- Can access from anywhere
- Admin dashboard shows real-time leads

---

## **Bonus: Google Sheets Sync (Optional)**

To automatically sync leads to Google Sheets:

1. Create a Google Sheet
2. Share publicly (Get link)
3. Use Google Apps Script to connect Firebase → Sheets
4. We can set this up later if needed

---

## **Questions?**

Contact: +91 7470404685
Email: prakhart819@gmail.com

**All done!** 🚀

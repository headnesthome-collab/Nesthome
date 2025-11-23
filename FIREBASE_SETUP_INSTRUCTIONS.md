# Firebase Setup Instructions for Nesthome

## Step 1: Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click "Create a project"
3. Name it: `nesthome-leads`
4. Continue through setup

## Step 2: Set Up Realtime Database
1. In Firebase Console, click "Realtime Database"
2. Click "Create Database"
3. Start in **TEST MODE** (for now)
4. Choose region: `asia-south1` (India)
5. Copy the database URL from the console

## Step 3: Get Firebase Config
1. In Firebase Console, click Settings (gear icon)
2. Click "Project Settings"
3. Scroll to "Your apps" section
4. Click the web icon `</>`
5. Copy the entire config object

## Step 4: Update Firebase Config
Replace the firebaseConfig in `client/src/lib/firebase.ts` with your actual credentials:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 5: Enable Anonymous Authentication
1. In Firebase Console, go to "Authentication"
2. Click "Sign-in method"
3. Enable "Anonymous"
4. Save

## Step 6: Set Database Rules (for testing)
Replace rules with:
```json
{
  "rules": {
    "leads": {
      ".read": true,
      ".write": true
    }
  }
}
```

**WARNING**: These are TEST rules. Before going live, secure your database!

## Step 7: Google Sheets Sync (Optional)
1. Create a Google Sheet
2. Set up Google Apps Script to receive webhooks
3. Add the webhook URL to localStorage

---

**DONE!** Your leads will now auto-save to Firebase! 🎉

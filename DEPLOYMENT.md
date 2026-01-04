# Firebase Deployment Guide

## Prerequisites
1. Install Node.js (if not already installed): https://nodejs.org/
2. Install Firebase CLI globally:
   ```bash
   npm install -g firebase-tools
   ```

## Login to Firebase
```bash
firebase login
```

## Initialize and Deploy

1. **Build/Serve locally (optional - to test)**
   ```bash
   firebase serve
   ```
   This will serve your site at `http://localhost:5000`

2. **Deploy to Firebase Hosting**
   ```bash
   firebase deploy --only hosting
   ```

3. **View your site**
   After deployment, your site will be available at:
   ```
   https://x-computer-practicals.web.app
   ```
   or
   ```
   https://x-computer-practicals.firebaseapp.com
   ```

## Project Structure
```
.
├── .firebaserc          # Firebase project configuration
├── firebase.json        # Firebase hosting configuration
├── public/              # Your web app files (served as root)
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── firebase-config.js
│   └── practicals/
└── DEPLOYMENT.md        # This file
```

## Firebase Configuration
- Project ID: `x-computer-practicals`
- Auth Domain: `x-computer-practicals.firebaseapp.com`

## Troubleshooting
- If deployment fails, ensure you're logged in: `firebase login`
- Check Firebase console: https://console.firebase.google.com/
- View deployment logs: `firebase deploy --only hosting --debug`



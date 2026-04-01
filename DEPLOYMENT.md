# Deployment Guide - Free Hosting

## Quick Deploy Options

### 🚀 Option 1: Render (Recommended for Node.js)

**Pros:**
- Free tier with 0.5GB RAM
- Auto-deploys from GitHub
- PostgreSQL support
- Good performance

**Steps:**
1. Push code to GitHub
2. Go to [render.com](https://render.com)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Set Build Command: `npm install`
6. Set Start Command: `node server.js`
7. Environment: Production
8. Deploy!

**Free Tier Limits:**
- 1 web service
- 0.5GB RAM
- Sleeps after 15 min inactivity (upgrade for production)

---

### 🚀 Option 2: Railway

**Pros:**
- $5 monthly free credits
- Simple GitHub integration
- Great documentation
- Good for Node.js

**Steps:**
1. Push code to GitHub
2. Go to [railway.app](https://railway.app)
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects Node.js
6. Done! Auto-deploys on push

**Free Tier:**
- $5/month free credits
- Enough for small apps

---

### 🚀 Option 3: Vercel (Limited Backend Support)

**Pros:**
- Fast deployment
- Global CDN
- Free tier generous

**Cons:**
- Node.js is serverless (AWS Lambda)
- 10 second timeout (not ideal for large PDFs)
- May need to split into API + frontend

---

### 🚀 Option 4: Heroku (Deprecated Free Tier)

**Pros:**
- Popular platform
- Easy deployment

**Cons:**
- Free tier removed (Nov 2022)
- Cheapest paid option: $5/month

---

### 🚀 Option 5: Replit

**Pros:**
- Completely free
- Built-in development environment
- Easy for beginners

**Steps:**
1. Go to [replit.com](https://replit.com)
2. Click "Create Repl"
3. Select "Node.js"
4. Paste your code
5. Click "Run"
6. Replit gives you a URL

**Cons:**
- You need to keep it running manually
- May have limited resources

---

## Recommended: Deploy to Render

### Setup Steps

**Step 1: Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/image-to-pdf-converter.git
git push -u origin main
```

**Step 2: Create Render Account**
- Go to [render.com](https://render.com)
- Sign up with GitHub

**Step 3: Create Web Service**
- Dashboard → "New +" → "Web Service"
- Connect your GitHub repo

**Step 4: Configure**
- **Name**: image-to-pdf-converter
- **Environment**: Node
- **Build Command**: `npm install`
- **Start Command**: `node server.js`
- **Instance Type**: Free

**Step 5: Deploy**
- Click "Create Web Service"
- Wait for deployment (2-3 minutes)
- Get your URL: `https://image-to-pdf-converter.onrender.com`

### Environment Variables (if needed)
In Render Dashboard:
- Settings → Environment
- Add any `.env` variables

---

## Recommended: Deploy to Railway

### Setup Steps

**Step 1: Push to GitHub** (same as above)

**Step 2: Create Railway Account**
- Go to [railway.app](https://railway.app)
- Sign up with GitHub

**Step 3: New Project**
- Dashboard → "New Project"
- "Deploy from GitHub repo"
- Select your repository

**Step 4: Auto-Deploy**
- Railway auto-detects Node.js and `package.json`
- Deploys automatically!
- You get a URL instantly

**Step 5: Custom Domain (Optional)**
- Project Settings → Domain
- Add custom domain

---

## File Structure for Deployment

Your repo should have:
```
image-to-pdf-converter/
├── server.js              # ✅ Main entry point
├── package.json           # ✅ Dependencies
├── Procfile              # ✅ Deployment config
├── index.html            # ✅ Frontend
├── script.js             # ✅ Client JS
├── style.css             # ✅ Styling
├── README.md             # ✅ Documentation
├── .gitignore            # ✅ Ignore node_modules
└── ecosystem.config.js   # Optional (PM2)
```

**Important:** `.gitignore` should exclude:
- `node_modules/`
- `uploads/`
- `logs/`
- `.env`

---

## Important Changes for Cloud Deployment

If deploying to cloud (Render, Railway, etc.):

### 1. Use PORT from environment
```javascript
const PORT = process.env.PORT || 3000;
```

### 2. Separate uploads directory
Cloud platforms have ephemeral storage. Consider:
- Using AWS S3 for uploads
- Or local temp storage (files deleted after response)

### 3. Environment variables
```bash
# Render/Railway sets these automatically:
NODE_ENV=production
PORT=random_port
```

---

## Estimated Costs (Monthly)

| Service | Free Tier | Notes |
|---------|-----------|-------|
| **Render** | $0 (with limitations) | Sleeps after inactivity |
| **Railway** | $5 free credits | Enough for small app |
| **Replit** | $0 | Must keep running |
| **Vercel** | $0 (serverless limited) | Better for frontend |
| **Heroku** | $50/month (Eco) | Cheapest paid option |

---

## Monitoring & Logs

### Render
- Dashboard → "Logs"
- Real-time log streaming

### Railway
- Panel → Logs
- Auto-tail logs

### Local Logs
```bash
pm2 logs
pm2 logs converter-1
```

---

## Performance Tips

1. **Use CDN** for static files (CSS, JS, images)
2. **Compress PDF** output if possible
3. **Cache** conversions if same images uploaded
4. **Monitor** memory usage
5. **Set** request timeouts appropriately

---

## Troubleshooting Deployment

### App won't start
- Check logs
- Verify Node version (14+)
- Check `start` script in package.json

### 502 Bad Gateway
- Server crashed
- Port not available
- Check error logs

### Timeout errors
- Increase timeout limits
- Compress images before conversion
- Stream large files instead

### Memory issues
- Check free tier limits
- Upgrade plan if needed
- Optimize Sharp usage

---

## Next Steps

1. ✅ Push code to GitHub
2. ✅ Create account on Render or Railway
3. ✅ Connect repository
4. ✅ Deploy with one click
5. ✅ Share your live URL!

**You now have a production-ready Image to PDF Converter deployed globally!** 🎉

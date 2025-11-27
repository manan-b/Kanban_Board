# Vercel Deployment Quick Reference

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

✅ All serverless API files created:
- `api/_db.js`
- `api/tasks/index.js`
- `api/tasks/[id].js`

✅ Configuration files:
- `package.json` (root)
- `vercel.json`
- `.gitignore`

✅ Frontend configured correctly:
- API calls use `/api` endpoints (not localhost URLs)
- localStorage fallback is working

## 🚀 Deployment Commands

### 1. Initialize Git Repository (First Time Only)

```bash
# Navigate to project root
cd "c:\Users\manan\OneDrive\Desktop\Kanban Board Project"

# Initialize git
git init

# Add all files
git add .

# Make initial commit
git commit -m "Initial commit - Kanban board with Vercel serverless API"

# Create GitHub repository at: https://github.com/new

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

#### Method A: Using Vercel Web UI (Recommended for First Deploy)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Configure:
   - **Framework:** Vite
   - **Root Directory:** `.` (root)
   - **Build Command:** `cd frontend && npm install && npm run build`
   - **Output Directory:** `frontend/dist`
   - **Install Command:** `npm install`
6. Add environment variable (optional):
   - `MONGODB_URI` = your MongoDB Atlas connection string
7. Click "Deploy"

#### Method B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (from project root)
vercel --prod
```

## 🗄️ MongoDB Atlas Setup

### Create Free Cluster

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up / Sign in
3. Create a new cluster (M0 Free tier)
4. Wait for cluster creation (~3-5 minutes)

### Configure Database Access

1. **Database Access** → **Add New Database User**
   - Username: `kanbanuser` (or your choice)
   - Password: Generate secure password
   - **Save credentials!**

2. **Network Access** → **Add IP Address**
   - Click "Allow Access from Anywhere"
   - Add `0.0.0.0/0`
   - This allows Vercel serverless functions to connect

### Get Connection String

1. Go to **Clusters** → **Connect**
2. Choose "Connect your application"
3. Copy the connection string:
   ```
   mongodb+srv://kanbanuser:<password>@cluster0.xxxxx.mongodb.net/kanban?retryWrites=true&w=majority
   ```
4. Replace `<password>` with your actual password
5. Keep this string safe - you'll add it to Vercel

### Add to Vercel

1. Go to your Vercel project
2. **Settings** → **Environment Variables**
3. Add new variable:
   - **Key:** `MONGODB_URI`
   - **Value:** Your connection string
   - **Environments:** Production, Preview, Development
4. **Save**
5. **Redeploy** your project to apply the new variable

## 🧪 Testing Deployed Application

### Test Frontend

```bash
# Open your deployment URL
https://your-app.vercel.app
```

### Test API Endpoints

```bash
# Get all tasks
curl https://your-app.vercel.app/api/tasks

# Create a task
curl -X POST https://your-app.vercel.app/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","description":"From deployment","status":"TODO"}'

# Update a task (replace TASK_ID)
curl -X PUT https://your-app.vercel.app/api/tasks/TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"status":"DONE"}'

# Delete a task (replace TASK_ID)
curl -X DELETE https://your-app.vercel.app/api/tasks/TASK_ID
```

### Test in Browser

1. Open deployed URL
2. **Add a task** - should appear immediately
3. **Refresh page** - task should persist (if MongoDB configured)
4. **Move task** between columns - should update
5. **Edit task** - changes should save
6. **Delete task** - should be removed

## 🔧 Local Development with Vercel CLI

### Setup

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Link to project (optional)
vercel link
```

### Run Locally

```bash
# From project root
vercel dev
```

This will:
- Start frontend at `http://localhost:3000`
- Enable API routes at `http://localhost:3000/api/*`
- Hot reload for both frontend and API
- Use `.env` file if present

### Environment Variables for Local Dev

Create `.env` in project root:

```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/kanban?retryWrites=true&w=majority
```

**Note:** `.env` is gitignored - never commit it!

## 📊 Monitoring and Logs

### View Deployment Logs

1. Go to https://vercel.com/dashboard
2. Select your project
3. Click on a deployment
4. View **Build Logs** and **Function Logs**

### View Serverless Function Logs

1. Vercel Dashboard → Your Project
2. **Deployments** → Select deployment
3. **Functions** tab
4. Click on a function (e.g., `api/tasks/index`)
5. View real-time logs

### Common Log Messages

**Successful MongoDB connection:**
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
```

**MongoDB not configured (expected if using localStorage only):**
```
⚠️ MONGODB_URI not set in .env file
```

**API requests:**
```
GET /api/tasks - 200 OK
POST /api/tasks - 201 Created
```

## 🐛 Troubleshooting

### Build Fails

**Error:** "Cannot find module"
- **Fix:** Check `package.json` exists in root and frontend
- Run: `npm install` in both locations

**Error:** "Build command failed"
- **Fix:** Verify build command exactly: `cd frontend && npm install && npm run build`
- Check Vercel build logs for specific error

### API Returns 500

**MongoDB connection failing:**
```json
{"error": "Server error", "details": "connection timed out"}
```
- **Fix:** Check MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Verify `MONGODB_URI` is correct in Vercel env vars
- Ensure MongoDB user has read/write permissions

**MONGODB_URI not set:**
```json
{"error": "No DB configured"}
```
- **Fix:** Add `MONGODB_URI` to Vercel environment variables
- Redeploy after adding

### Tasks Not Persisting

**With MongoDB configured:**
- Check Vercel function logs for connection errors
- Verify `MONGODB_URI` environment variable is set
- Test API endpoint directly: `curl https://your-app.vercel.app/api/tasks`

**Without MongoDB:**
- Tasks should persist in localStorage
- Check browser console for errors
- Verify localStorage is enabled in browser

### CORS Errors

**If seeing CORS errors:**
- ❌ This should NOT happen with this setup (same domain)
- Verify API calls use relative paths (`/api/tasks` not `http://...`)
- Check `constants.js`: `API_BASE_URL` should be `/api`

### Vercel CLI Not Working

**Error:** "Command not found: vercel"
```bash
# Reinstall globally
npm install -g vercel

# Or use npx
npx vercel dev
```

## 🔄 Updating Deployment

### Push Updates to GitHub

```bash
# Make changes to your code

# Stage changes
git add .

# Commit
git commit -m "Description of changes"

# Push to GitHub
git push
```

**Vercel will automatically redeploy!**

### Manual Redeploy

1. Vercel Dashboard → Your Project
2. **Deployments** tab
3. Find latest deployment
4. Click **⋯ (three dots)** → **Redeploy**

### Redeploy After Env Var Change

After changing environment variables in Vercel:
1. Go to **Deployments**
2. Click **Redeploy** on the latest deployment
3. Check "Use existing Build Cache" (faster)

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Serverless Functions](https://vercel.com/docs/functions)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Vite Documentation](https://vitejs.dev/)

## 💡 Pro Tips

1. **Use Preview Deployments:** Every PR to GitHub gets a preview URL
2. **Environment-specific Variables:** Set different `MONGODB_URI` for preview/production
3. **Monitor Usage:** Free tier has limits - check Vercel dashboard
4. **Custom Domains:** Add your own domain in Vercel settings
5. **Analytics:** Enable Vercel Analytics for usage insights

---

**Quick Commands Summary:**

```bash
# Local development with Vercel CLI
vercel dev

# Deploy to production
vercel --prod

# View logs
vercel logs

# Check deployment status
vercel ls
```

# 🚀 Deployment Checklist

## Pre-Deployment

- [ ] Add your OpenAI API key to `.env.local` for local development
- [ ] Test all pages locally (`npm run dev`)
- [ ] Verify API routes are working
- [ ] Check responsive design on mobile and desktop

## Vercel Deployment Steps

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Cricket AI Prediction Website"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"New Project"**
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

### 3. Add Environment Variables

In Vercel project settings → Environment Variables:

- **Key**: `OPENAI_API_KEY`
- **Value**: Your OpenAI API key
- **Environment**: Production, Preview, Development (select all)

### 4. Deploy

Click **"Deploy"** and wait for build to complete.

### 5. Verify Deployment

- Visit your deployed URL
- Test `/matches` page
- Test `/match/1` page
- Check API endpoints:
  - `https://your-domain.vercel.app/api/matches`
  - `https://your-domain.vercel.app/api/full-match/1`

## Post-Deployment

- [ ] Test all features on production
- [ ] Verify auto-refresh is working (30s intervals)
- [ ] Check mobile responsiveness
- [ ] Verify SEO meta tags
- [ ] Test OpenAI API integration

## Custom Domain (Optional)

1. Go to Vercel project settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate (automatic)

## Monitoring

- Check Vercel Analytics for performance
- Monitor API usage in OpenAI dashboard
- Set up error tracking (optional: Sentry)

## Troubleshooting

### API Errors
- Verify `OPENAI_API_KEY` is set correctly
- Check OpenAI API quota/limits
- Review Vercel function logs

### Build Errors
- Ensure all dependencies are in `package.json`
- Check Node.js version (18+ required)
- Review build logs in Vercel dashboard

### Runtime Errors
- Check browser console for client errors
- Review Vercel function logs for server errors
- Verify environment variables are set

---

**Note**: The app uses serverless functions on Vercel. API routes automatically become serverless functions.


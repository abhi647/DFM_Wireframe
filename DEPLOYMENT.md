# Vercel Deployment Guide

## Pre-Deployment Checklist

- ✅ Build verification passed (`npm run build`)
- ✅ All routes prerendered as static content
- ✅ `vercel.json` configuration created
- ✅ `.vercelignore` configured
- ✅ No environment variables required
- ✅ TypeScript compilation successful
- ✅ All 3 dashboards functional

## Deployment Options

### 🚀 Quick Deploy (Recommended)

**Via Vercel CLI:**
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

**Via GitHub:**
1. Push to GitHub
2. Import on [vercel.com/new](https://vercel.com/new)
3. Auto-deploy on push

### 📦 What Gets Deployed

**Included:**
- `/app` - All pages and routes
- `/components` - All React components
- `/lib` - API layer, hooks, and mock data
- `/types` - TypeScript definitions
- `/public` - Static assets
- `package.json` - Dependencies
- `next.config.ts` - Next.js config
- `vercel.json` - Deployment config

**Excluded (via .vercelignore):**
- `node_modules`
- `.next` (rebuilt on Vercel)
- `scripts/` - Data generation scripts
- `.DS_Store` and other system files

## Post-Deployment Verification

After deployment, verify:

1. **All routes accessible:**
   - ✅ `/` - Homepage
   - ✅ `/plant-performance` - Plant Dashboard
   - ✅ `/cfa-performance` - CFA Dashboard
   - ✅ `/payment-performance` - Payment Dashboard

2. **Time period filtering works:**
   - ✅ Today
   - ✅ MTD
   - ✅ Last 7 Days
   - ✅ Last 30 Days

3. **Dark mode toggle works**

4. **Navigation between dashboards works**

5. **Mobile responsive design works**

## Vercel Configuration Details

### vercel.json
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["iad1"],
  "functions": {
    "app/**/*": {
      "maxDuration": 10
    }
  }
}
```

**Key Settings:**
- **Region**: `iad1` (US East) - Change if needed
- **Max Duration**: 10s for all functions
- **Framework**: Auto-detected as Next.js

### Build Output

Expected Vercel build output:
```
Running "npm run build"
✓ Compiled successfully
✓ Generating static pages (7/7)

Route (app)
┌ ○ /
├ ○ /plant-performance
├ ○ /cfa-performance
└ ○ /payment-performance

Build completed successfully
```

## Environment Variables

**Currently Required:** None

**For Production APIs (future):**
```
NEXT_PUBLIC_API_URL=https://api.yourcompany.com
NEXT_PUBLIC_API_KEY=your_api_key
```

Add in Vercel Dashboard:
1. Go to Project Settings
2. Click "Environment Variables"
3. Add variables for Production, Preview, Development

## Performance Optimization

The app is already optimized for Vercel:

- ✅ Static page prerendering
- ✅ Automatic code splitting
- ✅ React Query caching (60s stale time)
- ✅ Tailwind CSS purging
- ✅ Next.js image optimization
- ✅ Gzip compression enabled

## Troubleshooting

### Build Fails on Vercel

**Issue:** TypeScript errors
```bash
# Local verification
npm run build
```

**Issue:** Missing dependencies
```bash
# Verify package.json
npm install
npm run build
```

### Runtime Errors

**Issue:** "Module not found"
- Check import paths use `@/` alias
- Verify all files are committed

**Issue:** Data not loading
- Check browser console for errors
- Verify mock data JSON files exist in `/lib/data/mock/`

### Performance Issues

**Issue:** Slow initial load
- Already optimized with static prerendering
- Consider adding `loading.tsx` for instant feedback

## Domain Configuration

### Custom Domain (Optional)

1. Go to Vercel Project Settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. SSL automatically provisioned

### Preview Deployments

Every `git push` creates a preview deployment:
- Unique URL for testing
- Production-like environment
- Automatically deleted after 30 days

## Monitoring

### Vercel Analytics (Free)

Enable in Project Settings:
- Web Vitals tracking
- Real user monitoring
- Performance insights

### Logs

View real-time logs in Vercel Dashboard:
- Build logs
- Function logs
- Error tracking

## Rollback

If issues arise:
```bash
# Via CLI
vercel rollback

# Via Dashboard
# Go to Deployments → Previous deployment → "Promote to Production"
```

## Cost Estimate

**Hobby Plan (Free):**
- ✅ Unlimited deployments
- ✅ Automatic SSL
- ✅ 100GB bandwidth/month
- ✅ Serverless functions
- ✅ Edge network

**This project fits comfortably in the free tier.**

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Community](https://github.com/vercel/vercel/discussions)

---

**Ready to deploy!** 🚀

Choose your deployment method above and follow the steps.

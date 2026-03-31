# Production Deployment Guide

## Deployment Checklist

### Before Deployment
- [ ] All environment variables configured
- [ ] Database backups created
- [ ] Stripe production keys obtained
- [ ] Cloudinary production account ready
- [ ] Frontend and backend tested locally
- [ ] SSL certificate obtained

### Backend Deployment Options

#### Option 1: Heroku
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add environment variables
heroku config:set MONGODB_URI=your_production_uri
heroku config:set JWT_SECRET=your_production_secret
# (Add all other env variables)

# Deploy
git push heroku main
```

#### Option 2: Railway.app
1. Connect GitHub repository
2. Create new project
3. Add environment variables
4. Deploy automatically

#### Option 3: Render.com
1. Connect GitHub
2. Create new Web Service
3. Configure environment
4. Deploy

### Frontend Deployment Options

#### Option 1: Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
```

#### Option 2: Netlify
```bash
# Build project
npm run build

# Drag and drop dist folder to Netlify
# Or use Netlify CLI
```

#### Option 3: GitHub Pages
```bash
# Update vite.config.js
export default {
  base: '/repository-name/',
  // ...
}

# Build and deploy
npm run build
```

### Production Environment Variables

#### Backend
```env
NODE_ENV=production
MONGODB_URI=your_production_mongodb_uri
JWT_SECRET=very_strong_random_secret
STRIPE_SECRET_KEY=sk_live_production_key
CLOUDINARY_NAME=your_cloudinary
CLOUDINARY_API_KEY=production_key
CLOUDINARY_API_SECRET=production_secret
PORT=your_port
CLIENT_URL=https://your-frontend-domain.com
```

#### Frontend
```env
VITE_API_URL=https://your-backend-domain.com/api
VITE_STRIPE_PUBLIC_KEY=pk_live_production_key
```

### Security Recommendations
- Use strong JWT secrets
- Enable HTTPS only
- Set secure CORS policies
- Implement rate limiting
- Add request logging
- Regular security audits
- Keep dependencies updated

## Monitoring

### Monitor Backend
- Use PM2 for process management
- Set up error tracking (Sentry)
- Monitor logs regularly
- Track performance metrics

### Monitor Frontend
- Use Sentry for error tracking
- Monitor analytics
- Check performance metrics
- Test regularly

## Database Backup

```bash
# MongoDB Atlas automatic backups
# Enable in Atlas dashboard

# Manual backup
mongodump --uri mongodb+srv://user:pass@cluster.mongodb.net/database
```

## Updates & Maintenance

1. Test updates in development
2. Create backup before update
3. Deploy updates during low-traffic hours
4. Monitor for errors post-deployment
5. Keep dependencies updated

---

For more details, refer to SETUP_INSTRUCTIONS.md

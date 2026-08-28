# MUGHAL ENTERPRISES - Deployment Guide

## 📋 Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] MongoDB connection tested
- [ ] Stripe keys updated for production
- [ ] Database migrations completed
- [ ] SSL certificate installed
- [ ] Email service configured
- [ ] CDN setup for static assets
- [ ] Analytics tracking implemented
- [ ] Security headers configured
- [ ] Backup strategy in place

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the best platform for Next.js applications with zero-config deployment.

#### Steps:

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Environment Variables**
   - In Vercel Dashboard → Project Settings → Environment Variables
   - Add all variables from `.env.local`:
     ```
     MONGODB_URI
     JWT_SECRET
     NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
     STRIPE_SECRET_KEY
     STRIPE_WEBHOOK_SECRET
     NEXT_PUBLIC_API_URL (set to your production URL)
     ```

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your site is live!

#### Production URL
```
https://mughal-enterprises.vercel.app
```

### Option 2: AWS Amplify

#### Steps:

1. **Install Amplify CLI**
   ```bash
   npm install -g @aws-amplify/cli
   amplify configure
   ```

2. **Initialize Amplify**
   ```bash
   amplify init
   ```

3. **Deploy**
   ```bash
   amplify publish
   ```

### Option 3: Netlify

#### Steps:

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Drag and drop the `.next` folder to Netlify
   - Or connect GitHub and enable auto-deployment

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

### Option 4: Self-Hosted (Docker + Ubuntu Server)

#### Prerequisites:
- Ubuntu 20.04 LTS or higher
- Docker installed
- Docker Compose installed
- Domain name with DNS configured
- SSL certificate (Let's Encrypt)

#### Steps:

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine
   
   WORKDIR /app
   
   COPY package*.json ./
   RUN npm ci --only=production
   
   COPY .next ./.next
   COPY public ./public
   
   EXPOSE 3000
   
   CMD ["npm", "start"]
   ```

2. **Create docker-compose.yml**
   ```yaml
   version: '3.8'
   
   services:
     web:
       build: .
       ports:
         - "3000:3000"
       environment:
         - MONGODB_URI=${MONGODB_URI}
         - JWT_SECRET=${JWT_SECRET}
         - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=${NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY}
         - STRIPE_SECRET_KEY=${STRIPE_SECRET_KEY}
       restart: unless-stopped
   ```

3. **Deploy**
   ```bash
   # On your server
   git clone https://github.com/abduljabbaroffical24/mughal-enterprises.git
   cd mughal-enterprises
   
   # Create .env file
   echo "MONGODB_URI=your_uri" > .env
   echo "JWT_SECRET=your_secret" >> .env
   # ... add other variables
   
   # Build and run
   docker-compose up -d
   ```

### Option 5: Railway

#### Steps:

1. **Connect GitHub**
   - Go to [railway.app](https://railway.app)
   - Click "New Project"
   - Select "Deploy from GitHub"
   - Choose your repository

2. **Add Environment Variables**
   - In project settings
   - Add all variables from `.env.local`

3. **Deploy**
   - Railway automatically deploys on push
   - View logs in dashboard

## 🔧 Post-Deployment Setup

### 1. Configure Domain

**For Vercel:**
```bash
vercel --prod
# Follow domain setup instructions
```

**For other platforms:**
- Add DNS records (A, AAAA, CNAME)
- Wait for DNS propagation (up to 48 hours)
- Test with `nslookup` or `dig`

### 2. Enable HTTPS

**Vercel**: Automatic SSL

**Self-hosted with Nginx:**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d mughalenterprises.com
```

### 3. Setup Monitoring

**Vercel Analytics:**
- Enabled by default
- View in dashboard

**New Relic:**
```bash
npm install newrelic
# Add to app startup
```

**Sentry (Error Tracking):**
```bash
npm install @sentry/nextjs
```

### 4. Configure Backups

**MongoDB Atlas:**
- Enable automated backups
- Set backup frequency (daily recommended)
- Configure point-in-time recovery

**Database Backup Script:**
```bash
#!/bin/bash
DATE=$(date +%Y%m%d)
mongodump --uri "$MONGODB_URI" --out "/backups/db-$DATE"
# Upload to cloud storage
```

## 🔐 Security Setup

### 1. Security Headers

Add to `next.config.js`:
```javascript
const securityHeaders = [
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block'
  }
];
```

### 2. Rate Limiting

Implement rate limiting on API routes:
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
```

### 3. CORS Configuration

```javascript
const corsOptions = {
  origin: 'https://mughalenterprises.com',
  credentials: true
};
```

## 📊 Performance Optimization

### 1. Image Optimization

- Enable image optimization in `next.config.js`
- Use `<Image>` component for automatic optimization
- Serve images from CDN (Cloudinary, AWS S3)

### 2. Caching Strategy

```javascript
// Cache for 1 hour
res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
```

### 3. Database Indexing

```javascript
// MongoDB indexes for performance
db.products.createIndex({ name: 1 });
db.products.createIndex({ price: 1 });
db.orders.createIndex({ userId: 1, createdAt: -1 });
```

## 📈 Monitoring & Logging

### Logs

**Vercel:**
- View in dashboard → Logs
- Filter by function/page

**Self-hosted:**
```bash
# View Docker logs
docker logs <container-id>

# Or use ELK Stack for centralized logging
```

### Metrics to Monitor

- ✅ Page load time
- ✅ Error rate
- ✅ API response time
- ✅ Database query performance
- ✅ Uptime
- ✅ User sessions
- ✅ Conversion rate

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 18
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## 🆘 Troubleshooting

### Issue: Build fails on deploy
**Solution:**
```bash
# Clean install locally
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: Environment variables not loading
**Solution:**
- Check variable names match exactly
- Rebuild after updating variables
- Restart application

### Issue: Database connection timeout
**Solution:**
- Check MongoDB connection string
- Verify IP whitelist includes server
- Check database credentials

### Issue: Payment processing fails
**Solution:**
- Verify Stripe keys are correct
- Check Stripe webhook configuration
- Enable test mode in Stripe dashboard

## 📞 Support & Escalation

- **Vercel Support**: vercel.com/support
- **AWS Support**: aws.amazon.com/support
- **MongoDB Support**: mongodb.com/support
- **Stripe Support**: stripe.com/support

## 📝 Deployment Checklist

Before going live:

- [ ] Environment variables configured
- [ ] Database backups enabled
- [ ] SSL certificate installed
- [ ] Monitoring enabled
- [ ] Logging configured
- [ ] Email service tested
- [ ] Payment processing tested
- [ ] All tests passing
- [ ] Performance optimized
- [ ] Security headers set
- [ ] Domain configured
- [ ] CDN enabled
- [ ] Disaster recovery plan ready

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Maintained by**: MUGHAL ENTERPRISES

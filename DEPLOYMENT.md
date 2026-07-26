# 🚀 Deployment Guide - DriveLegal AI

This guide provides step-by-step instructions for deploying DriveLegal AI to various platforms.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [Local Deployment](#local-deployment)
- [Vercel Deployment](#vercel-deployment)
- [AWS Deployment](#aws-deployment)
- [Google Cloud Deployment](#google-cloud-deployment)
- [Docker Deployment](#docker-deployment)
- [Database Setup](#database-setup)
- [Post-Deployment](#post-deployment)

## Prerequisites

Before deploying, ensure you have:

✅ Node.js 18+ installed  
✅ PostgreSQL 14+ database  
✅ Git installed  
✅ Domain name (for production)  
✅ SSL certificate (for HTTPS)  
✅ API keys (OpenAI, Google Maps, etc.)

## Environment Setup

1. **Copy environment template**
```bash
cp .env.example .env
```

2. **Configure environment variables**

Edit `.env` and update all values:

```env
DATABASE_URL=postgresql://user:password@host:5432/database
JWT_SECRET=your-super-secret-key-min-32-chars
OPENAI_API_KEY=sk-your-key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-key
```

3. **Generate secure secrets**
```bash
# Generate JWT secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate NextAuth secret
openssl rand -base64 32
```

## Local Deployment

### Development Mode

1. **Install dependencies**
```bash
npm install
```

2. **Set up database**
```bash
# Start PostgreSQL
sudo service postgresql start

# Create database
createdb app_db

# Push schema
npx drizzle-kit push
```

3. **Run development server**
```bash
npm run dev
```

Visit: http://localhost:3000

### Production Build Locally

1. **Build the application**
```bash
npm run build
```

2. **Start production server**
```bash
npm start
```

Visit: http://localhost:3000

## Vercel Deployment

### Quick Deploy (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/drivelegal-ai.git
git push -u origin main
```

2. **Import to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your GitHub repository
- Configure environment variables
- Click "Deploy"

3. **Configure Environment Variables**

Add in Vercel Dashboard → Settings → Environment Variables:

```
DATABASE_URL
JWT_SECRET
OPENAI_API_KEY
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
```

4. **Set up Database**

**Option A: Vercel Postgres**
- Enable Vercel Postgres in your project
- Copy `POSTGRES_URL` to `DATABASE_URL`

**Option B: External PostgreSQL**
- Use Supabase, Railway, or AWS RDS
- Update `DATABASE_URL` in environment variables

5. **Deploy Schema**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Run migrations
vercel env pull
npx drizzle-kit push
```

6. **Configure Domain**
- Go to Settings → Domains
- Add your custom domain
- Update DNS records

## AWS Deployment

### Using AWS Amplify

1. **Create Amplify App**
```bash
# Install Amplify CLI
npm install -g @aws-amplify/cli

# Configure Amplify
amplify configure

# Initialize project
amplify init

# Add hosting
amplify add hosting

# Publish
amplify publish
```

2. **Set up RDS PostgreSQL**
- Create RDS instance in AWS Console
- Configure security groups
- Update `DATABASE_URL`

### Using EC2 + Docker

1. **Launch EC2 Instance**
- Choose Ubuntu 22.04 LTS
- t3.medium or larger
- Configure security groups (ports 80, 443, 22)

2. **Connect and Setup**
```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo apt install docker-compose -y
```

3. **Clone and Deploy**
```bash
# Clone repository
git clone https://github.com/yourusername/drivelegal-ai.git
cd drivelegal-ai

# Create .env file
nano .env
# (paste your environment variables)

# Build and run
docker-compose up -d
```

4. **Set up Nginx**
```bash
# Install Nginx
sudo apt install nginx -y

# Configure reverse proxy
sudo nano /etc/nginx/sites-available/drivelegal
```

Add configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/drivelegal /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

5. **Set up SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com
```

## Google Cloud Deployment

### Using Cloud Run

1. **Install Google Cloud SDK**
```bash
# Install gcloud CLI
curl https://sdk.cloud.google.com | bash
exec -l $SHELL

# Initialize
gcloud init
```

2. **Build and Push Docker Image**
```bash
# Set project
gcloud config set project YOUR_PROJECT_ID

# Build image
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/drivelegal-ai

# Deploy to Cloud Run
gcloud run deploy drivelegal-ai \
  --image gcr.io/YOUR_PROJECT_ID/drivelegal-ai \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --set-env-vars DATABASE_URL="your-db-url",JWT_SECRET="your-secret"
```

3. **Set up Cloud SQL**
```bash
# Create PostgreSQL instance
gcloud sql instances create drivelegal-db \
  --database-version=POSTGRES_14 \
  --cpu=2 \
  --memory=4GB \
  --region=asia-south1

# Create database
gcloud sql databases create app_db --instance=drivelegal-db
```

## Docker Deployment

### Dockerfile

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### docker-compose.yml

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - JWT_SECRET=${JWT_SECRET}
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: postgres:14-alpine
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_DB=app_db
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=postgres
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    restart: unless-stopped

volumes:
  postgres_data:
```

### Deploy
```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## Database Setup

### PostgreSQL Configuration

1. **Create Database**
```sql
CREATE DATABASE app_db;
CREATE USER drivelegal WITH ENCRYPTED PASSWORD 'your-password';
GRANT ALL PRIVILEGES ON DATABASE app_db TO drivelegal;
```

2. **Push Schema**
```bash
npx drizzle-kit push
```

3. **Seed Data (Optional)**
```bash
npm run db:seed
```

### Database Migrations

```bash
# Generate migration
npx drizzle-kit generate

# Apply migration
npx drizzle-kit migrate

# Drop database (development only)
npx drizzle-kit drop
```

## Post-Deployment

### 1. Verify Deployment

✅ Check health endpoint: `https://yourdomain.com/api/health`  
✅ Test authentication  
✅ Test chatbot functionality  
✅ Verify database connection  
✅ Check SSL certificate

### 2. Set up Monitoring

**Google Analytics**
```env
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

**Sentry (Error Tracking)**
```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

**Uptime Monitoring**
- Use UptimeRobot, Pingdom, or StatusCake
- Monitor `/api/health` endpoint

### 3. Performance Optimization

**Enable Caching**
```bash
# Set up Redis for caching
docker run -d -p 6379:6379 redis:7-alpine
```

**Configure CDN**
- Use Cloudflare or AWS CloudFront
- Enable caching for static assets
- Configure SSL/TLS

**Database Optimization**
```sql
-- Add indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_traffic_laws_category ON traffic_laws(category);
CREATE INDEX idx_fines_state ON fines(state_id);
```

### 4. Security Hardening

**Rate Limiting**
```bash
npm install express-rate-limit
```

**Security Headers**

Add to `next.config.ts`:
```typescript
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  }
];
```

**Firewall Rules**
- Allow ports: 80, 443, 22
- Block all other inbound traffic
- Enable DDoS protection

### 5. Backup Strategy

**Database Backups**
```bash
# Daily backup
pg_dump -U postgres app_db > backup_$(date +%Y%m%d).sql

# Automated backups
crontab -e
# Add: 0 2 * * * /path/to/backup-script.sh
```

**File Backups**
- Set up S3 or Google Cloud Storage
- Automate document backups
- Configure retention policy

### 6. SSL Certificate Renewal

**Let's Encrypt**
```bash
# Auto-renewal is enabled by default
sudo certbot renew --dry-run
```

### 7. Load Testing

```bash
# Install Apache Bench
sudo apt install apache2-utils

# Run load test
ab -n 1000 -c 100 https://yourdomain.com/
```

## Troubleshooting

### Common Issues

**Database Connection Failed**
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Test connection
psql -U postgres -h localhost -d app_db

# Check DATABASE_URL format
postgresql://user:password@host:port/database
```

**Build Errors**
```bash
# Clear cache
rm -rf .next
rm -rf node_modules
npm install
npm run build
```

**Port Already in Use**
```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>
```

**Memory Issues**
```bash
# Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

## Rollback Strategy

### Quick Rollback

**Vercel**
- Go to Deployments tab
- Find previous working deployment
- Click "Promote to Production"

**Docker**
```bash
# Tag current version
docker tag drivelegal-ai:latest drivelegal-ai:v1.0.0

# Rollback to previous version
docker-compose down
docker pull drivelegal-ai:v0.9.0
docker-compose up -d
```

**Database**
```bash
# Restore from backup
psql -U postgres app_db < backup_20260101.sql
```

## Support

For deployment issues:
- 📧 Email: devops@drivelegal.ai
- 💬 Slack: #deployment-help
- 📚 Docs: https://docs.drivelegal.ai

---

**Happy Deploying! 🚀**

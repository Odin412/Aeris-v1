# Aeris Platform - Deployment Guide

This guide covers deploying the complete Aeris platform to production.

## Prerequisites

- Node.js 18+ and npm 9+
- PostgreSQL 14+ database
- Docker (optional)
- Domain names configured
- SSL certificates

## Environment Setup

### 1. Database Setup

Create a PostgreSQL database with pgvector extension:

\`\`\`sql
CREATE DATABASE aeris;
\c aeris;
CREATE EXTENSION IF NOT EXISTS vector;
\`\`\`

### 2. Environment Variables

Create \`.env\` file in the \`api\` directory:

\`\`\`env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/aeris"

# JWT Secrets
JWT_SECRET="your-super-secret-jwt-key-CHANGE-IN-PRODUCTION"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-CHANGE-IN-PRODUCTION"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Server
PORT=3001
NODE_ENV="production"
FRONTEND_URL="https://your-domain.com"

# Encryption
ENCRYPTION_KEY="your-encryption-key-minimum-32-characters-CHANGE-THIS"

# AI Services
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."

# Voice Services
VAPI_API_KEY="..."
ELEVENLABS_API_KEY="..."

# Real Estate APIs
REALESTATE_API_KEY="..."
MLS_API_KEY="..."

# Integrations
N8N_WEBHOOK_URL="https://your-n8n-instance.com/webhook/..."
DOCUSIGN_CLIENT_ID="..."
DOCUSIGN_CLIENT_SECRET="..."

# Email
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="..."
SMTP_PASS="..."

# Storage (AWS S3)
AWS_ACCESS_KEY_ID="..."
AWS_SECRET_ACCESS_KEY="..."
AWS_REGION="us-east-1"
AWS_S3_BUCKET="aeris-documents"
\`\`\`

Create \`.env\` file in the \`frontend\` directory:

\`\`\`env
VITE_API_URL=https://api.your-domain.com/api/v1
\`\`\`

## Deployment Steps

### Option 1: Traditional Deployment

#### Backend API

\`\`\`bash
# Navigate to api directory
cd api

# Install dependencies
npm install --production

# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database (first time only)
npm run prisma:seed

# Build
npm run build

# Start with PM2
npm install -g pm2
pm2 start dist/index.js --name aeris-api

# Save PM2 configuration
pm2 save
pm2 startup
\`\`\`

#### Frontend

\`\`\`bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Build
npm run build

# Serve with nginx or any static server
# Copy dist folder to your web server
cp -r dist/* /var/www/aeris
\`\`\`

### Option 2: Docker Deployment

Create \`docker-compose.yml\` in project root:

\`\`\`yaml
version: '3.8'

services:
  postgres:
    image: pgvector/pgvector:pg15
    environment:
      POSTGRES_DB: aeris
      POSTGRES_USER: aeris
      POSTGRES_PASSWORD: your-password
    volumes:
      - postgres-data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  api:
    build:
      context: ./api
      dockerfile: Dockerfile
    environment:
      DATABASE_URL: postgresql://aeris:your-password@postgres:5432/aeris
      NODE_ENV: production
    ports:
      - "3001:3001"
    depends_on:
      - postgres
    restart: unless-stopped

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "80:80"
    depends_on:
      - api
    restart: unless-stopped

volumes:
  postgres-data:
\`\`\`

Deploy with Docker:

\`\`\`bash
docker-compose up -d
\`\`\`

### Option 3: Cloud Platforms

#### Railway

\`\`\`bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
railway init

# Add PostgreSQL
railway add postgresql

# Deploy API
cd api
railway up

# Deploy Frontend
cd ../frontend
railway up
\`\`\`

#### Vercel (Frontend) + Railway (Backend)

Frontend:
\`\`\`bash
npm install -g vercel
cd frontend
vercel --prod
\`\`\`

Backend:
\`\`\`bash
cd api
railway up
\`\`\`

#### AWS (Full Stack)

1. **RDS** - PostgreSQL database with pgvector
2. **ECS** - Containerized API service
3. **S3 + CloudFront** - Frontend hosting
4. **ELB** - Load balancing
5. **Route53** - DNS management
6. **CloudWatch** - Monitoring

## Nginx Configuration

For traditional deployments, configure Nginx as reverse proxy:

\`\`\`nginx
# Frontend
server {
    listen 80;
    server_name your-domain.com;

    location / {
        root /var/www/aeris;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# API
server {
    listen 80;
    server_name api.your-domain.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
\`\`\`

## SSL/TLS Setup

Install SSL certificates with Let's Encrypt:

\`\`\`bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d api.your-domain.com
sudo certbot renew --dry-run
\`\`\`

## Database Backups

Set up automated backups:

\`\`\`bash
# Create backup script
cat > /usr/local/bin/backup-aeris.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/backups/aeris"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
pg_dump aeris | gzip > $BACKUP_DIR/aeris_$DATE.sql.gz
find $BACKUP_DIR -mtime +7 -delete
EOF

chmod +x /usr/local/bin/backup-aeris.sh

# Add to crontab (daily at 2 AM)
echo "0 2 * * * /usr/local/bin/backup-aeris.sh" | crontab -
\`\`\`

## Monitoring

### Application Monitoring

Install monitoring tools:

\`\`\`bash
# API monitoring with PM2
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7

# View logs
pm2 logs aeris-api
pm2 monit
\`\`\`

### Health Checks

API health endpoint: \`GET /health\`

Expected response:
\`\`\`json
{
  "ok": true,
  "db": true,
  "ai": "ready",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
\`\`\`

## Performance Optimization

1. **Enable caching** - Redis for API responses
2. **CDN** - CloudFlare or AWS CloudFront for static assets
3. **Database indexing** - Verify indexes are created
4. **Connection pooling** - Configure Prisma connection pool
5. **Compression** - Enable gzip/brotli compression
6. **Image optimization** - Use image CDN

## Security Checklist

- [ ] Change all default secrets and passwords
- [ ] Enable SSL/TLS for all domains
- [ ] Configure firewall rules
- [ ] Set up rate limiting
- [ ] Enable CORS with specific origins
- [ ] Regular security updates
- [ ] Database encryption at rest
- [ ] API key rotation policy
- [ ] Audit logging enabled
- [ ] Backup verification

## Troubleshooting

### API won't start
- Check DATABASE_URL connection
- Verify all environment variables are set
- Check Prisma migrations are applied
- Review logs: \`pm2 logs aeris-api\`

### Database connection errors
- Verify PostgreSQL is running
- Check firewall allows port 5432
- Confirm DATABASE_URL format
- Test connection: \`psql $DATABASE_URL\`

### Frontend build fails
- Clear node_modules and reinstall
- Check Node.js version (18+)
- Verify VITE_API_URL is set
- Review build logs

## Scaling

### Horizontal Scaling

1. Load balancer (Nginx/AWS ELB)
2. Multiple API instances
3. Shared PostgreSQL database
4. Redis for session storage
5. S3 for document storage

### Vertical Scaling

1. Increase server resources
2. Optimize database queries
3. Add database read replicas
4. Implement caching layer
5. Use CDN for static assets

## Post-Deployment

1. Verify all services are running
2. Test critical user flows
3. Check monitoring dashboards
4. Review logs for errors
5. Test backup restoration
6. Update DNS records
7. Configure monitoring alerts
8. Document deployment date

## Support

For deployment support:
- Email: devops@aeris-platform.com
- Documentation: https://docs.aeris-platform.com

---

**Powered by TitanAI**

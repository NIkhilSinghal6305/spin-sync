# Spin Sync - Deployment Checklist

## Pre-Deployment Testing

### Local Testing

- [ ] Run `pnpm install` to ensure all dependencies
- [ ] Start backend: `pnpm run server`
- [ ] Start frontend: `next dev`
- [ ] Test homepage loads correctly
- [ ] Test navigation between pages
- [ ] Test responsive design on mobile/tablet/desktop

### Authentication Testing

- [ ] Firebase credentials are set in `.env.local`
- [ ] Sign up creates new user account
- [ ] Login works with existing account
- [ ] Logout clears authentication
- [ ] Protected routes redirect to login
- [ ] User data displays correctly on dashboard

### API Integration Testing

- [ ] Backend server starts without errors
- [ ] Services endpoint returns data: `GET /api/services`
- [ ] Booking creation works: `POST /api/bookings`
- [ ] User profile can be fetched: `GET /api/users/:id`
- [ ] CORS is configured correctly
- [ ] Error handling works (404, 500, etc.)

### Database Testing

- [ ] MySQL credentials are set correctly in .env (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)
- [ ] SQL setup script runs successfully: `mysql -u root -p < scripts/setup-database.sql`
- [ ] All tables are created in database
- [ ] Sample services data is inserted
- [ ] Data persists after server restart
- [ ] Relationships work correctly (User → Bookings)

### Frontend Features

- [ ] Homepage displays all sections
- [ ] Services page loads and filters work
- [ ] Booking form validates input
- [ ] Dashboard shows user bookings
- [ ] Responsive design works on all breakpoints
- [ ] Dark/light mode (if implemented) switches correctly

## Environment Variables Checklist

### Frontend (.env.local)

```
NEXT_PUBLIC_FIREBASE_API_KEY=✓
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=✓
NEXT_PUBLIC_FIREBASE_PROJECT_ID=✓
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=✓
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=✓
NEXT_PUBLIC_FIREBASE_APP_ID=✓
NEXT_PUBLIC_BACKEND_URL=✓
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=✓
```

### Backend (.env or as environment variables)

```
DB_HOST=✓
DB_USER=✓
DB_PASSWORD=✓
DB_NAME=✓
FIREBASE_PROJECT_ID=✓
FIREBASE_PRIVATE_KEY=✓
FIREBASE_CLIENT_EMAIL=✓
STRIPE_SECRET_KEY=✓
STRIPE_WEBHOOK_SECRET=✓
BACKEND_URL=✓
NODE_ENV=✓
PORT=✓
```

## Database Preparation

- [ ] Create MySQL database for production
- [ ] Generate strong database credentials
- [ ] Test database connection from backend
- [ ] Run SQL setup script: `mysql -u admin -p < scripts/setup-database.sql`
- [ ] Verify all tables are created correctly
- [ ] Backup strategy is in place
- [ ] Database user has minimal required permissions (SELECT, INSERT, UPDATE, DELETE)

## Firebase Configuration

- [ ] Firebase project created
- [ ] Authentication enabled (Email/Password)
- [ ] Firebase credentials exported
- [ ] Service account key generated for backend
- [ ] Firestore rules are configured (if using Firestore)
- [ ] Storage rules are configured (if using Storage)
- [ ] Email templates configured (if using custom auth emails)

## Stripe Configuration (if implemented)

- [ ] Stripe account created and verified
- [ ] API keys obtained (test and live)
- [ ] Webhook endpoint registered
- [ ] Payment flow tested end-to-end
- [ ] Refund/dispute handling documented
- [ ] PCI compliance verified

## Frontend Deployment (Vercel)

### Pre-Deployment

- [ ] Build locally succeeds: `pnpm run build`
- [ ] No TypeScript errors: `pnpm run lint`
- [ ] All environment variables documented
- [ ] Git repository is clean and up to date
- [ ] Main branch is protected

### Vercel Configuration

- [ ] Vercel project created
- [ ] GitHub repository connected
- [ ] Auto-deployments configured
- [ ] Environment variables added in Vercel dashboard
- [ ] Build command: `next build`
- [ ] Start command: `next start`
- [ ] Node version matches local (18+)

### Post-Deployment

- [ ] URL preview loads correctly
- [ ] Environment variables are accessible
- [ ] API calls connect to correct backend
- [ ] Authentication works on production
- [ ] All pages are accessible
- [ ] Performance acceptable (check Lighthouse)

## Backend Deployment (Node.js Service)

### Choose Hosting Provider

Options:
- [ ] Heroku
- [ ] Railway
- [ ] Render
- [ ] DigitalOcean App Platform
- [ ] AWS Elastic Beanstalk
- [ ] Fly.io

### Pre-Deployment

- [ ] Backend builds without errors
- [ ] All dependencies listed in package.json
- [ ] Procfile created (if needed): `web: node server/index.js`
- [ ] Node version matches local
- [ ] Git repository includes server code

### Deployment Steps

- [ ] Connect repository to hosting provider
- [ ] Set all environment variables
- [ ] Enable auto-deployments
- [ ] Configure database connection
- [ ] Run database migrations on hosting
- [ ] Set up logging/monitoring

### Post-Deployment

- [ ] Backend server is running
- [ ] Health check endpoint works: `/health`
- [ ] API endpoints return correct data
- [ ] Database queries are working
- [ ] CORS properly configured for frontend URL
- [ ] Error logs are accessible

## Database Hosting

### Choose Provider

Options:
- [ ] PlanetScale (MySQL-compatible)
- [ ] AWS RDS
- [ ] Google Cloud SQL
- [ ] DigitalOcean Managed Database
- [ ] Airtable (for development only)

### Configuration

- [ ] Database created with strong credentials
- [ ] Connection pooling configured
- [ ] Automated backups enabled
- [ ] SSL/TLS required for connections
- [ ] IP whitelist configured (if applicable)
- [ ] Daily backups to external storage

## Security Checklist

- [ ] API keys not exposed in code
- [ ] No sensitive data in public repos
- [ ] HTTPS enabled on all domains
- [ ] CORS properly configured
- [ ] Request rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] SQL injection protection (Prisma handles this)
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented (if needed)
- [ ] Password hashing (not needed with Firebase)
- [ ] Session management secure
- [ ] Secrets not logged to console

## Performance Optimization

- [ ] Frontend bundle size analyzed
- [ ] Images optimized (next/image)
- [ ] CSS is minimized
- [ ] JavaScript is minified
- [ ] Database queries are optimized
- [ ] API response times acceptable
- [ ] Caching strategy implemented
- [ ] CDN configured (if needed)

## Monitoring & Logging

### Set Up Monitoring

- [ ] Error tracking (Sentry, LogRocket, etc.)
- [ ] Uptime monitoring (UptimeRobot, etc.)
- [ ] Performance monitoring (New Relic, Datadog, etc.)
- [ ] Database monitoring enabled
- [ ] Backend logging configured
- [ ] Frontend error reporting

### Alerts Configured

- [ ] High error rate alert
- [ ] Service down alert
- [ ] Database connection alert
- [ ] API response time alert
- [ ] Disk space alert
- [ ] Memory usage alert

## Backup & Recovery

- [ ] Daily database backups scheduled
- [ ] Backup storage is redundant
- [ ] Recovery process documented
- [ ] Test restore from backup
- [ ] Retention policy defined
- [ ] Disaster recovery plan in place

## Documentation

- [ ] README.md updated with production URLs
- [ ] API documentation created
- [ ] Database schema documented
- [ ] Deployment instructions written
- [ ] Environment variables documented
- [ ] Troubleshooting guide created
- [ ] Team access and credentials documented
- [ ] Runbooks for common issues

## Post-Launch

- [ ] Monitor error rates for 24-48 hours
- [ ] Check user feedback and support tickets
- [ ] Verify analytics are working
- [ ] Performance benchmarks established
- [ ] Security scan performed
- [ ] Load test completed
- [ ] Accessibility audit performed
- [ ] SEO checklist completed

## Ongoing Maintenance

- [ ] Set up dependency update schedule
- [ ] Plan security patches schedule
- [ ] Document team handoff process
- [ ] Schedule regular backups review
- [ ] Plan database optimization
- [ ] Schedule performance reviews
- [ ] Plan feature rollout strategy

## Rollback Plan

- [ ] Rollback procedure documented
- [ ] Previous version tagged in Git
- [ ] Database rollback procedure tested
- [ ] Communication plan if issues arise
- [ ] Hotfix deployment process documented

---

## Notes

**Deployment Date**: _______________

**Deployed By**: _______________

**Version**: _______________

**Issues Encountered**: _______________

**Resolution**: _______________

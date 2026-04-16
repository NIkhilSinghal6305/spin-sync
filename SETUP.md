# Spin Sync - Setup & Deployment Guide

## Project Overview

Spin Sync is a complete online laundry booking system built with:

- **Frontend**: Next.js 16 with React 19 + TypeScript
- **Backend**: Express.js server
- **Database**: MySQL with native mysql2 driver (raw SQL queries)
- **Authentication**: Firebase Authentication
- **Payments**: Stripe integration (placeholder)
- **Styling**: Tailwind CSS + shadcn/ui components

## Prerequisites

Before getting started, ensure you have:

- Node.js 18+ installed
- pnpm package manager
- MySQL database running locally or remote connection
- Firebase project set up (for authentication)
- Stripe account (for payments integration)

## Environment Setup

### 1. Firebase Setup

Create a `.env.local` file in the project root with your Firebase credentials:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

For the backend, create `.env` with Firebase Admin credentials:

```bash
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

### 2. Database Setup

Create a MySQL database and configure the connection:

```bash
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=spin_sync
PORT=3001
```

Run the SQL setup script to create tables:

```bash
mysql -u root -p < scripts/setup-database.sql
```

This will create all necessary tables (users, services, bookings, payments, reviews, adminNotifications) and insert sample service data.

### 3. Stripe Setup (Optional)

Add your Stripe keys:

```bash
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

### 4. Backend URL Configuration

```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
NODE_ENV=development
```

## Installation & Running

### Install Dependencies

```bash
pnpm install
```

### Setup Database

The database tables and sample services are created automatically when you run the SQL setup script. Sample services include:
- Standard Wash ($25)
- Dry Cleaning ($45)
- Express Service ($35)
- Ironing Service ($20)
- Stain Removal ($30)
- Bulk Wash ($15)

### Development

Run both frontend and backend concurrently:

```bash
pnpm run dev
```

This will start:

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3001

### Production Build

```bash
pnpm run build
pnpm run start
```

## Project Structure

```
/app                 # Next.js app directory
  /auth             # Authentication pages (login, signup)
  /dashboard        # Protected user dashboard
  /services         # Services browsing and booking
  /layout.tsx       # Root layout with auth provider
  /page.tsx         # Homepage

/components          # React components
  /ui               # shadcn/ui components
  navigation.tsx    # Main navigation
  hero.tsx          # Hero section
  service-card.tsx  # Service card component
  testimonials.tsx  # Testimonials section

/contexts            # React contexts
  auth-context.tsx  # Firebase auth context

/lib                 # Utility functions
  firebase.ts       # Firebase initialization
  utils.ts          # shadcn utilities

/server              # Express.js backend
  /middleware       # Express middleware
  index.js          # Main server file

/prisma              # Database
  schema.prisma     # Prisma schema
  /migrations       # Database migrations

/public              # Static assets
```

## API Endpoints

### Services

- `GET /api/services` - Get all active services
- `GET /api/services/:id` - Get service details

### Bookings

- `GET /api/bookings/:userId` - Get user bookings
- `POST /api/bookings` - Create new booking

### Payments

- `POST /api/payments/create-intent` - Create Stripe payment intent
- `GET /api/payments/:bookingId` - Get payment status

### Reviews

- `POST /api/reviews` - Create booking review
- `GET /api/reviews/:serviceId` - Get service reviews

### Users

- `POST /api/users` - Create new user
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

### Admin

- `GET /api/admin/bookings` - Get all bookings (admin only)
- `GET /api/admin/notifications` - Get admin notifications

## Firebase Configuration

### Enable Authentication Methods

In Firebase Console:
1. Go to Authentication > Sign-in method
2. Enable Email/Password
3. Optionally enable Google, Apple, etc.

### Set Up Custom Claims (for admin role)

Use Firebase Admin SDK to set custom claims:

```javascript
admin.auth().setCustomUserClaims(uid, { admin: true })
```

## Stripe Integration (Next Steps)

To complete Stripe integration:

1. Initialize Stripe in backend:

```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
```

2. Update payment creation endpoint to use Stripe API
3. Set up webhook handler for payment confirmations
4. Implement client-side Stripe Elements for checkout

## Deployment

### Vercel Deployment

For the Next.js frontend:

```bash
vercel deploy
```

Set environment variables in Vercel dashboard under project settings.

### Backend Deployment (Node.js)

Deploy the backend to services like:

- Heroku
- Railway
- Render
- DigitalOcean App Platform

Ensure:

1. MySQL database is accessible
2. All environment variables are set
3. Backend URL is updated in frontend

### Database Deployment

Use managed MySQL services:

- PlanetScale
- AWS RDS
- DigitalOcean Managed Databases
- Google Cloud SQL

## Troubleshooting

### Authentication Issues

- Verify Firebase credentials in `.env.local`
- Check Firebase project settings
- Ensure proper CORS configuration on backend

### Database Connection

- Test MySQL connection string
- Check database user permissions
- Verify Prisma schema matches database

### API Connection

- Verify backend server is running
- Check `NEXT_PUBLIC_BACKEND_URL` configuration
- Inspect browser network tab for failed requests

### Build Issues

- Clear `.next` folder and rebuild
- Run `pnpm install` to ensure dependencies
- Check Node.js version compatibility

## Development Tips

- Use Prisma Studio to visualize data: `pnpm exec prisma studio`
- Check backend logs by adding `console.log('[v0]', message)`
- Use React DevTools browser extension for debugging
- Monitor network requests in browser DevTools

## Next Steps

1. **Complete Stripe Integration** - Add real payment processing
2. **Add Email Notifications** - Send booking confirmation emails
3. **Implement Real-time Updates** - Add WebSocket support for live status
4. **Add Admin Dashboard** - Create comprehensive admin panel
5. **Mobile App** - Build React Native mobile version
6. **Analytics** - Integrate analytics for business insights
7. **Customer Support** - Add live chat or support ticketing

## Support & Resources

- [Next.js Documentation](https://nextjs.org)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Prisma Documentation](https://prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)

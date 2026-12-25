# CaterFlow

A catering service management platform: customers compare packages and book events, managers run packages and events, admins oversee the platform.

**Live URL:** add after deployment

## Key features
- Role based dashboards for customer, catering manager and admin (BetterAuth + JWT)
- Package search, filtering, sorting and pagination
- Booking workflow with event progress and notifications
- AI catering assistant (Gemini)
- Pay after service completion (Stripe, in progress)

## npm packages
next, react, react-dom, better-auth, @better-auth/mongo-adapter, mongodb, motion, framer-motion, lucide-react, react-hot-toast, next-themes, tailwindcss, shadcn, @base-ui/react, class-variance-authority, cn, tw-animate-css

## Environment variables
MONGODB_URI, BETTER_AUTH_URL, BETTER_AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, IMGBB_API_KEY, NEXT_PUBLIC_API_BASE_URL

## Run
npm install && npm run dev
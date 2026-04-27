# Gurukul Education Platform - Web Frontend

A Next.js 14 powered web application for the Gurukul Education Platform.

## Project Structure

```
apps/web/
├── public/              # Static assets
├── src/
│   ├── app/             # Next.js App Router
│   │   ├── (auth)/      # Authentication pages
│   │   ├── (marketing)/ # Marketing and informational pages
│   │   ├── (courses)/   # Course-related pages
│   │   └── dashboard/   # Student dashboard
│   ├── components/      # Reusable React components
│   │   ├── common/      # Common components (buttons, forms)
│   │   ├── layout/      # Layout components (navbar, footer)
│   │   ├── courses/     # Course-specific components
│   │   ├── tests/       # Test series components
│   │   └── charts/      # Data visualization components
│   ├── features/        # Feature-based modules
│   │   ├── auth/
│   │   ├── courses/
│   │   ├── test-series/
│   │   ├── blogs/
│   │   └── payments/
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API client and services
│   ├── store/           # Zustand state management
│   ├── lib/             # Utility functions
│   ├── types/           # TypeScript types and interfaces
│   └── styles/          # Global styles
├── .env.example         # Environment variables template
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript configuration
├── next.config.js       # Next.js configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── postcss.config.js    # PostCSS configuration
```

## Features

### Pages Implemented
- **Home** - Landing page with hero and features
- **About** - Mission, vision, and company info
- **Courses** - Course listings with filters
- **Tests** - Mock exam platform information
- **Blogs** - Educational articles and insights
- **Faculty** - Instructor profiles
- **Resources** - Free study materials
- **Achievements** - Student success stories
- **Contact** - Support form and contact info
- **Auth** - Login and signup pages
- **Dashboard** - Student learning center

### Components
- Responsive Navbar with mobile menu
- Hero section with CTA buttons
- Course grid with filtering
- Contact form
- Footer with navigation

### Technology Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Style Presets**: PostCSS + Autoprefixer

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Create .env.local from .env.example
cp .env.example .env.local

# Update environment variables if needed
```

### Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Build & Deploy

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Environment Variables

See `.env.example` for available configuration options:
- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXT_PUBLIC_APP_NAME` - Application name
- `NEXT_PUBLIC_STRIPE_KEY` - Stripe public key
- `NEXT_PUBLIC_RAZORPAY_KEY` - Razorpay public key

## Folder Conventions

### Components Organization
- `components/common/` - Reusable UI components (Button, Input, Card)
- `components/layout/` - Layout wrappers (Navbar, Footer, Sidebar)
- `components/courses/` - Course-specific components
- `components/tests/` - Test/exam components
- `components/charts/` - Data visualization

### Feature Modules
- `features/auth/` - Authentication logic
- `features/courses/` - Course management
- `features/test-series/` - Test platform
- `features/blogs/` - Blog management
- `features/payments/` - Payment processing

### Services
- `services/api.ts` - Centralized API client with Axios

### State Management
- `store/authStore.ts` - User authentication state
- `store/courseStore.ts` - Course-related state

## Contributing

Follow these conventions:
1. Use TypeScript for all new code
2. Create types in `src/types/`
3. Use `'use client'` directive for interactive components
4. Organize components by feature/domain
5. Keep components small and focused
6. Use server components for static content

## Deployment

Ready to deploy on:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Docker

## Support

For issues and questions, visit [support@gurukul.com](mailto:support@gurukul.com)

---

© 2026 Gurukul Education Platform

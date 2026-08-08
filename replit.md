# Al Nassem International - Company Website

## Overview

This is a professional, luxury-styled company website for Al Nassem International Integrated Business Co. (شركة النسيم العالمية للأعمال المتكاملة), an Omani company specializing in government transaction processing, VIP business services, travel coordination, and real estate services. The website features an Apple-inspired design with smooth animations, RTL Arabic support, and a premium aesthetic using the company's brand colors.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: TailwindCSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (New York style)
- **Animations**: Framer Motion for smooth micro-interactions and scroll animations
- **State Management**: TanStack React Query for server state

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful JSON API endpoints under `/api/*`
- **Development Server**: Vite dev server with HMR proxied through Express

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Current Storage**: In-memory storage implementation (`MemStorage` class) with database schema ready for PostgreSQL

### Build System
- **Frontend Build**: Vite bundler outputting to `dist/public`
- **Backend Build**: esbuild bundling server to `dist/index.cjs`
- **Development**: `tsx` for TypeScript execution without compilation

### Project Structure
```
├── client/           # Frontend React application
│   ├── src/
│   │   ├── components/   # UI components (section components + shadcn/ui)
│   │   ├── pages/        # Page components
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data access layer
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between client/server
│   └── schema.ts     # Drizzle database schemas
└── migrations/       # Drizzle database migrations
```

### Design System
- **Primary Color**: `#50A0D0` (blue from company logo)
- **Direction**: RTL (Right-to-Left) for Arabic content
- **Typography**: Cairo, Tajawal (Arabic), Inter (English)
- **Theme**: Light mode with CSS variables for easy customization

## External Dependencies

### Frontend Libraries
- **@tanstack/react-query**: Server state management and data fetching
- **framer-motion**: Animation library for smooth transitions
- **@radix-ui/***: Headless UI primitives for accessible components
- **class-variance-authority**: Component variant management
- **embla-carousel-react**: Carousel functionality
- **date-fns**: Date formatting utilities

### Backend Libraries
- **express**: Web server framework
- **drizzle-orm**: TypeScript ORM for database operations
- **zod**: Runtime type validation
- **connect-pg-simple**: PostgreSQL session store (prepared for authentication)

### Database
- **PostgreSQL**: Primary database (requires `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migration and push tooling

### Development Tools
- **Vite**: Frontend build tool with React plugin
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution for development

## Recent Changes (January 2026)

### Website Implementation Complete
- Implemented full landing page with 10 major sections: Hero, Services, WhyUs, HowWeWork, Stats, About, Testimonials, FAQ, Contact, Footer
- All sections feature smooth scroll animations with Framer Motion
- RTL (Right-to-Left) layout fully implemented for Arabic content
- Apple-style luxury design with gradient backgrounds, glass effects, and premium typography
- Contact form uses shadcn Form components with react-hook-form and zod validation
- All interactive elements have data-testid attributes for testing
- Accessibility improvements: aria-labels, semantic HTML, proper form labeling
- Responsive design works on mobile, tablet, and desktop

### API Endpoints
- `POST /api/contact` - Submit contact form (name, phone, service, message)
- `GET /api/contact` - Get all contact messages (admin use)

### Component Structure
```
client/src/components/
├── Navbar.tsx       # Sticky navigation with mobile menu
├── Hero.tsx         # Main landing section with CTAs
├── Services.tsx     # 6 service cards grid
├── WhyUs.tsx        # 6 competitive advantage features
├── HowWeWork.tsx    # 3-step process timeline
├── Stats.tsx        # Animated statistics section
├── About.tsx        # Mission, Vision, Values cards
├── Testimonials.tsx # Customer reviews grid
├── FAQ.tsx          # Accordion-style FAQs
├── Contact.tsx      # Contact form + info cards
└── Footer.tsx       # Links + company info
```
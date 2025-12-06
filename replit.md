# Nesthome - Home Construction Platform

## Overview

Nesthome is a premium home construction platform designed for independent plot owners in Tier-2 and Tier-3 cities in India (primarily Indore). The platform connects homeowners with verified architects and contractors while providing transparent pricing, fixed-cost estimates, and milestone-based project management. The application features a lead generation system with Firebase integration, an admin dashboard for lead management, and a comprehensive marketing website showcasing services, process, and value propositions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight React Router alternative)
- TanStack Query (React Query) for server state management
- Tailwind CSS with custom design system for styling
- Radix UI primitives for accessible component foundation
- Shadcn/ui component library for pre-built UI components

**Design System:**
- Custom color palette: Deep green (`#2d5a4a`), gold accents (`#d4af37`), white, and neutral grays
- Two primary font families: 'Plus Jakarta Sans' (sans-serif) and 'Playfair Display' (display/serif)
- Responsive-first approach with mobile breakpoints at 768px
- Premium, trust-focused visual language

**Key Pages:**
- Home: Hero section with lead form, value pillars, process steps, services preview, project snippets
- Services: Detailed service offerings with cards
- How It Works: Step-by-step construction process explanation
- About: Company mission, vision, and why they exist
- Contact: Contact form and business information
- Partner Signup: Form for contractors/architects to join network
- Admin Dashboard: Lead management interface (password-protected)

**Global Components:**
- WhatsApp Floating Button: Fixed bottom-right, links to +91 7470404685, green WhatsApp branding
- Hero Lead Form: Embedded in hero section for quick lead capture (Name, Mobile, City, Plot Size)

**State Management Pattern:**
- Server state managed via TanStack Query with custom query client configuration
- Form state handled by React Hook Form with Zod validation
- Lead data persisted to both Firebase Realtime Database and localStorage as fallback
- In-memory state for admin dashboard lead display

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- ESM module system throughout
- Custom Vite middleware integration for development HMR
- Minimal API surface focused on lead submission

**API Endpoints:**
- `POST /api/leads` - Accepts lead form submissions, validates with Zod schema, syncs to Google Sheets

**Session Management:**
- Uses `connect-pg-simple` for PostgreSQL-backed session storage (configured but minimal auth in current implementation)
- Admin access uses simple password check (localStorage-based)

**Data Flow:**
1. Client submits lead via form
2. Server validates using Zod schema
3. Lead synced to Google Sheets via Google Sheets API
4. Response sent to client
5. Client saves to Firebase and localStorage for redundancy

### Data Storage Solutions

**Primary Storage: Firebase Realtime Database**
- Real-time NoSQL database for lead storage
- Anonymous authentication enabled for simple access
- Database structure: `/leads/{leadId}` with lead objects
- Configured for `asia-southeast1` region (closest to India)

**Backup Storage: LocalStorage**
- Browser-based fallback when Firebase unavailable
- Key: `nesthome_leads`
- Stores complete lead array as JSON

**Google Sheets Integration:**
- Leads automatically synced to Google Sheets for easy viewing/export
- Uses OAuth2 authentication via Replit Connectors
- Access token caching to minimize API calls
- Connector name: `google-sheet`

**Database Schema (Planned):**
- Drizzle ORM configured for PostgreSQL
- `users` table with id, username, password fields
- Database URL expected via `DATABASE_URL` environment variable
- Currently minimal usage - architecture prepared for future expansion

**Lead Data Model:**
```typescript
{
  id: string (UUID)
  name: string
  mobile: string (10-15 digits)
  city: string
  plotSize: string (numeric)
  budget: string (range selection)
  projectType: string
  startMonth: string
  notes?: string (optional)
  submittedAt: string (ISO timestamp)
  status: string (default: "New")
}
```

### Authentication & Authorization

**Current Implementation:**
- Anonymous Firebase authentication for lead submission (no user accounts)
- Admin dashboard uses simple password check stored in localStorage
- No JWT or session-based authentication for public-facing features

**Future Architecture:**
- PostgreSQL-backed session store already configured
- User schema defined for future admin/partner login
- Prepared for role-based access control expansion

### External Dependencies

**Firebase Services:**
- Firebase Realtime Database (lead storage)
- Firebase Authentication (anonymous auth)
- Configuration via environment variables:
  - `VITE_FIREBASE_API_KEY`
  - `VITE_FIREBASE_AUTH_DOMAIN`
  - `VITE_FIREBASE_PROJECT_ID`
  - `VITE_FIREBASE_STORAGE_BUCKET`
  - `VITE_FIREBASE_MESSAGING_SENDER_ID`
  - `VITE_FIREBASE_APP_ID`
  - `VITE_FIREBASE_MEASUREMENT_ID`

**Google Sheets API:**
- OAuth2 authentication via Replit Connectors
- Automatic lead synchronization
- Connector configuration: `google-sheet` via Replit environment
- Access tokens managed with expiry checking

**PostgreSQL (Neon):**
- Cloud PostgreSQL via `@neondatabase/serverless`
- Drizzle ORM for type-safe queries
- Connection via `DATABASE_URL` environment variable
- Currently configured but minimally used

**Third-Party UI Libraries:**
- Radix UI (headless components): Dialog, Select, Checkbox, Toast, etc.
- Embla Carousel for image carousels
- Lucide React for iconography
- Recharts for potential analytics visualization

**Development Tools:**
- Replit-specific plugins for development environment
- Vite plugins: React, Tailwind, error overlay, cartographer (dev only)

### Build & Deployment

**Build Process:**
- Client: Vite builds React app to `dist/public`
- Server: esbuild bundles Express server to `dist/index.js`
- Both use ESM format for consistency

**Environment Configuration:**
- Development: `NODE_ENV=development` with Vite HMR
- Production: `NODE_ENV=production` serves static files
- Separate dev scripts for client (`dev:client`) and server (`dev`)

**Static Assets:**
- Images stored in `attached_assets/` directory
- Vite alias: `@assets` for easy importing
- Generated images for hero, projects, process sections

### SEO & Meta Configuration

**Implementation:**
- Custom `<SEO>` component for page-specific meta tags
- Canonical URLs for proper indexing
- Open Graph and Twitter Card meta tags
- Robots.txt configured (allows indexing, blocks `/admin`)
- Comprehensive meta descriptions and keywords per page
- Structured for Google and Bing indexing

### Form Validation & Error Handling

**Validation Strategy:**
- Zod schemas for both client and server-side validation
- React Hook Form manages form state and validation
- Real-time field validation with error messages
- Server validates again before storage (defense in depth)

**Error Handling:**
- Toast notifications for user feedback
- Graceful fallback to localStorage if Firebase fails
- Console logging for debugging
- Custom error overlays in development via Replit plugin
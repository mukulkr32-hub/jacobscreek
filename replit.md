# Maeri - Homemade Premium Snacks E-commerce Platform

## Overview

Maeri is a modern e-commerce web application for selling homemade premium snacks including roasted makhana (foxnuts), rice sheets, and popcorn varieties. The platform features a bold, luxury dark theme with a customer-facing storefront and an admin dashboard for managing products, orders, and customers.

The application is built as a full-stack TypeScript monorepo with a React frontend and Express backend, connected to a PostgreSQL database via Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing instead of React Router

**UI & Styling:**
- Tailwind CSS v4 with custom design tokens for theming
- Shadcn UI component library (New York style) for consistent, accessible components
- Radix UI primitives for headless, accessible component foundations
- Framer Motion for animations and interactive effects
- Custom theme system supporting "premium" and "fun" visual variants

**State Management:**
- React Context API for cart state and theme preferences
- TanStack Query (React Query) for server state management and data fetching
- Local state with hooks for component-level concerns

**Design Decisions:**
- Bold luxury dark theme (#0d0d0d background) with orange accent (#FF5722)
- Custom fonts: Montserrat (sans-serif), Playfair Display (serif)
- Component-based architecture with separation of concerns
- Path aliases (@/, @shared/, @assets/) for clean imports
- Mobile-first responsive design

### Backend Architecture

**Server Framework:**
- Express.js as the HTTP server
- Node.js with native ESM module support
- TypeScript for type safety across the stack

**Authentication & Security:**
- Email-based OTP verification system for user authentication
- bcrypt.js for password hashing
- Admin authentication with hardcoded credentials (ADMIN_EMAIL, ADMIN_PASSWORD)
- No session management or JWT tokens currently implemented

**API Design:**
- RESTful API endpoints under `/api/*` prefix
- JSON request/response format
- Error handling with HTTP status codes
- CORS enabled for cross-origin requests

**Email Service:**
- Nodemailer integration with Gmail SMTP
- OTP generation and delivery for user verification
- Order confirmation emails
- Graceful degradation when email credentials not configured

**Data Access Layer:**
- Storage abstraction (IStorage interface) for database operations
- DatabaseStorage implementation using Drizzle ORM
- CRUD operations for users, products, orders, and OTP verifications

### Database Schema

**Technology:**
- PostgreSQL as the primary database
- Drizzle ORM for type-safe database queries and migrations
- Drizzle Kit for schema management and migrations

**Core Tables:**

1. **users** - Customer and admin accounts
   - Fields: id, email, password (hashed), name, phone, role, verified, createdAt
   - Role-based access (customer/admin)

2. **products** - Snack product catalog
   - Fields: id, name, price, desc, category, image, color, sellingPoints, active
   - Categories: Makhana, Rice Sheet, Popcorn

3. **orders** - Customer orders
   - Fields: id, customerName, customerEmail, customerPhone, items (JSONB), total, status, createdAt
   - Status tracking for order fulfillment

4. **otp_verifications** - Email verification codes
   - Fields: id, email, otp, expiresAt, verified, createdAt
   - Time-limited OTP tokens with expiration

**Schema Design Rationale:**
- UUID primary keys for security and distributed scalability
- JSONB for flexible order items storage
- Timestamps for audit trail
- Boolean flags for active/verified states
- Text fields for flexible string storage

### Build & Deployment

**Development Workflow:**
- Concurrent client (Vite) and server (tsx) processes
- Hot module replacement for rapid development
- TypeScript type checking separate from build

**Production Build:**
- Custom build script (script/build.ts) using esbuild
- Server bundling with selective dependency externalization
- Allowlist for bundled dependencies to reduce cold start times
- Client static assets built to dist/public
- Single-file server bundle (dist/index.cjs)

**Static Asset Serving:**
- Express serves built client from dist/public
- Fallback to index.html for client-side routing
- Public directory for static images and assets

**Environment Configuration:**
- DATABASE_URL for PostgreSQL connection
- GMAIL_USER and GMAIL_APP_PASSWORD for email
- NODE_ENV for development/production modes

## External Dependencies

### Third-Party Services

**Email Provider:**
- Gmail SMTP for transactional emails
- Requires app-specific password
- Used for OTP delivery and order confirmations

**Database:**
- PostgreSQL database (version not specified)
- Connection via DATABASE_URL environment variable
- Deployed instance required for production

### Key Libraries

**Frontend:**
- @tanstack/react-query - Server state management
- framer-motion - Animation library
- wouter - Routing
- sonner - Toast notifications
- react-hook-form + zod - Form validation
- lucide-react - Icon library

**Backend:**
- drizzle-orm + drizzle-kit - Database ORM
- pg - PostgreSQL client
- bcryptjs - Password hashing
- nodemailer - Email sending
- express - Web server

**Development:**
- vite - Build tool
- tsx - TypeScript execution
- esbuild - Production bundler
- tailwindcss - CSS framework

### Asset Management

**Image Storage:**
- Product images stored in attached_assets/generated_images/
- Static images served from client/public/
- OpenGraph images for social sharing
- Custom Vite plugin (vite-plugin-meta-images) updates meta tags with deployment URLs

**Fonts:**
- Google Fonts CDN for web fonts
- Libre Franklin and Playfair Display families
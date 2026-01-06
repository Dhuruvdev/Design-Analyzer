# replit.md

## Overview

This is a personal profile showcase application featuring an anime/sunset aesthetic with a cinematic "click to enter" overlay. The app displays user profiles with social media links, a custom status card, and optional background audio. It follows a modern full-stack architecture with React on the frontend and Express on the backend, using PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite with custom configuration for Replit integration
- **Routing**: Wouter (lightweight React router alternative)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Animations**: Framer Motion for smooth page transitions and interactive effects
- **UI Components**: Radix UI primitives wrapped with shadcn/ui styling

The frontend uses path aliases configured in both TypeScript and Vite:
- `@/*` → `./client/src/*`
- `@shared/*` → `./shared/*`
- `@assets` → `./attached_assets`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **HTTP Server**: Node.js native http module wrapping Express
- **Development**: Hot module replacement via Vite middleware in development mode
- **Production**: Static file serving from built assets

The server distinguishes between development and production modes:
- Development: Vite dev server middleware with HMR
- Production: Static file serving from `dist/public`

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Connection**: pg Pool with connection string from `DATABASE_URL` environment variable
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)

Database schema includes a `profiles` table with:
- User identity (username, displayName)
- Media URLs (avatarUrl, backgroundUrl, musicUrl)
- Social links stored as JSONB
- View count tracking
- Custom status message

### API Structure
- Routes defined in `shared/routes.ts` using a typed API definition pattern
- RESTful endpoints under `/api/profiles/`
- Profile fetching: `GET /api/profiles/:username`
- View tracking: `POST /api/profiles/:username/view`

### Build System
- Custom build script in `script/build.ts`
- Uses esbuild for server bundling with selective dependency bundling
- Vite for client build output to `dist/public`
- Production builds output to `dist/` directory

## External Dependencies

### Database
- **PostgreSQL**: Required via `DATABASE_URL` environment variable
- Uses `connect-pg-simple` for session storage compatibility

### Third-Party Libraries
- **shadcn/ui**: Component library with Radix UI primitives
- **Framer Motion**: Animation library for entrance effects
- **react-icons**: Social media brand icons (FaInstagram, FaSnapchat, etc.)
- **TanStack React Query**: Async state management
- **Drizzle ORM + drizzle-zod**: Database ORM with Zod schema generation

### Fonts (External CDN)
- Google Fonts: Cinzel, Plus Jakarta Sans, DM Sans, Fira Code, Geist Mono, Architects Daughter

### Replit-Specific Plugins
- `@replit/vite-plugin-runtime-error-modal`: Error overlay
- `@replit/vite-plugin-cartographer`: Development tooling (dev only)
- `@replit/vite-plugin-dev-banner`: Development banner (dev only)
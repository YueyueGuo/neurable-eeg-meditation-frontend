# Flo - Meditation Companion App

## Overview

Flo is a meditation and focus tracking application that provides real-time neurofeedback through simulated EEG data visualization. The app guides users through meditation sessions with an animated orb that changes color and behavior based on focus levels, tracks session statistics, and maintains a history of past meditation sessions.

The application is built as a full-stack web app with a React frontend and Express backend, designed to be deployed on Replit with PostgreSQL database support.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight React router. The app has four main routes:
- `/` - Home/landing page
- `/session` - Active meditation session with real-time focus tracking
- `/summary` - Post-session statistics and visualization
- `/history` - Historical session data and analytics

**State Management**: 
- React Query (@tanstack/react-query) for server state management and data fetching
- Local React state (useState/useEffect) for UI and session state
- localStorage for temporary session data persistence between session and summary pages

**UI Components**: Shadcn UI component library built on Radix UI primitives, styled with Tailwind CSS. The design system uses a "new-york" style variant with custom theme variables for consistent styling. Key custom components include:
- Orb visualization component with Framer Motion animations
- Session controls for meditation session management
- Chart components using Recharts for data visualization

**Styling Approach**: Utility-first CSS with Tailwind CSS v4, using CSS custom properties for theming. The app uses two custom font families: "Outfit" for display text and "Plus Jakarta Sans" for body text.

### Backend Architecture

**Framework**: Express.js with TypeScript, running in ESM mode.

**Development vs Production**: 
- Development mode uses Vite middleware for HMR and serves the client through the Express server
- Production mode serves pre-built static files from the dist directory
- Separate entry points (index-dev.ts and index-prod.ts) handle environment-specific setup

**API Structure**: RESTful API with the following endpoints:
- `POST /api/sessions` - Create a new meditation session
- `GET /api/sessions` - Retrieve all sessions (ordered by completion date)
- `GET /api/sessions/:id` - Retrieve a specific session by ID

**Data Layer**: Repository pattern with a `DatabaseStorage` class implementing an `IStorage` interface, providing abstraction over database operations.

**Validation**: Zod schemas for runtime type validation on API requests, with schemas derived from Drizzle ORM table definitions.

### Database Schema

**ORM**: Drizzle ORM configured for PostgreSQL (Neon serverless) with WebSocket support.

**Tables**:

1. **users** - User authentication (currently defined but not actively used in the app flow)
   - id: UUID primary key
   - username: Unique text field
   - password: Text field for hashed passwords

2. **sessions** - Meditation session records
   - id: Serial primary key
   - start: Unix timestamp (double precision) marking session start
   - label: Text description of the session
   - duration: Integer storing session length in seconds
   - averageFocus: Focus level averaged over the session (0-1 scale, stored as double)
   - timeInZone: Seconds spent above focus threshold (integer)
   - timeseries: JSONB array of focus measurements with timestamps
   - completedAt: Timestamp with default to current time

**Migration Strategy**: Uses drizzle-kit with migrations stored in `/migrations` directory. Schema defined in shared TypeScript code for type safety across frontend and backend.

### Data Flow Pattern

1. User starts meditation session on `/session` page
2. Mock EEG hook simulates focus data at regular intervals (stored in component state)
3. On session completion, data is saved to localStorage
4. Navigation to `/summary` triggers automatic session save to database via POST request
5. Summary page displays session statistics and clears localStorage
6. History page fetches all sessions from database and displays analytics

### Key Architectural Decisions

**Simulated EEG Data**: Rather than integrate with real EEG hardware, the app uses a sophisticated mock data generator (`useEEGData` hook) that simulates realistic focus drift patterns with calibration period, trend-based movement, and state-aware messaging. This allows the app to demonstrate full functionality without hardware dependencies.

**Monorepo Structure**: The codebase uses a monorepo pattern with three main directories:
- `client/` - React frontend application
- `server/` - Express backend application  
- `shared/` - Shared TypeScript types and schemas (database schema, validation)

**Type Safety**: End-to-end type safety achieved through:
- Shared Zod schemas between frontend and backend
- Drizzle ORM generating TypeScript types from database schema
- Path aliases configured in tsconfig for clean imports (@/, @shared/, @assets/)

**Session Data Storage**: Two-tier approach with localStorage as temporary storage between session and summary pages, then persistence to PostgreSQL. This prevents data loss on navigation while maintaining server as source of truth.

**Progressive Web App**: Includes manifest.json and meta tags for PWA capabilities, allowing installation on mobile devices with appropriate icons and theme colors.

## External Dependencies

### Third-Party Services

**Database**: Neon Serverless PostgreSQL
- Connection via `@neondatabase/serverless` package with WebSocket support
- Connection string expected in `DATABASE_URL` environment variable
- Used for persistent storage of user data and meditation sessions

**Replit Platform Services**:
- Vite plugins for Replit-specific features (cartographer for code navigation, dev banner, runtime error modal)
- Custom meta images plugin to update OpenGraph images with Replit deployment URLs
- Deployment URL detection for production environments

### Key NPM Packages

**Frontend Core**:
- React 18 with react-dom
- Wouter for routing
- @tanstack/react-query for data fetching and caching
- Framer Motion for animations

**UI & Styling**:
- Tailwind CSS v4 with @tailwindcss/vite
- Radix UI component primitives (@radix-ui/*)
- Shadcn UI component library
- Recharts for data visualization
- Lucide React for icons

**Backend Core**:
- Express.js web framework
- Drizzle ORM with drizzle-kit for migrations
- ws (WebSocket) for Neon serverless connection

**Validation & Type Safety**:
- Zod for runtime validation
- drizzle-zod for schema generation
- zod-validation-error for friendly error messages

**Build Tools**:
- Vite for frontend bundling and dev server
- esbuild for backend production bundling
- tsx for TypeScript execution in development

**Development**:
- TypeScript with strict mode enabled
- date-fns for date manipulation
- nanoid for unique ID generation
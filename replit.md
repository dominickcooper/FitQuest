# FitQuest - Gamified Fitness Tracking Application

## Overview

FitQuest is a gamified weight and fitness tracking application designed with a bold, masculine "gym bro" aesthetic. The application helps users track their weight, body fat percentage, and fitness metrics while earning points, unlocking badges, and leveling up. It features social components including leaderboards, friend connections, and a social feed for sharing progress.

The application is built as a full-stack TypeScript web application with a React frontend and Express backend, utilizing PostgreSQL for data persistence through Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR and optimized production builds
- Wouter for lightweight client-side routing

**UI Framework:**
- shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Framer Motion for animations and micro-interactions
- Design follows a "masculine gym bro" aesthetic with bold colors, aggressive red primary (350° 85% 45%), and performance-focused typography using Inter and Outfit fonts

**State Management:**
- TanStack Query (React Query) for server state management, caching, and data synchronization
- Local component state with React hooks for UI state

**Data Visualization:**
- Recharts library for weight progress graphs and fitness metrics visualization

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server and API routing
- TypeScript for type safety across the entire backend
- RESTful API design pattern for client-server communication

**Development Environment:**
- Custom Vite middleware integration for seamless development experience
- Hot module replacement (HMR) in development mode
- Separate production build process using esbuild for server bundling

**API Structure:**
- Route handlers organized in `/server/routes.ts`
- Endpoints for weight tracking (`/api/weight`), fitness metrics (`/api/fitness`), social features (`/api/posts`), badges (`/api/badges`), and user management
- Demo user system currently in place (hardcoded `"demo-user"`) intended for replacement with proper authentication

**Business Logic:**
- Gamification system awards points for logging activities (50 points per weight entry)
- Streak tracking for consecutive daily activity
- Badge unlock system with conditional triggers
- Level progression based on accumulated points

### Data Storage

**Database:**
- PostgreSQL as the primary relational database
- Neon Database serverless PostgreSQL driver (`@neondatabase/serverless`) for cloud-native deployments
- Connection managed through environment variable `DATABASE_URL`

**ORM & Schema:**
- Drizzle ORM for type-safe database queries and schema management
- Schema defined in `/shared/schema.ts` with Zod integration for runtime validation
- Database tables include:
  - `users` - User profiles with points, level, streaks, and goals
  - `weight_entries` - Weight and body fat measurements over time
  - `fitness_metrics` - Daily steps, calories, and active minutes
  - `badges` - Achievement definitions
  - `user_badges` - User's unlocked achievements with timestamps
  - `friendships` - Social connections between users
  - `social_posts` - User-generated content with captions and images
  - `post_likes` - Social engagement tracking

**Storage Abstraction:**
- Interface-based storage layer (`IStorage`) allowing for multiple implementations
- `MemStorage` class for in-memory development/testing
- Designed for easy swap to production database implementation

### Authentication & Authorization

**Current State:**
- Placeholder authentication using hardcoded demo user ID
- Session management infrastructure prepared with `connect-pg-simple` for PostgreSQL-backed sessions

**Intended Architecture:**
- User authentication to be implemented with session-based approach
- Password hashing required for user credentials
- Session storage in PostgreSQL for scalability

### External Dependencies

**UI Component Libraries:**
- Radix UI primitives (@radix-ui/*) for accessible base components including dialogs, dropdowns, popovers, tooltips, and form controls
- cmdk for command palette functionality
- embla-carousel-react for carousel components
- Lucide React for consistent icon system

**Styling & Design:**
- Tailwind CSS with custom theme configuration
- PostCSS for CSS processing and autoprefixer
- Custom CSS variables for theme switching (light/dark mode)
- Google Fonts integration (Inter, Outfit)

**Data & Forms:**
- React Hook Form with Zod resolvers for type-safe form validation
- date-fns for date manipulation and formatting
- class-variance-authority for component variant management

**Development Tools:**
- Replit-specific plugins for development environment integration
- TypeScript for full-stack type safety
- tsx for TypeScript execution in development

**Build & Deployment:**
- Vite for frontend bundling
- esbuild for backend bundling in production
- Drizzle Kit for database migrations and schema management
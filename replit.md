# Muhammad Salman's Portfolio Website

## Overview

This is a modern, single-page portfolio website for Muhammad Salman, a QA Automation Engineer. The application is built as a full-stack project with a React frontend and Express backend, designed to showcase professional skills, projects, and experience in an impressive, visually polished interface. The portfolio aims to make a strong impression on hiring managers with its clean design, smooth animations, and professional presentation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional UI components
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Theme System**: Custom theme provider with light/dark mode toggle using CSS variables
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: tsx for TypeScript execution in development
- **Storage**: In-memory storage implementation with interface for future database integration
- **Build Process**: esbuild for production bundling with external package handling

### Project Structure
- **Monorepo Design**: Unified codebase with separate client and server directories
- **Shared Code**: Common TypeScript definitions and schemas in shared directory
- **Component Organization**: Hierarchical UI components with reusable shadcn/ui primitives
- **Asset Management**: Dedicated attached_assets directory for project resources

### Database & Schema Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe database operations
- **Schema**: User model with username/password fields and UUID primary keys
- **Migrations**: Automated database migration system with drizzle-kit
- **Validation**: Zod schemas for runtime type validation and data integrity

### Styling & Design System
- **CSS Framework**: Tailwind CSS with custom configuration and design tokens
- **Component Library**: Radix UI primitives wrapped with shadcn/ui for accessibility
- **Theme Variables**: CSS custom properties for consistent color schemes and spacing
- **Typography**: Inter and Fira Code fonts for professional appearance
- **Responsive Design**: Mobile-first approach with adaptive layouts

### Development & Build Pipeline
- **Development Server**: Vite dev server with hot module replacement
- **Production Build**: Static asset generation with Express server for API endpoints
- **Type Checking**: Comprehensive TypeScript configuration with strict mode
- **Code Quality**: ESLint integration and import path aliases for clean code organization

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router alternative (Wouter)
- **Build Tools**: Vite with React plugin, TypeScript compiler, esbuild for production
- **Development**: tsx for TypeScript execution, Replit integration plugins

### Database & Data Layer
- **Database**: PostgreSQL via Neon serverless (configured but not actively used)
- **ORM**: Drizzle ORM with PostgreSQL adapter and schema generation
- **Validation**: Zod for schema validation and type inference
- **Session Storage**: connect-pg-simple for PostgreSQL session management

### UI & Design Dependencies
- **Component Library**: Complete Radix UI component suite for accessibility
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Icons**: Lucide React for consistent iconography
- **Utilities**: clsx and tailwind-merge for conditional styling
- **Form Handling**: React Hook Form with Hookform resolvers

### Additional Features
- **Date Handling**: date-fns for date manipulation and formatting
- **Carousel**: Embla Carousel React for image/content sliders
- **Command Palette**: cmdk for search and command functionality
- **Charts**: Recharts integration for data visualization (configured)
- **Class Variants**: class-variance-authority for component styling patterns

### Development & Deployment
- **Type Safety**: Comprehensive TypeScript setup with strict checking
- **Hot Reload**: Vite HMR for instant development feedback
- **Production Optimization**: Code splitting and asset optimization via Vite
- **Replit Integration**: Custom plugins for Replit development environment
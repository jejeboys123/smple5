# Overview

This is a full-stack TypeScript application that provides an AI-powered chat interface for discussing EthOS (Ethereum Operating System). The application features "EthOS Agent" with custom EthOS flag branding, allowing users to engage in conversations about the revolutionary DeFi sandbox platform. It features a modern React frontend with shadcn/ui components and an Express.js backend with Google's Gemini AI integration, with English language interface.

**Ready for Deployment**: Complete GitHub and Vercel deployment package prepared with all necessary configuration files, documentation, and environment setup.

# User Preferences

Preferred communication style: Simple, everyday language.
Interface language: English (converted from Indonesian per user request).
Enhanced fallback responses: Comprehensive knowledge base integrated with 20+ specific responses covering EOS tokens, $AIR rewards, BOOST system, reflections, gamified mechanics, farming, participation methods, contract address, and DEX trading links.
Deployment preference: GitHub repository with Vercel deployment ready package.

# System Architecture

## Frontend Architecture
The client uses React 18 with TypeScript and modern tooling:
- **Build System**: Vite for fast development and optimized production builds
- **UI Framework**: shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming support
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

The application uses a component-based architecture with reusable UI components and custom hooks for mobile detection and toast notifications.

## Backend Architecture
The server is built with Express.js and follows RESTful API patterns:
- **Runtime**: Node.js with ESM modules
- **API Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Validation**: Zod schemas shared between client and server
- **Session Management**: In-memory storage with plans for PostgreSQL persistence

The backend uses a layered architecture with separate concerns for routing, storage, and external service integration.

## Data Storage
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema**: Three main entities - users, messages, and articles
- **Current Implementation**: Memory-based storage for development with database migration support
- **ORM**: Drizzle provides type-safe database queries and automatic migrations

## Authentication & Authorization
The application currently uses a basic session-based system:
- Session IDs are generated for chat conversations
- No user authentication is currently implemented
- Sessions are stored in memory (development) with PostgreSQL session store configured

## External Service Integration
- **AI Provider**: Google Gemini AI (formerly Bard) for generating contextual responses
- **API Integration**: Uses Google's official GenAI SDK
- **Context Management**: Maintains conversation history and article content for AI responses
- **Error Handling**: Graceful fallbacks for AI service failures

The AI integration provides article-aware responses by including the article content and conversation history in prompts to the Gemini model.

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend framework with modern hooks and concurrent features
- **Express.js**: Backend web framework for Node.js
- **TypeScript**: Type safety across the entire application stack
- **Vite**: Fast build tool and development server

## Database & ORM
- **PostgreSQL**: Primary database (configured via Neon Database serverless)
- **Drizzle ORM**: Type-safe database toolkit with migrations
- **Drizzle Kit**: CLI tool for database schema management

## UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives (30+ components)
- **shadcn/ui**: Pre-built component library
- **Lucide React**: Icon library

## State Management & Data Fetching
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management
- **Zod**: Runtime type validation and schema definition

## AI & External Services
- **Google GenAI**: Google's Gemini AI SDK for natural language processing
- **Connect PG Simple**: PostgreSQL session store for Express

## Development & Build Tools
- **ESBuild**: Fast JavaScript bundler for server builds
- **PostCSS**: CSS processing with Autoprefixer
- **TSX**: TypeScript execution for development
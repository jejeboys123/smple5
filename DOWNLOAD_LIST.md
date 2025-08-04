# 📁 EthOS Agent - Complete Download Package

## Download Instructions
Copy all files below to create your GitHub repository. Maintain the exact folder structure.

---

## 📋 Root Directory Files

### package.json
```json
{
  "name": "ethos-agent",
  "version": "1.0.0",
  "type": "module",
  "license": "MIT",
  "scripts": {
    "dev": "NODE_ENV=development tsx server/index.ts",
    "build": "vite build && esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist",
    "start": "NODE_ENV=production node dist/index.js",
    "check": "tsc",
    "db:push": "drizzle-kit push",
    "vercel-build": "npm run build"
  },
  "dependencies": {
    "@google/genai": "^1.12.0",
    "@hookform/resolvers": "^3.10.0",
    "@neondatabase/serverless": "^0.10.4",
    "@radix-ui/react-accordion": "^1.2.4",
    "@radix-ui/react-alert-dialog": "^1.1.7",
    "@radix-ui/react-avatar": "^1.1.4",
    "@radix-ui/react-button": "^1.1.4",
    "@radix-ui/react-card": "^1.1.4",
    "@radix-ui/react-dialog": "^1.1.7",
    "@radix-ui/react-dropdown-menu": "^2.1.7",
    "@radix-ui/react-form": "^0.1.0",
    "@radix-ui/react-input": "^1.1.4",
    "@radix-ui/react-label": "^2.1.3",
    "@radix-ui/react-scroll-area": "^1.2.4",
    "@radix-ui/react-separator": "^1.1.3",
    "@radix-ui/react-slot": "^1.2.0",
    "@radix-ui/react-tabs": "^1.1.4",
    "@radix-ui/react-textarea": "^1.1.4",
    "@radix-ui/react-toast": "^1.2.7",
    "@tanstack/react-query": "^5.60.5",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "drizzle-orm": "^0.36.4",
    "drizzle-zod": "^0.5.1",
    "express": "^4.21.1",
    "express-session": "^1.18.1",
    "framer-motion": "^11.15.0",
    "lucide-react": "^0.460.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.54.0",
    "tailwind-merge": "^2.5.4",
    "tailwindcss-animate": "^1.0.7",
    "typescript": "^5.6.3",
    "wouter": "^3.3.5",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@types/express": "^5.0.0",
    "@types/express-session": "^1.18.0",
    "@types/node": "^22.9.0",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.3",
    "autoprefixer": "^10.4.20",
    "drizzle-kit": "^0.29.1",
    "esbuild": "^0.24.0",
    "postcss": "^8.5.1",
    "tailwindcss": "^3.4.14",
    "tsx": "^4.19.2",
    "vite": "^5.4.10"
  }
}
```

### .env.example
```env
# Environment Configuration

# Google Gemini AI API Key (Required)
# Get your API key from: https://makersuite.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here

# Database Configuration (Required)
# PostgreSQL connection string
# Example: postgresql://username:password@localhost:5432/ethos_agent
DATABASE_URL=postgresql://username:password@localhost:5432/ethos_agent

# Application Environment
NODE_ENV=development

# Optional: Alternative API key name for compatibility
GOOGLE_API_KEY=your_gemini_api_key_here
```

### .gitignore
```
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Build outputs
dist/
build/
.vite/

# IDE and editor files
.vscode/
.idea/
*.swp
*.swo
*~

# OS generated files
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# Logs
logs
*.log

# Runtime data
pids
*.pid
*.seed

# Coverage directory used by tools like istanbul
coverage/

# Database
*.sqlite
*.db

# Temporary folders
tmp/
temp/

# Replit specific
.replit
.upm
replit.nix

# Package manager
.npm
.yarn-integrity
yarn.lock
package-lock.json

# ESLint cache
.eslintcache

# TypeScript cache
*.tsbuildinfo

# Optional npm cache directory
.npm

# Optional REPL history
.node_repl_history

# Vercel
.vercel
```

### vercel.json
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server/index.ts",
      "use": "@vercel/node",
      "config": {
        "includeFiles": ["server/**", "shared/**", "attached_assets/**"]
      }
    },
    {
      "src": "client/**",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist/public"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/server/index.ts"
    },
    {
      "src": "/(.*)",
      "dest": "/client/$1"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  },
  "functions": {
    "server/index.ts": {
      "maxDuration": 30
    }
  }
}
```

---

## 📁 Copy All Source Files

After creating the above configuration files, download ALL these folders and files from the project:

```
📁 attached_assets/
  └── ethos flag_1754314700667.jpg

📁 client/
  ├── index.html
  └── src/ (entire folder with all subfolders)

📁 server/
  ├── index.ts
  ├── routes.ts
  ├── storage.ts
  ├── vite.ts
  └── services/
      └── gemini.ts

📁 shared/
  └── schema.ts

📄 README.md
📄 DEPLOYMENT.md
📄 SETUP_INSTRUCTIONS.md
📄 tsconfig.json
📄 tailwind.config.ts
📄 vite.config.ts
📄 components.json
📄 drizzle.config.ts
📄 postcss.config.js
```

## 🚀 Ready for Upload

1. Create new GitHub repository
2. Upload all files maintaining folder structure
3. Follow DEPLOYMENT.md for Vercel setup
4. Add environment variables in Vercel dashboard

Your EthOS Agent is ready for deployment! 🎉
# EthOS Agent

An AI-powered chat application specialized in discussing EthOS (Ethereum Operating System) - a revolutionary DeFi sandbox platform.

## Features

- **EthOS Agent**: AI chatbot with comprehensive knowledge about EthOS ecosystem
- **Custom Branding**: EthOS flag logo and themed interface
- **Contract Information**: Instant access to contract address and DEX trading links
- **Fallback System**: Robust offline responses with 20+ predefined answers
- **Modern UI**: React + TypeScript with shadcn/ui components
- **Real-time Chat**: Live conversation with message history

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, Node.js
- **AI**: Google Gemini AI integration
- **Database**: PostgreSQL with Drizzle ORM
- **Deployment**: Vercel-ready configuration

## Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Google Gemini API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ethos-agent
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
GEMINI_API_KEY=your_gemini_api_key_here
DATABASE_URL=your_postgresql_connection_string
NODE_ENV=development
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### Production Build

Build for production:
```bash
npm run build
```

## Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard:
   - `GEMINI_API_KEY`
   - `DATABASE_URL`
   - `NODE_ENV=production`
3. Deploy automatically on push to main branch

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Google Gemini AI API key | Yes |
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NODE_ENV` | Environment (development/production) | Yes |

## EthOS Information

- **Contract Address**: `0x8164B40840418C77A68F6f9EEdB5202b36d8b288`
- **DEX Trading**: [https://dexscreener.com/ethereum/0xd277b8bef27af6c2dc0a8aeddd23a57637892270](https://dexscreener.com/ethereum/0xd277b8bef27af6c2dc0a8aeddd23a57637892270)

## Knowledge Base

The agent can answer questions about:
- EthOS ecosystem and features
- $EOS and $AIR tokens
- BOOST system and reflections
- Flywheel mechanics
- Gamification features
- Contract address and trading information
- How to participate and get started

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/         # Application pages
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utilities
├── server/                # Express backend
│   ├── services/          # External services (Gemini AI)
│   ├── routes.ts          # API routes
│   └── storage.ts         # Data layer
├── shared/                # Shared types and schemas
└── attached_assets/       # Static assets
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
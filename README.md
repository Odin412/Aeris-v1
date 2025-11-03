# Aeris - Intelligent Real Estate OS

**Powered by TitanAI**

A universal, AI-powered brokerage management and real estate marketplace platform designed for modern teams, built to think, act, and grow smarter every day.

## 🚀 Features

- 🏢 **Multi-Tenant Brokerage Management** - Complete CRM, agent onboarding, and deal management
- 💬 **Real-Time Collaboration** - Team feeds, direct messaging, and notifications
- 🌐 **Universal Marketplace** - Buy, sell, rent, invest - all in one place
- 🧠 **TitanAI Intelligence** - AI-powered automation, recommendations, and insights
- 📱 **Mobile-First** - Full-featured iOS and Android apps
- 🎨 **White-Label Ready** - Customizable branding for each brokerage
- 🔒 **Enterprise Security** - Multi-tenant isolation, encryption, and audit trails

## 📦 Project Structure

```
aeris-v1/
├── api/                    # Backend API (Express + TypeScript)
│   ├── src/
│   │   ├── modules/       # Feature modules
│   │   ├── core/          # Core services (auth, db, logger)
│   │   ├── middleware/    # Express middleware
│   │   └── index.ts       # Entry point
│   └── prisma/            # Database schema and migrations
├── frontend/              # Web application (React + Tailwind)
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API clients
│   │   └── App.tsx        # Main app component
├── mobile/                # Mobile app (React Native + Expo)
│   ├── src/
│   │   ├── screens/       # Screen components
│   │   ├── components/    # Reusable components
│   │   └── App.tsx        # Main app component
└── shared/                # Shared types and utilities
    └── src/
        ├── types/         # TypeScript types
        └── utils/         # Shared utilities
```

## 🛠️ Tech Stack

- **Backend**: Express.js, TypeScript, Prisma, PostgreSQL, Socket.IO
- **Frontend**: React, TypeScript, Tailwind CSS, Vite
- **Mobile**: React Native, Expo
- **AI**: OpenAI, Anthropic, pgvector
- **Voice**: Vapi, ElevenLabs
- **Integrations**: RealEstateAPI.com, MLS, DocuSign, n8n

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm 9+
- PostgreSQL database
- API keys for AI and real estate services

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Aeris-v1
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Set up the database:
```bash
npm run prisma:migrate
npm run prisma:generate
```

5. Start the development servers:
```bash
npm run dev
```

This will start:
- Backend API: http://localhost:3001
- Frontend: http://localhost:3000

### Mobile Development

```bash
cd mobile
npm install
npm start
```

## 📖 Documentation

### API Endpoints

- `/health` - Health check
- `/api/v1/auth/*` - Authentication endpoints
- `/api/v1/tenants/*` - Tenant management
- `/api/v1/users/*` - User management
- `/api/v1/crm/*` - CRM and contacts
- `/api/v1/deals/*` - Deal management
- `/api/v1/properties/*` - Property listings
- `/api/v1/documents/*` - Document management
- `/api/v1/ai/*` - AI services and chat

### Architecture

Aeris follows a modular monolithic architecture with clear separation of concerns:

1. **Multi-Tenant Core** - Tenant isolation at database and application level
2. **Module-Based Structure** - Each feature is a self-contained module
3. **Event-Driven AI** - TitanAI observes events and takes automated actions
4. **Real-Time Communication** - Socket.IO for live updates
5. **Mobile-First Design** - Responsive UI optimized for mobile

## 🧠 TitanAI

TitanAI is the intelligent orchestration layer that powers Aeris:

- **Lead Router**: Automatically assigns leads based on rules and performance
- **Deal Copilot**: Monitors deals and flags risks
- **Listing Optimizer**: Improves property descriptions and photos
- **Client Success Agent**: Suggests follow-ups and actions
- **Broker Insights**: Provides performance analytics and forecasts

## 🔐 Security

- JWT-based authentication with refresh tokens
- Multi-tenant data isolation
- AES-256 encryption for sensitive data
- Role-based access control (RBAC)
- Audit logging for all actions
- Rate limiting and DDoS protection

## 📱 Mobile Apps

Full-featured mobile apps for iOS and Android built with React Native:

- Agent dashboard and CRM
- Real-time notifications
- Voice commands and AI chat
- Document viewing and signing
- Property search and listing

## 🎨 White-Label Branding

Each brokerage can customize:

- Logo and brand colors
- Custom domain
- Marketing materials
- Splash screens and favicons

All instances display "Powered by TitanAI" branding.

## 📊 Monitoring & Analytics

- Performance monitoring
- Error tracking and logging
- AI decision audit trails
- Business intelligence dashboards
- User analytics

## 🤝 Contributing

This is a proprietary platform. Contact the development team for contribution guidelines.

## 📄 License

Proprietary - All rights reserved

## 🆘 Support

For support, contact: support@aeris-platform.com

---

**Built with ❤️ by the TitanAI team**

# Getting Started with Aeris

Welcome to Aeris - your intelligent real estate operating system powered by TitanAI!

## Quick Start (Development)

### Prerequisites

- Node.js 18+ and npm 9+
- PostgreSQL 14+
- Git

### Installation

1. **Clone the repository**

\`\`\`bash
git clone <repository-url>
cd Aeris-v1
\`\`\`

2. **Install dependencies**

\`\`\`bash
npm install
\`\`\`

3. **Set up environment variables**

\`\`\`bash
cp .env.example .env
# Edit .env with your configuration
\`\`\`

4. **Set up database**

\`\`\`bash
# Create PostgreSQL database
createdb aeris

# Run migrations
npm run prisma:migrate

# Seed with demo data
npm run prisma:seed
\`\`\`

5. **Start development servers**

\`\`\`bash
# Start both API and Frontend
npm run dev
\`\`\`

This will start:
- **API**: http://localhost:3001
- **Frontend**: http://localhost:3000

6. **Login with demo credentials**

\`\`\`
Email: admin@demo.com
Password: Admin123!
Tenant: demo-brokerage
\`\`\`

## Project Structure

\`\`\`
Aeris-v1/
├── api/                    # Backend API (Express + TypeScript + Prisma)
├── frontend/               # Web App (React + Tailwind CSS)
├── mobile/                 # Mobile App (React Native + Expo)
├── shared/                 # Shared types and utilities
├── package.json            # Root package with workspace configuration
└── README.md              # Main documentation
\`\`\`

## Available Scripts

### Root Level

- \`npm run dev\` - Start API and Frontend in development mode
- \`npm run build\` - Build all workspaces
- \`npm run test\` - Run tests in all workspaces
- \`npm run lint\` - Lint all code
- \`npm run format\` - Format all code with Prettier

### API Workspace

- \`npm run dev --workspace=api\` - Start API in watch mode
- \`npm run build --workspace=api\` - Build API for production
- \`npm run prisma:generate --workspace=api\` - Generate Prisma Client
- \`npm run prisma:migrate --workspace=api\` - Run database migrations
- \`npm run prisma:studio --workspace=api\` - Open Prisma Studio
- \`npm run prisma:seed --workspace=api\` - Seed database

### Frontend Workspace

- \`npm run dev --workspace=frontend\` - Start frontend dev server
- \`npm run build --workspace=frontend\` - Build frontend for production
- \`npm run preview --workspace=frontend\` - Preview production build

## Architecture Overview

Aeris follows a modern, scalable architecture:

### Backend (API)
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with refresh tokens
- **Real-time**: Socket.IO for live updates
- **AI**: OpenAI and Anthropic for TitanAI features
- **Architecture**: Modular monolith with clear separation

### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State**: Zustand for global state
- **Data Fetching**: React Query
- **Forms**: React Hook Form with Zod validation
- **Routing**: React Router v6

### Mobile
- **Framework**: React Native with Expo
- **Navigation**: React Navigation
- **State**: Zustand (shared with web)
- **Voice**: Vapi integration

## Core Features

### 1. Multi-Tenant Architecture
Each brokerage operates as a separate tenant with:
- Isolated data
- Custom branding
- Independent settings
- User management

### 2. CRM System
- Lead and contact management
- Activity tracking
- Task management
- Automated follow-ups

### 3. Deal Pipeline
- Stage-based workflow
- Document management
- Commission tracking
- Timeline visualization

### 4. Property Marketplace
- Public property search
- Agent listings
- AI-powered recommendations
- Virtual tours

### 5. Communication
- Team feed and announcements
- Direct messaging
- Real-time notifications
- Channel-based collaboration

### 6. TitanAI Intelligence
- Chat assistant
- Property recommendations
- Listing optimization
- Lead routing
- Performance insights

## Development Workflow

### Making Changes

1. Create a feature branch
\`\`\`bash
git checkout -b feature/your-feature-name
\`\`\`

2. Make your changes in the appropriate workspace

3. Test your changes
\`\`\`bash
npm run lint
npm run test
\`\`\`

4. Commit with descriptive messages
\`\`\`bash
git add .
git commit -m "feat: add feature description"
\`\`\`

5. Push and create PR
\`\`\`bash
git push origin feature/your-feature-name
\`\`\`

### Database Changes

When modifying the database schema:

1. Edit \`api/prisma/schema.prisma\`
2. Create migration:
\`\`\`bash
cd api
npx prisma migrate dev --name description_of_change
\`\`\`
3. Prisma Client will auto-generate

### Adding API Endpoints

1. Create route file in \`api/src/modules/{module}/\`
2. Implement controller functions
3. Add route to \`api/src/index.ts\`
4. Update frontend API service in \`frontend/src/services/api.ts\`

### Adding Frontend Pages

1. Create page component in \`frontend/src/pages/\`
2. Add route to \`frontend/src/App.tsx\`
3. Update navigation in layouts

## Environment Variables

### Required for API

- \`DATABASE_URL\` - PostgreSQL connection string
- \`JWT_SECRET\` - Secret for JWT signing
- \`JWT_REFRESH_SECRET\` - Secret for refresh tokens

### Optional for Enhanced Features

- \`OPENAI_API_KEY\` - For AI features
- \`VAPI_API_KEY\` - For voice assistant
- \`REALESTATE_API_KEY\` - For property data
- \`DOCUSIGN_CLIENT_ID\` - For document signing
- \`AWS_*\` - For S3 document storage

## Common Tasks

### Reset Database

\`\`\`bash
cd api
npx prisma migrate reset
npm run prisma:seed
\`\`\`

### View Database

\`\`\`bash
cd api
npx prisma studio
\`\`\`

### Check API Health

\`\`\`bash
curl http://localhost:3001/health
\`\`\`

### Debug Mode

Set environment variable:
\`\`\`bash
LOG_LEVEL=debug npm run dev
\`\`\`

## Troubleshooting

### Port already in use

\`\`\`bash
# Find process using port
lsof -i :3001
lsof -i :3000

# Kill process
kill -9 <PID>
\`\`\`

### Database connection issues

- Verify PostgreSQL is running: \`pg_isready\`
- Check DATABASE_URL in .env
- Ensure database exists: \`psql -l\`

### Module not found errors

\`\`\`bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
\`\`\`

### Prisma Client issues

\`\`\`bash
cd api
npx prisma generate
\`\`\`

## Testing

### API Tests

\`\`\`bash
cd api
npm test
\`\`\`

### Frontend Tests

\`\`\`bash
cd frontend
npm test
\`\`\`

## Next Steps

1. ✅ Complete setup and run the application
2. 📖 Read the full documentation in README.md
3. 🎨 Customize branding in tenant settings
4. 🔌 Configure integrations (MLS, DocuSign, etc.)
5. 🤖 Set up AI services (OpenAI, Vapi)
6. 🚀 Deploy to production (see DEPLOYMENT.md)

## Resources

- **Documentation**: [README.md](./README.md)
- **Deployment Guide**: [DEPLOYMENT.md](./DEPLOYMENT.md)
- **API Documentation**: http://localhost:3001/api-docs (when running)
- **Component Library**: http://localhost:3000/styleguide (when running)

## Support

Need help getting started?

- **Email**: support@aeris-platform.com
- **Documentation**: https://docs.aeris-platform.com
- **Issues**: https://github.com/your-org/aeris/issues

---

**Powered by TitanAI** ⚡

Happy coding! 🚀

# Aeris Mobile App (React Native + Expo)

## Overview

The Aeris mobile app provides full-featured access to the Aeris platform on iOS and Android devices.

## Features

- 📱 **Native Performance** - Built with React Native and Expo for optimal performance
- 🔄 **Real-time Sync** - Live updates via Socket.IO
- 🎙️ **Voice Commands** - Integrated voice assistant for hands-free operation
- 📸 **Camera Integration** - Property photo capture and document scanning
- 📍 **Location Services** - Map-based property search and navigation
- 🔔 **Push Notifications** - Real-time alerts for leads, tasks, and messages
- 💬 **Chat & Messaging** - Full messaging capabilities
- 📊 **Dashboard** - Agent performance metrics and deal pipeline

## Quick Start

\`\`\`bash
cd mobile
npm install
npm start
\`\`\`

## App Structure

\`\`\`
mobile/
├── App.tsx                # Main app entry
├── app.json              # Expo configuration
├── src/
│   ├── screens/          # Screen components
│   │   ├── DashboardScreen.tsx
│   │   ├── CrmScreen.tsx
│   │   ├── DealsScreen.tsx
│   │   ├── PropertiesScreen.tsx
│   │   └── ...
│   ├── components/       # Reusable components
│   │   ├── PropertyCard.tsx
│   │   ├── DealCard.tsx
│   │   ├── ContactCard.tsx
│   │   └── ...
│   ├── navigation/       # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── services/         # API and services
│   │   ├── api.ts
│   │   ├── socket.ts
│   │   └── voice.ts
│   ├── stores/          # State management
│   │   ├── authStore.ts
│   │   └── dataStore.ts
│   ├── hooks/           # Custom hooks
│   └── utils/           # Utilities
└── assets/              # Images, fonts, etc.
\`\`\`

## Key Screens

### Dashboard
- Quick stats and KPIs
- Recent activity feed
- Upcoming tasks and appointments
- Quick actions

### CRM
- Contact list with search and filters
- Contact details and history
- Activity timeline
- Quick call/message actions

### Deals
- Deal pipeline visualization
- Deal details and timeline
- Document access
- Task management

### Properties
- Property search with map view
- Property details with photos
- Virtual tour integration
- Schedule showing

### Messages
- Conversation list
- Real-time messaging
- File sharing
- Voice messages

### Voice Assistant
- Voice command interface
- Natural language processing
- Action execution
- Hands-free operation

## Configuration

Create \`.env\` file in mobile directory:

\`\`\`env
API_URL=https://api.aeris-platform.com
SOCKET_URL=wss://api.aeris-platform.com
VAPI_API_KEY=your-vapi-api-key
GOOGLE_MAPS_API_KEY=your-google-maps-key
\`\`\`

## Building

### iOS

\`\`\`bash
expo build:ios
\`\`\`

### Android

\`\`\`bash
expo build:android
\`\`\`

## Publishing

\`\`\`bash
# Submit to App Store
expo submit:ios

# Submit to Google Play
expo submit:android
\`\`\`

## Development Guidelines

1. **TypeScript** - All code must be written in TypeScript
2. **Component Structure** - Use functional components with hooks
3. **State Management** - Use Zustand for global state
4. **Styling** - Use StyleSheet or styled-components
5. **Testing** - Write tests for critical features
6. **Performance** - Optimize lists with FlatList and memoization

## Features Roadmap

- [x] Authentication and user management
- [x] Dashboard and analytics
- [x] CRM and contact management
- [x] Deal pipeline
- [x] Property listings
- [x] Messaging and notifications
- [ ] Voice assistant integration
- [ ] Offline mode
- [ ] Biometric authentication
- [ ] Advanced search with filters
- [ ] Property comparison tool
- [ ] Digital signature
- [ ] AR property visualization

## Support

For mobile app support, contact: mobile@aeris-platform.com

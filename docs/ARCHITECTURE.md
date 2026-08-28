# Luminara Architecture

## System Design

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend Layer                        │
├─────────────────────────────────────────────────────────┤
│  Luminara Main App  │  Luminara Parents  │  Mobile App  │
│   (React/Next.js)   │   (React Admin)    │ (React Native)│
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│                    API Gateway Layer                     │
├─────────────────────────────────────────────────────────┤
│            Node.js/Express API Server                   │
│     ├─ Authentication & Authorization                   │
│     ├─ User Management                                  │
│     ├─ Content Delivery                                 │
│     └─ Analytics & Progress Tracking                    │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│                  Service Layer                          │
├─────────────────────────────────────────────────────────┤
│  ├─ AI Service (NLP, Pronunciation, Translation)       │
│  ├─ Content Service (Lesson Management)                │
│  ├─ User Service (Profiles, Progress)                  │
│  ├─ Parent Service (Monitoring, Controls)              │
│  └─ Gamification Service (Rewards, Achievements)       │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│                 Data Layer                              │
├─────────────────────────────────────────────────────────┤
│  ├─ PostgreSQL (Primary Database)                      │
│  ├─ Redis (Caching & Sessions)                         │
│  ├─ MongoDB (Content Storage)                          │
│  └─ S3 (Media Storage)                                 │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│              External Services                          │
├─────────────────────────────────────────────────────────┤
│  ├─ OpenAI/Google Cloud AI (NLP, Translation)          │
│  ├─ Google Text-to-Speech (Pronunciation)             │
│  ├─ Firebase (Push Notifications)                      │
│  └─ Stripe (Payment Processing)                        │
└─────────────────────────────────────────────────────────┘
```

## Key Components

### Frontend
- **Main App**: Lesson interface, practice modules, progress tracking
- **Parents App**: Child monitoring, content filtering, usage limits
- **Mobile**: Native experience for iOS/Android

### Backend
- **Express Server**: REST API endpoints
- **Authentication**: JWT-based auth with role-based access
- **Middleware**: Validation, error handling, logging

### AI Service
- **NLP Processing**: Language understanding and generation
- **Speech Recognition**: Audio processing for pronunciation
- **Translation**: Multi-language translation
- **Adaptive Learning**: ML-based difficulty adjustment

### Database
- **User Data**: PostgreSQL (users, progress, settings)
- **Content**: MongoDB (lessons, exercises)
- **Cache**: Redis (sessions, frequently accessed data)

## Data Flow

1. User interacts with Frontend
2. Request sent to API Gateway
3. Authentication validated
4. Appropriate service processes request
5. Data retrieved from database
6. Response sent back to frontend
7. AI services called for enhancement (async)

# Backend - Luminara API Server

## Setup
```bash
cd backend
npm install
npm run dev
```

## Environment Variables
```
PORT=3000
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
JWT_SECRET=your_secret_key
OPENAI_API_KEY=sk_...
GOOGLE_CLOUD_KEY=...
```

## API Endpoints
- `/api/auth` - Authentication
- `/api/users` - User management
- `/api/lessons` - Lesson content
- `/api/progress` - User progress
- `/api/parents` - Parent controls
- `/api/ai` - AI services
- `/api/gamification` - Rewards & achievements

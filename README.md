# Luminara - Language Learning Platform

## 🌍 Overview

Luminara is a comprehensive language learning platform designed for users aged 8-65, combining mobile apps, web interface, and AI-powered personalized learning. The platform offers interactive lessons, speech recognition, adaptive difficulty, and gamification to make language learning engaging and effective.

## 🎯 Key Features

### For Learners
- **Interactive Lessons**: Engaging content with vocabulary, grammar, and cultural insights
- **Speech Recognition**: AI-powered pronunciation feedback
- **Adaptive Learning**: Difficulty adjusts based on performance
- **Gamification**: Points, streaks, badges, and leaderboards
- **Multiple Languages**: Spanish, French, German, Mandarin, Japanese
- **Offline Mode**: Download lessons for offline practice
- **Progress Tracking**: Detailed analytics and achievements

### For Parents (8-13 age group)
- **Parental Controls**: Screen time limits and content filtering
- **Progress Monitoring**: Real-time updates on child's learning
- **Safety Features**: Secure, age-appropriate content
- **Analytics Dashboard**: Detailed usage and progress reports

### For Educators
- **Classroom Integration**: Manage student groups
- **Custom Lesson Creation**: Build personalized curricula
- **Performance Analytics**: Track class and individual progress
- **Assignment Management**: Assign homework and track completion

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Luminara Platform                      │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────────┐  ┌──────────────────┐             │
│  ��  Web Application │  │  Mobile App      │             │
│  │  (React)         │  │  (React Native)  │             │
│  └────────┬─────────┘  └────────┬─────────┘             │
│           │                     │                       │
│           └──────────┬──────────┘                       │
│                      │                                  │
│           ┌──────────▼──────────┐                      │
│           │  API Gateway        │                      │
│           │  (Express.js)       │                      │
│           └──────────┬──────────┘                      │
│                      │                                  │
│  ┌──────────────────┼──────────────────┐              │
│  │                  │                  │              │
│  ▼                  ▼                  ▼              │
│ ┌──────────────┐  ┌──────────────┐  ┌─────���────────┐ │
│ │ AI Service   │  │ User Service │  │ Learning Svc │ │
│ │ • NLP        │  │ • Auth       │  │ • Lessons    │ │
│ │ • Translation│  │ • Profile    │  │ • Progress   │ │
│ │ • Speech     │  │ • Settings   │  │ • Analytics  │ │
│ │ • Content Gen│  │              │  │              │ │
│ └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                       │
│           ┌───────────────────────┐                 │
│           │  PostgreSQL Database  │                 │
│           │  • Users              │                 │
│           │  • Lessons            │                 │
│           │  • Progress           │                 │
│           │  • Achievements       │                 │
│           └───────────────────────┘                 │
│                                                       │
│  ┌───────────────────────────���──────────────────┐   │
│  │  External Services                            │   │
│  │  • OpenAI GPT-4 (Content, Analysis)          │   │
│  │  • Google Cloud (Speech, Translation)        │   │
│  │  • Firebase (Auth, Push Notifications)       │   │
│  │  • AWS S3 (File Storage)                     │   │
│  └──────────────────────────────────────────────┘   │
│                                                       │
└─────────────────────────────────────────────────────┘
```

## 📦 Project Structure

```
luminara/
├── web/                    # React web application
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── redux/         # State management
│   │   └── styles/        # CSS/styling
│   └── package.json
│
├── mobile/                 # React Native mobile app
│   ├── src/
│   │   ├── screens/       # Screen components
│   │   ├── navigation/    # Navigation setup
│   │   ├── services/      # API services
│   │   └── redux/         # State management
│   └── package.json
│
├── api/                    # API Gateway
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth, validation
│   │   ├── controllers/   # Business logic
│   │   └── models/        # Database models
│   ├── tests/
│   └── package.json
│
├── ai-service/             # AI & ML Service
│   ├── src/
│   │   ├── routes/        # Service endpoints
│   │   │   ├── nlp.js        # Natural Language Processing
│   │   │   ├── translation.js# Translation service
│   │   │   ├── speech.js     # Speech recognition/synthesis
│   │   │   ├── content.js    # Content generation
│   │   │   └── adaptive.js   # Adaptive learning
│   │   └── utils/
│   ├── tests/
│   └── package.json
│
├── database/
│   ├── schema.sql         # Database schema
│   ├── migrations/        # Database migrations
│   └── seeds/             # Sample data
│
├── docs/                  # Documentation
│   ├── API.md            # API documentation
│   ├── SETUP.md          # Setup guide
│   └── ARCHITECTURE.md   # Architecture details
│
└── package.json           # Root package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 13+
- Python 3.9+ (for ML components)
- Docker & Docker Compose (optional)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/luminara.git
cd luminara
```

2. **Install dependencies**
```bash
# Root dependencies
npm install

# Install all workspace dependencies
npm install --workspaces
```

3. **Setup environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Setup database**
```bash
psql -U postgres -f database/schema.sql
```

5. **Start services**
```bash
# Development mode
npm run dev

# This starts:
# - Web app on http://localhost:3000
# - API on http://localhost:3001
# - AI Service on http://localhost:3002
# - Mobile dev server on http://localhost:8081
```

## 🔧 Tech Stack

### Frontend
- **Web**: React 18, Redux, Axios, Tailwind CSS
- **Mobile**: React Native, Expo, Redux

### Backend
- **API Gateway**: Express.js, Node.js
- **AI Service**: Python (FastAPI), Node.js
- **Database**: PostgreSQL
- **Cache**: Redis

### External Services
- **AI/ML**: OpenAI GPT-4, Google Cloud APIs, TensorFlow.js
- **Auth**: Firebase Authentication
- **Storage**: AWS S3
- **Notifications**: Firebase Cloud Messaging
- **Analytics**: Google Analytics, Mixpanel

## 📚 Core Services

### AI Service (`ai-service/`)
Handles intelligent learning features:
- **NLP Module**: Text analysis, grammar correction, vocabulary extraction
- **Translation**: Multi-language translation with context
- **Speech**: Recognition, synthesis, and pronunciation feedback
- **Content Generation**: AI-generated lessons and exercises
- **Adaptive Learning**: Personalized difficulty adjustment

### Mobile App (`mobile/`)
Native iOS/Android experience:
- Dashboard with progress stats
- Interactive lessons with audio/video
- Speech practice with real-time feedback
- Offline lesson support
- Push notifications
- Parental controls (age 8-13)

### Web Application (`web/`)
Full-featured web interface:
- Lesson management
- Progress tracking
- Community features
- Teacher dashboard
- Analytics

## 🎮 Gamification System

- **Points**: Earned for completing lessons and exercises
- **Streaks**: Consecutive days of practice
- **Badges**: Achievements unlocked through milestones
- **Leaderboards**: Compete with friends and globally
- **Levels**: Progress through Beginner → Intermediate → Advanced
- **Rewards**: Unlock content and features

## 🧠 Adaptive Learning Algorithm

Luminara's adaptive system:
1. Assesses user performance on each exercise
2. Analyzes learning patterns and weak areas
3. Adjusts difficulty in real-time
4. Recommends personalized practice content
5. Predicts optimal learning pace
6. Suggests review schedules using spaced repetition

## 🔐 Security

- End-to-end encryption for sensitive data
- OAuth 2.0 authentication
- JWT tokens for API requests
- Rate limiting and DDoS protection
- Regular security audits
- GDPR and COPPA compliance
- Parental consent management

## 📊 Analytics

Tracking user engagement and learning outcomes:
- Daily active users (DAU)
- Lesson completion rates
- Average session duration
- Feature usage metrics
- Learning effectiveness metrics
- A/B testing framework

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@luminara.com or visit our [Help Center](https://help.luminara.com)

## 🗺️ Roadmap

- [ ] Expand to 15+ languages
- [ ] Add immersive VR learning experience
- [ ] Implement AI tutor with real-time conversation
- [ ] Community platform for language exchange
- [ ] Certification programs
- [ ] Mobile web app for better accessibility
- [ ] Integration with major educational platforms

## 👥 Team

Luminara is developed by a passionate team of language educators, AI engineers, and product designers.

---

**Made with ❤️ for language learners worldwide**

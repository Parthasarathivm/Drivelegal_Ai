# 🚗 DriveLegal AI - AI-Powered Road Safety Assistant

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.2-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Latest-blue)](https://www.postgresql.org/)

> **IIT Madras CoERS National Road Safety Hackathon 2026**

DriveLegal AI is a production-grade AI-powered web application that helps users understand Indian traffic laws, calculate fines, and receive real-time road safety guidance through an intelligent chatbot and voice assistant.

## 🌟 Features

### 🔐 Authentication & Security
- Email/Password Authentication
- Google OAuth Integration
- OTP-based Login
- JWT Token-based Sessions
- Role-Based Access Control (User/Admin)
- Password Reset & Recovery
- SQL Injection Protection
- XSS & CSRF Protection
- Rate Limiting
- Audit Logging

### 🤖 AI-Powered Features
- **Intelligent Chatbot**: Natural language processing for traffic law queries
- **Voice Assistant**: Speech-to-text and text-to-speech capabilities
- **Semantic Search**: RAG (Retrieval-Augmented Generation) pipeline
- **Multi-turn Conversations**: Context-aware responses
- **Multi-language Support**: English, Hindi, Tamil, Malayalam, Telugu

### 📍 Location-Based Services
- Auto-detect GPS location
- State/District/City detection
- Location-specific traffic rules
- Geo-based fine calculations

### 📊 Traffic Law Information
- Comprehensive Indian traffic rules database
- Section-wise law explanations
- State-specific regulations
- Vehicle type categorization
- Violation categories:
  - Helmet Rules
  - Seatbelt Requirements
  - Speed Limits
  - Driving License
  - Vehicle Insurance
  - Pollution Certificate
  - Drunk Driving
  - Mobile Phone Usage
  - Emergency Vehicle Rules

### 💰 Fine Calculator
- Interactive fine calculation tool
- State-based fine variations
- Vehicle type selection
- First vs. Repeat offense differentiation
- License suspension information
- Court requirement details
- Imprisonment information

### 👤 User Dashboard
- Profile Management
- Location Settings
- Search History
- Bookmarked Laws
- Notification Center
- Theme Customization
- Language Preferences

### 🎨 Premium Themes (7 Themes)
1. **Cyber Road Neon** - Futuristic neon aesthetics
2. **Road Safety Orange** - Bold traffic safety inspired
3. **Government Blue** - Professional official look
4. **AI Purple Glass** - Glassmorphic purple design
5. **Eco Green** - Environmental consciousness
6. **Midnight Dark** - Deep dark with subtle accents
7. **Sunrise Gold** - Warm golden sunrise vibes

### 🌐 Multi-Language Support
- 🇬🇧 English
- 🇮🇳 हिंदी (Hindi)
- 🇮🇳 தமிழ் (Tamil)
- 🇮🇳 മലയാളം (Malayalam)
- 🇮🇳 తెలుగు (Telugu)

### 🎨 UI/UX Features
- Glassmorphism Design
- Animated Cards & Transitions
- Smooth Page Transitions
- Loading Skeletons
- Floating Action Buttons
- Hero Animations
- Micro-interactions
- Responsive Design (Mobile, Tablet, Desktop)
- Dark Mode Optimized

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS 4.1
- **UI Components**: Custom components (ShadCN-inspired)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Hooks

### Backend
- **API**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Authentication**: JWT + bcrypt
- **Validation**: Zod

### AI/ML (Planned Integration)
- **LLM**: OpenAI-compatible models
- **Vector DB**: Qdrant
- **Framework**: LangChain
- **Speech**: Web Speech API / Whisper
- **TTS**: Browser Speech Synthesis

### DevOps
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel / AWS / Google Cloud
- **Monitoring**: Custom Analytics

## 📁 Project Structure

```
drivelegal-ai/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/route.ts
│   │   │   │   └── register/route.ts
│   │   │   ├── chat/route.ts
│   │   │   ├── user/
│   │   │   │   ├── update-location/route.ts
│   │   │   │   └── update-profile/route.ts
│   │   │   └── health/route.ts
│   │   ├── chatbot/page.tsx
│   │   ├── fine-calculator/page.tsx
│   │   ├── location/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── rules/page.tsx
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   └── ui/
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       └── input.tsx
│   ├── db/
│   │   ├── index.ts
│   │   └── schema.ts
│   └── lib/
│       ├── auth.ts
│       ├── themes.ts
│       ├── translations.ts
│       └── utils.ts
├── public/
├── .env
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── drizzle.config.json
├── Dockerfile
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ installed and running
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/drivelegal-ai.git
cd drivelegal-ai
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# OpenAI API Key (for AI features)
OPENAI_API_KEY=your-openai-api-key

# Qdrant Vector Database (Optional)
QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=your-qdrant-api-key

# Google Maps API (for location services)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

4. **Set up the database**

Make sure PostgreSQL is running, then push the schema:

```bash
npx drizzle-kit push
```

5. **Run the development server**

```bash
npm run dev
```

6. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Database Schema

The application uses a normalized PostgreSQL database with the following main tables:

- **users** - User accounts and profiles
- **states** - Indian states with multi-language support
- **traffic_laws** - Traffic rules and regulations
- **fines** - Fine details for violations
- **documents** - PDF documents for RAG
- **embeddings** - Vector embeddings for semantic search
- **chat_sessions** - Chat conversation sessions
- **chat_messages** - Individual chat messages
- **search_history** - User search queries
- **bookmarks** - Saved laws and rules
- **notifications** - User notifications
- **analytics** - Usage analytics
- **audit_logs** - Security audit trail
- **emergency_contacts** - Emergency contact numbers

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### User
- `POST /api/user/update-profile` - Update user profile
- `POST /api/user/update-location` - Update user location
- `GET /api/user/profile` - Get user profile

### Chat
- `POST /api/chat` - Send message to AI chatbot
- `GET /api/chat/sessions` - Get chat sessions
- `DELETE /api/chat/session/:id` - Delete chat session

### Traffic Laws
- `GET /api/laws` - Get all traffic laws
- `GET /api/laws/:id` - Get specific law
- `GET /api/laws/state/:state` - Get state-specific laws
- `POST /api/laws/search` - Search laws

### Fines
- `POST /api/fines/calculate` - Calculate fine
- `GET /api/fines/:state` - Get fines by state

### Admin
- `POST /api/admin/upload-document` - Upload PDF document
- `POST /api/admin/create-law` - Create new law
- `PUT /api/admin/update-law/:id` - Update law
- `DELETE /api/admin/delete-law/:id` - Delete law
- `GET /api/admin/analytics` - Get analytics data

## 🎨 Theme Customization

Users can choose from 7 premium themes. Each theme includes:
- Custom color palette
- Gradient combinations
- Border styles
- Background effects
- Glassmorphism effects

Themes are stored in user preferences and persist across sessions.

## 🌍 Internationalization

All static content supports 5 Indian languages:
- English
- Hindi (हिंदी)
- Tamil (தமிழ்)
- Malayalam (മലയാളം)
- Telugu (తెలుగు)

Dynamic content (traffic laws, fines) includes translations stored in the database.

## 🔒 Security Features

- JWT-based authentication with secure token storage
- Password hashing using bcrypt
- SQL injection prevention via Drizzle ORM
- XSS protection through React sanitization
- CSRF token validation
- Rate limiting on API endpoints
- Audit logging for sensitive operations
- Encrypted data transmission (HTTPS)
- Role-based access control

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktops (1440px+)

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run integration tests
npm run test:integration

# Run e2e tests
npm run test:e2e

# Check type safety
npm run typecheck

# Lint code
npm run lint
```

## 📦 Building for Production

```bash
# Create production build
npm run build

# Start production server
npm run start
```

## 🐳 Docker Deployment

```bash
# Build Docker image
docker build -t drivelegal-ai .

# Run container
docker run -p 3000:3000 --env-file .env drivelegal-ai
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### AWS / Google Cloud / Azure
1. Set up PostgreSQL database
2. Configure environment variables
3. Deploy using Docker or serverless
4. Set up CDN for static assets

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

Developed for **IIT Madras CoERS National Road Safety Hackathon 2026**

## 🙏 Acknowledgments

- Motor Vehicles Act, India
- Bureau of Indian Standards (ISI)
- Ministry of Road Transport and Highways
- State Transport Departments
- IIT Madras CoERS

## 📞 Support

For support, email support@drivelegal.ai or join our Slack channel.

## 🗺️ Roadmap

- [x] User Authentication
- [x] AI Chatbot
- [x] Voice Assistant
- [x] Fine Calculator
- [x] Multi-language Support
- [x] Theme Customization
- [ ] RAG Pipeline with Qdrant
- [ ] PDF Processing & OCR
- [ ] Admin Dashboard
- [ ] Real-time Notifications
- [ ] Mobile App (React Native)
- [ ] Offline Mode (PWA)
- [ ] Advanced Analytics
- [ ] Integration with DigiLocker
- [ ] Real-time Traffic Updates

## ⚠️ Disclaimer

This application provides general information about traffic laws in India. Always verify with official sources and local traffic authorities. The developers are not responsible for any legal consequences arising from the use of this application.

---

**Made with ❤️ for Road Safety in India**

🚦 Drive Safe, Drive Legal! 🛡️

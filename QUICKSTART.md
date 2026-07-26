# ⚡ Quick Start Guide - DriveLegal AI

Get DriveLegal AI up and running in 5 minutes!

## 🚀 Option 1: Quick Local Setup (Development)

### Prerequisites
- Node.js 18+ installed
- PostgreSQL 14+ running locally

### Steps

1. **Clone & Install**
```bash
git clone https://github.com/yourusername/drivelegal-ai.git
cd drivelegal-ai
npm install
```

2. **Set Environment Variables**
```bash
cp .env.example .env
# Edit .env and update DATABASE_URL
```

3. **Setup Database**
```bash
# Create database
createdb app_db

# Push schema
npx drizzle-kit push
```

4. **Run Development Server**
```bash
npm run dev
```

5. **Open Browser**
```
http://localhost:3000
```

Done! 🎉

---

## 🐳 Option 2: Docker Setup (Production-like)

### Prerequisites
- Docker installed
- Docker Compose installed

### Steps

1. **Clone Repository**
```bash
git clone https://github.com/yourusername/drivelegal-ai.git
cd drivelegal-ai
```

2. **Create .env File**
```bash
cp .env.example .env
# No need to edit for Docker setup
```

3. **Build & Run**
```bash
docker-compose up -d
```

4. **Wait for Services**
```bash
# Check logs
docker-compose logs -f app

# Wait for "ready started server on 0.0.0.0:3000"
```

5. **Open Browser**
```
http://localhost:3000
```

Done! 🎉

---

## 🌐 Option 3: Deploy to Vercel (Production)

### Prerequisites
- GitHub account
- Vercel account

### Steps

1. **Push to GitHub**
```bash
git clone https://github.com/yourusername/drivelegal-ai.git
cd drivelegal-ai
git remote set-url origin https://github.com/YOUR-USERNAME/drivelegal-ai.git
git push -u origin main
```

2. **Import to Vercel**
- Go to [vercel.com/new](https://vercel.com/new)
- Select your repository
- Click "Deploy"

3. **Add Environment Variables**

In Vercel Dashboard → Settings → Environment Variables, add:
```
DATABASE_URL=your-postgres-url
JWT_SECRET=your-secret-key
```

4. **Redeploy**
- Trigger a redeploy after adding env vars

5. **Visit Your Site**
```
https://your-app.vercel.app
```

Done! 🎉

---

## 📝 First Time Usage

### Create an Account

1. **Go to the homepage**
2. **Click "Sign Up"**
3. **Fill in details:**
   - Name
   - Email
   - Phone (optional)
   - Password
4. **Click "Create Account"**

### Or Login with Google

1. **Click "Login with Google"**
2. **Select your Google account**
3. **Authorize access**
4. **Redirected to app**

### Set Your Location

1. **After login, you'll see location page**
2. **Click "Detect My Location"** (Allow browser permission)
3. **Or enter manually:**
   - State
   - District
   - City
4. **Click "Continue"**

### Explore Features

1. **View Traffic Rules**
   - See state-specific rules
   - Browse by category
   - Bookmark important laws

2. **Try Fine Calculator**
   - Select state
   - Choose vehicle type
   - Pick violation
   - Get instant fine amount

3. **Chat with AI Assistant**
   - Click floating chat button
   - Ask questions like:
     - "What are helmet rules?"
     - "How much fine for drunk driving?"
     - "Tell me about speed limits"

4. **Use Voice Assistant**
   - Click microphone icon
   - Speak your question
   - Get spoken response

5. **Customize Your Experience**
   - Go to Profile
   - Choose language
   - Select theme
   - Update details

---

## 🎨 Trying Different Themes

1. Go to **Profile**
2. Scroll to **Theme Selection**
3. Click on any theme card
4. See instant preview
5. Click **Save** to apply

**Available Themes:**
- Cyber Road Neon (default)
- Road Safety Orange
- Government Blue
- AI Purple Glass
- Eco Green
- Midnight Dark
- Sunrise Gold

---

## 🌐 Changing Language

1. Go to **Profile**
2. Find **Language Preference**
3. Click on language card:
   - 🇬🇧 English
   - 🇮🇳 हिंदी (Hindi)
   - 🇮🇳 தமிழ் (Tamil)
   - 🇮🇳 മലയാളം (Malayalam)
   - 🇮🇳 తెలుగు (Telugu)
4. Click **Save**
5. UI updates instantly

---

## 💡 Sample Queries for AI Chatbot

### Traffic Rules
```
"What are the helmet rules in Tamil Nadu?"
"Tell me about seatbelt requirements"
"What is the speed limit on highways?"
"Do I need a pollution certificate?"
```

### Fines & Penalties
```
"How much fine for drunk driving?"
"What is the penalty for not wearing helmet?"
"Fine for mobile phone usage while driving"
"Consequences of driving without license"
```

### General Questions
```
"What documents do I need to carry while driving?"
"How to get a driving license?"
"What is the minimum age for driving?"
"How to renew vehicle insurance?"
```

### Emergency
```
"What is the emergency number for ambulance?"
"Traffic police helpline number"
"What to do after an accident?"
"How to give way to ambulance?"
```

---

## 🔧 Troubleshooting

### Port 3000 Already in Use
```bash
# Find process
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### Database Connection Error
```bash
# Check if PostgreSQL is running
sudo service postgresql status

# Start PostgreSQL
sudo service postgresql start

# Test connection
psql -U postgres -h localhost
```

### Build Errors
```bash
# Clear cache
rm -rf .next
rm -rf node_modules
npm install
npm run build
```

### Docker Issues
```bash
# Stop all containers
docker-compose down

# Remove volumes
docker-compose down -v

# Rebuild
docker-compose up --build -d
```

---

## 📚 Learning Resources

### Documentation
- [README.md](README.md) - Overview
- [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) - Detailed guide
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment instructions
- [SUBMISSION_SUMMARY.md](SUBMISSION_SUMMARY.md) - Hackathon summary

### Video Tutorials
- App Overview (2 min)
- Feature Walkthrough (5 min)
- Technical Architecture (3 min)

### API Documentation
- Coming soon at `/api/docs`

---

## 🆘 Getting Help

### Support Channels
- 📧 Email: support@drivelegal.ai
- 💬 GitHub Issues: [Report a bug](https://github.com/yourusername/drivelegal-ai/issues)
- 📚 Documentation: This folder

### Common Questions

**Q: Can I use this offline?**
A: Currently, internet connection required. Offline mode planned for future.

**Q: How accurate is the fine information?**
A: Based on latest Motor Vehicles Act. Always verify with local authorities.

**Q: Can I contribute?**
A: Yes! See CONTRIBUTING.md for guidelines.

**Q: Is my data secure?**
A: Yes! We use industry-standard encryption and security practices.

**Q: What browsers are supported?**
A: Chrome, Firefox, Safari, Edge (latest versions)

---

## 🎯 Next Steps

### For Users
1. ✅ Create account
2. ✅ Set location
3. ✅ Explore traffic rules
4. ✅ Try fine calculator
5. ✅ Chat with AI
6. ✅ Customize theme
7. ✅ Share with friends

### For Developers
1. ✅ Clone repository
2. ✅ Setup development environment
3. ✅ Read documentation
4. ✅ Make changes
5. ✅ Test locally
6. ✅ Submit pull request

### For Organizations
1. ✅ Contact us for demo
2. ✅ Discuss integration
3. ✅ Review pricing
4. ✅ Deploy for your team

---

## 🚀 Quick Commands Reference

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm start           # Start production server

# Database
npx drizzle-kit push        # Push schema
npx drizzle-kit generate    # Generate migrations
npx drizzle-kit migrate     # Run migrations

# Docker
docker-compose up -d              # Start services
docker-compose down               # Stop services
docker-compose logs -f app        # View logs
docker-compose restart app        # Restart app

# Testing
npm run test         # Run tests
npm run lint         # Lint code
npm run typecheck    # Type checking

# Deployment
vercel               # Deploy to Vercel
git push origin main # Deploy (if auto-deploy enabled)
```

---

## 📊 Default Credentials

### Admin Account (Seed Data)
```
Email: admin@drivelegal.ai
Password: admin123
```

### Test User
```
Email: test@drivelegal.ai
Password: test123
```

> ⚠️ Change these in production!

---

## ✅ Checklist

### Initial Setup
- [ ] Clone repository
- [ ] Install dependencies
- [ ] Configure environment variables
- [ ] Setup database
- [ ] Run development server
- [ ] Access in browser

### Configuration
- [ ] Update DATABASE_URL
- [ ] Generate JWT_SECRET
- [ ] Add API keys (optional)
- [ ] Configure domain (production)
- [ ] Setup SSL certificate (production)

### Testing
- [ ] Create test account
- [ ] Test all features
- [ ] Try on mobile
- [ ] Test different themes
- [ ] Test different languages

---

## 🎉 You're Ready!

Congratulations! You now have DriveLegal AI up and running.

Start exploring, ask the AI assistant questions, and help make Indian roads safer! 🚗🛡️

---

**Need Help?** Contact support@drivelegal.ai

**Found a Bug?** Open an issue on GitHub

**Love the App?** Give us a star ⭐ on GitHub!

---

*Drive Safe, Drive Legal!* 🚦

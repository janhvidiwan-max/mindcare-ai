# MindCare AI

![MindCare AI](https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80)

> An AI-Powered Mental Wellness Platform designed for scale, security, and beautiful user experiences.

MindCare AI is a complete, production-ready SaaS application that competes with industry leaders like Calm and Headspace. It offers mood tracking, AI journaling, real-time chatbot companionship, habit building, and a professional therapist booking directory.

## 🌟 Key Features
- **AI Companion Chat**: 24/7 empathetic chatbot powered by a FastAPI Python microservice.
- **AI Journal Insights**: Sentiment and emotional pattern analysis on private user journals.
- **Wellness Tracking**: Beautiful Recharts dashboards for logging daily Mood, Stress, Sleep, and Habits.
- **Therapist Directory**: Browse and book licensed professionals.
- **Anonymous Community**: A safe space to share mental health journeys.
- **Secure Architecture**: JWT-based authentication, password hashing, and separated Monorepo structure.

## 🏗️ Architecture Stack
MindCare AI utilizes a highly scalable **Monorepo** design:

1. **Frontend (`/frontend`)**: Next.js 14 App Router, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion, Recharts.
2. **Backend API (`/backend`)**: Node.js, Express.js, TypeScript, Prisma ORM, Mongoose ODM.
3. **AI Service (`/ai-service`)**: Python, FastAPI, Uvicorn, Pydantic.
4. **Infrastructure**: Docker Compose, PostgreSQL (Relational Data), MongoDB (Unstructured Documents), Redis (Caching).

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- Docker & Docker Compose

### 1. Start Infrastructure
Boot up the required databases (Postgres, Mongo, Redis).
```bash
docker-compose up -d
```

### 2. Run the Backend Node API
Setup Prisma and run the server.
```bash
cd backend
npm install
copy .env.example .env
npx prisma db push
npm run dev
```
*API runs on `http://localhost:5000`*

### 3. Run the AI Microservice
Setup the Python environment and run FastAPI.
```bash
cd ai-service
python -m venv venv
# Windows
.\venv\Scripts\activate
# Mac/Linux
# source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
*AI Service runs on `http://localhost:8000`*

### 4. Run the Web Application
Start the Next.js frontend.
```bash
cd frontend
npm install
npm run dev
```
*App runs on `http://localhost:3000`*

## 📚 Documentation
- [API Documentation](./API_DOCS.md)
- [Deployment Guide](./DEPLOYMENT_GUIDE.md)
- [Testing Guide](./TESTING_GUIDE.md)

## 🤝 Contributing
Please read through the architecture guides before submitting Pull Requests. MindCare AI adheres strictly to ESLint configurations and Prettier formatting.

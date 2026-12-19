# 🎙️ Intervue — AI Interview Preparation & Career Workspace

![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat&logo=mongodb)
![Express](https://img.shields.io/badge/Express.js-Backend-000000?style=flat&logo=express)
![React](https://img.shields.io/badge/React.js-Frontend-61DAFB?style=flat&logo=react)
![Node](https://img.shields.io/badge/Node.js-Runtime-339933?style=flat&logo=node.js)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=flat&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-Styling-06B6D4?style=flat&logo=tailwindcss)
![Redux](https://img.shields.io/badge/Redux-Toolkit-764ABC?style=flat&logo=redux)
![Redis](https://img.shields.io/badge/Redis-Sessions%20%26%20Cache-DC382D?style=flat&logo=redis)
![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?style=flat&logo=firebase)
![LangChain](https://img.shields.io/badge/LangChain-LLM%20Framework-1C3C3C?style=flat)
![LangGraph](https://img.shields.io/badge/LangGraph-AI%20Workflows-1C3C3C?style=flat)
![Groq](https://img.shields.io/badge/Groq-LLM%20Inference-F55036?style=flat)
![Web Speech API](https://img.shields.io/badge/Web%20Speech%20API-Voice%20Interview-4285F4?style=flat&logo=googlechrome&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-Payments-02042B?style=flat&logo=razorpay)

> A full-stack AI workspace for interview preparation and career growth — featuring voice-driven technical and HR mock interviews, answer feedback, resume scoring, and personalized roadmaps. Built with the **MERN Stack**, **LangChain/LangGraph**, and a **microservice architecture**.

🐙 **GitHub:** [DishaDewangan/Intervue](https://github.com/DishaDewangan/Intervue)

**Keywords:** `voicedriveninterview`, voice-driven interview, AI interview practice, speech recognition, text-to-speech, technical interview, HR interview, answer feedback, resume scoring, career roadmap

---

## 📌 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Project Pipeline](#project-pipeline)
- [AI Workflows](#ai-workflows)
- [Authentication](#authentication)
- [Redis](#redis)
- [Docker](#docker)
- [Frontend Routes](#frontend-routes)
- [API Endpoints](#api-endpoints)
- [Setup & Installation](#setup--installation)
- [Development Checks](#development-checks)
- [Key Implementations](#key-implementations)

---

## 📖 Overview

**Intervue** is an interview preparation and career workspace built with React, Node.js, Express, and MongoDB. It combines resume creation and scoring, voice-driven technical and HR interview practice, answer feedback, interview reports, and personalized roadmaps in one place.

The React frontend talks to an Express **API gateway**, which routes requests to backend services for authentication, resumes, interviews, roadmaps, and billing. **LangChain and LangGraph** power the AI workflows, **Groq** provides LLM inference, **Redis** supports sessions and caching, and **Razorpay** handles payments.

---

## ✨ Features

### 🎤 Interview Practice
- AI-generated technical and HR interview questions
- Question-by-question interview sessions with saved answers
- 🗣️ Voice-driven interview mode with browser speech recognition and spoken interviewer prompts
- Per-answer feedback and improvement suggestions
- Completed reports with scores, strengths, and improvement areas
- Interview history with completed and in-progress sessions

### 📄 Resume Tools
- Resume builder
- PDF resume upload
- AI-powered resume scoring

### 🧭 Career Roadmaps
- Personalized learning roadmaps
- Related learning resources fetched via the YouTube Data API

### 📈 Dashboard & Billing
- Dashboard statistics and performance charts
- Interview credits with Razorpay order creation and payment verification

### 🔐 Authentication & Security
- Firebase Google sign-in
- Firebase ID token verified by the auth service using Firebase Admin
- Seven-day Redis-backed sessions
- Session ID sent in an HTTP-only cookie
- Gateway middleware protects authenticated routes

### 🎨 UI / UX
- Tailwind CSS styling
- Persistent light and dark themes
- Charts with Recharts and an in-app Monaco Editor

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 (Vite), Redux Toolkit, React Router, Tailwind CSS, Axios, Recharts, Monaco Editor, Firebase Authentication |
| **Voice** | Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`, `SpeechSynthesisUtterance`) |
| **Backend** | Node.js, Express, Mongoose, ioredis, REST API gateway + independent services |
| **Database** | MongoDB |
| **Cache / Sessions** | Redis |
| **AI** | LangChain, LangGraph, Groq via `ChatGroq` (default model `openai/gpt-oss-20b`) |
| **Integrations** | YouTube Data API (roadmap resources), Razorpay (payments) |
| **Local Infra** | Docker Compose (Redis only) |

---

## 🏗️ Architecture

The frontend sends API requests through the gateway. The gateway checks the session cookie for protected requests and routes them to the appropriate service. Services use MongoDB for persistent data and Redis for sessions and selected cached responses.

```
Browser (React)
      │
      ▼
 API Gateway
      ├── Auth Service ───── Firebase Admin, MongoDB, Redis
      ├── Resume Service ─── MongoDB, Groq
      ├── Interview Service ─ MongoDB, Redis, LangGraph, Groq
      ├── Roadmap Service ── MongoDB, Redis, LangGraph, Groq, YouTube API
      └── Billing Service ── MongoDB, Razorpay

Redis is shared by backend services for sessions and short-lived cached data.
```

---

## 📂 Project Structure

```
Intervue/
│
├── backend/
│   ├── docker-compose.yml       # Local Redis container
│   ├── gateway/                 # API gateway
│   ├── services/
│   │   ├── auth/                # Firebase auth, user sessions, credits
│   │   ├── billing/             # Razorpay order and payment verification
│   │   ├── interview/           # Interview sessions, feedback, reports
│   │   ├── resume/              # Resume upload, generation, and scoring
│   │   └── roadmap/             # Roadmap generation and resources
│   └── shared/redis/            # Shared Redis client
│
└── frontend/
    ├── src/
    │   ├── apis/                # Browser API clients
    │   ├── components/          # Shared and feature UI
    │   ├── pages/               # Application pages
    │   ├── theme/               # Persistent theme settings
    │   └── App.jsx              # Routes and authentication gates
    └── README.md
```

---

## 🔄 Project Pipeline

```
User visits Intervue
       ↓
Google sign-in (Firebase) → ID token verified by Auth Service
       ↓
Redis session created (7 days) → HTTP-only cookie
       ↓
API Gateway validates the session on every protected request
       ↓
     ┌──────────────────────────────────────────────┐
     │ Interview     │ Resume        │ Roadmap       │
     │ Practice      │ Builder/Score │ Generator     │
     └──────────────────────────────────────────────┘
       ↓
MongoDB (persistent data) + Redis (sessions & cache)
       ↓
Dashboard stats, reports, and history in the React UI
```

---

## 🤖 AI Workflows

| Agent | Description |
|-------|-------------|
| 📄 **Resume Agent** | Helps create and improve resumes; supports resume upload and scoring |
| 🎙️ **Interview Agent** | Generates technical or HR interview questions and manages practice sessions |
| 💬 **Feedback Agent** | Evaluates submitted answers and produces scores, feedback, and improvement suggestions |
| 🧭 **Roadmap Agent** | Creates a personalized learning roadmap and provides related resources |

### 🗣️ Voice-driven interview

The voice-driven interview is implemented in the browser with the Web Speech API: `SpeechRecognition` / `webkitSpeechRecognition` converts microphone speech to text, while `SpeechSynthesisUtterance` speaks generated questions and pauses microphone recognition while the interviewer is speaking.

### 🧠 LLM provider

AI text generation is implemented through Groq's LangChain integration (`ChatGroq`). The project does not use OpenRouter or make direct OpenAI API calls. The `openai/gpt-oss-20b` value is the default Groq model identifier configured in the backend; it does not mean that OpenRouter or the OpenAI API is being used.

### Interview workflow (LangGraph)

The interview service uses LangGraph for question generation, answer feedback, and the final summary:

```
Start interview
      ↓
Generate questions ──► Save interview session
                             ↓
                     Submit an answer
                             ↓
                      Generate feedback
                       ┌─────┴─────┐
                 More questions   Final answer
                       │             ↓
                       └─ Continue   Build final report
```

---

## 🔐 Authentication

Intervue uses Firebase Authentication for Google sign-in. The auth service verifies Firebase ID tokens with Firebase Admin, creates or finds the user in MongoDB, and stores the session in Redis for seven days. The session ID is sent in an HTTP-only cookie, which the API gateway checks on protected routes.

- Google sign-in through Firebase in the frontend
- Firebase ID-token verification by the auth service
- User lookup or creation in MongoDB
- Seven-day Redis-backed session creation and logout
- Gateway middleware for protected API requests

---

## ⚡ Redis

Redis is used for temporary and cached data, including:

- User sessions used by the gateway and auth service
- Cached interview, resume, and roadmap responses
- Session and data-cache invalidation when user data changes

---

## 🐳 Docker

The included Docker Compose configuration starts **Redis only**; the application services are run with their npm scripts during local development.

From the repository's `backend` directory:

```bash
docker compose up -d redis
```

Redis uses port `6379` by default.

---

## 🌐 Frontend Routes

| Route | Page |
|-------|------|
| `/` and `/home` | Landing page and agent entry points |
| `/dashboard` | Interview statistics and performance overview |
| `/interview` | Configure a new practice interview |
| `/interview/:id` | Active interview |
| `/interview/:id/report` | Completed report with questions, answers, and feedback |
| `/interview-history` | Past interview sessions |
| `/resume` | Resume builder |
| `/scorer` | Resume scorer |
| `/roadmap` | Career roadmap builder |
| `/billing` | Interview-credit billing |

> Workspace routes require an authenticated user.

---

## 🔌 API Endpoints

Browser requests go through the gateway at `VITE_BACKEND_URL`.

| Prefix | Purpose |
|--------|---------|
| `/api/auth` | Login, logout, and interview-credit operations |
| `/api/me` | Retrieve the current authenticated user |
| `/api/resume` | Upload and retrieve resumes |
| `/api/interview` | Start sessions, submit answers, list interviews, retrieve reports |
| `/api/roadmap` | Generate and retrieve roadmaps |
| `/api/billing` | Create and verify Razorpay payments |

---

## ⚙️ Setup & Installation

**Prerequisites:** Node.js 20.19+ or 22.12+, npm, Docker Desktop (or a separate Redis instance), MongoDB, Firebase project credentials, Groq API key, Razorpay keys, YouTube Data API key.

**1. Clone the repository**
```bash
git clone https://github.com/DishaDewangan/Intervue.git
cd Intervue
```

**2. Configure environment variables**

> ⚠️ Use your own credentials and never commit secrets or service-account files.

Frontend — `frontend/.env`:
```env
VITE_BACKEND_URL=http://localhost:6000
VITE_FIREBASE_APIKEY=your-firebase-web-api-key
VITE_RAZORPAY_KEY_ID=your-razorpay-key-id
```

Gateway — `backend/gateway/.env`:
```env
PORT=6000
FRONTEND_URL=http://localhost:5173
AUTH_SERVICE_URL=http://localhost:6001
RESUME_SERVICE_URL=http://localhost:6002
INTERVIEW_SERVICE_URL=http://localhost:6003
ROADMAP_SERVICE_URL=http://localhost:6004
BILLING_SERVICE_URL=http://localhost:6005
```

Each backend service needs its own `.env` with `PORT` and `MONGODB_URL` (`MONGODB_DNS_SERVERS` is optional), plus:

| Service | Additional variables | Port |
|---------|----------------------|-----:|
| Auth | `REDIS_URL` | 6001 |
| Resume | `REDIS_URL`, `GROQ_API_KEY`, optional `GROQ_MODEL` | 6002 |
| Interview | `REDIS_URL`, `GROQ_API_KEY`, optional `GROQ_MODEL` | 6003 |
| Roadmap | `REDIS_URL`, `GROQ_API_KEY`, `YOUTUBE_API_KEY`, optional `GROQ_MODEL` | 6004 |
| Billing | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | 6005 |

`GROQ_MODEL` defaults to `openai/gpt-oss-20b`. A local Redis URL is commonly `redis://localhost:6379`. The auth service loads Firebase Admin credentials from `backend/services/auth/serviceAccountKey.json`, and the Firebase project identifiers are set in `frontend/src/utils/firebase.js`.

**3. Install backend dependencies and start Redis**
```bash
cd backend
npm install
docker compose up -d redis
```

**4. Start the gateway and each service** (separate terminals)
```bash
cd backend/services/auth    # repeat for gateway, resume, interview, roadmap, billing
npm install
npm run dev
```

| Component | Directory | Port |
|-----------|-----------|-----:|
| API Gateway | `backend/gateway` | 6000 |
| Authentication | `backend/services/auth` | 6001 |
| Resume | `backend/services/resume` | 6002 |
| Interview | `backend/services/interview` | 6003 |
| Roadmap | `backend/services/roadmap` | 6004 |
| Billing | `backend/services/billing` | 6005 |

> Backend packages also provide `npm start` for running without the dev watcher.

**5. Start the frontend**
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

---

## 🧪 Development Checks

From `frontend/`:
```bash
npm run lint
npm run build
```
> A backend automated test suite is not currently configured.

---

## ✅ Key Implementations

| Feature | Status |
|---------|--------|
| Firebase Google sign-in + Redis sessions | ✅ |
| API gateway with session checks | ✅ |
| Microservice backend (auth, resume, interview, roadmap, billing) | ✅ |
| Technical & HR AI interview sessions | ✅ |
| Voice-driven interviews (Web Speech API) | ✅ |
| Answer feedback & final reports | ✅ |
| Interview history | ✅ |
| Resume builder, PDF upload & scoring | ✅ |
| Personalized AI roadmaps + YouTube resources | ✅ |
| LangChain / LangGraph workflows with Groq | ✅ |
| Razorpay interview-credit payments | ✅ |
| Redis caching & invalidation | ✅ |
| Dashboard charts | ✅ |
| Persistent light/dark themes | ✅ |

---

## 👩‍💻 Author

**Disha Dewangan**
[![GitHub](https://img.shields.io/badge/GitHub-DishaDewangan-black?style=flat&logo=github)](https://github.com/DishaDewangan)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Disha%20Dewangan-blue?style=flat&logo=linkedin)](https://www.linkedin.com/in/disha-dewangan-9a0071291/)
[![LeetCode](https://img.shields.io/badge/LeetCode-DishaDewangan-orange?style=flat&logo=leetcode)](https://leetcode.com/DishaDewangan/)

---

If this project helped you, consider giving it a ⭐!

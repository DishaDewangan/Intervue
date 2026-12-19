# Intervue 🚀

### AI Interview Preparation & Career Workspace

Intervue is a full-stack AI workspace for interview preparation and career growth. Built with **React, Node.js, Express, and MongoDB**, it brings together resume creation and scoring, technical and HR interview practice, answer feedback, interview reports, and personalized roadmaps.

The application uses a React frontend, an Express API gateway, and backend services for authentication, resumes, interviews, roadmaps, and billing. **LangChain and LangGraph** power AI workflows, **Redis** supports sessions and caching, and **Razorpay** handles payments.

---

## ✨ Features

* 🤖 **AI-powered technical and HR interview practice**
* 🎤 **Question-by-question interview sessions and answer feedback**
* 📊 **Scores, strengths, improvement areas, and completed reports**
* 🕘 **Interview history with completed and in-progress sessions**
* 📄 **Resume builder, PDF upload, and resume scoring**
* 🧭 **Personalized career roadmaps and learning resources**
* 🔐 **Firebase Google sign-in with Redis-backed sessions**
* 💳 **Interview credits and Razorpay payments**
* 📈 **Dashboard statistics and performance charts**
* 🌓 **Persistent light and dark themes**

---

## 🏗️ Architecture

The frontend sends API requests through the gateway. The gateway checks the session cookie for protected requests and routes them to the appropriate service. Services use MongoDB for persistent application data and Redis for sessions and selected cached responses.

```text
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

## 🤖 AI Workflows

Intervue provides focused AI workflows through its workspace agents:

| Agent | Description |
|---|---|
| 📄 **Resume Agent** | Helps create and improve resumes; supports resume upload and scoring |
| 🎙️ **Interview Agent** | Generates technical or HR interview questions and manages practice sessions |
| 💬 **Feedback Agent** | Evaluates submitted answers and produces scores, feedback, and improvement suggestions |
| 🧭 **Roadmap Agent** | Creates a personalized learning roadmap and provides related resources |

### Interview workflow

The interview service uses LangGraph for question generation, answer feedback, and the final summary:

```text
Start interview
      │
      ▼
Generate questions ──► Save interview session
                             │
                             ▼
                     Submit an answer
                             │
                             ▼
                      Generate feedback
                       ┌─────┴─────┐
                       │           │
                 More questions   Final answer
                       │           │
                       └── Continue│
                                   ▼
                         Build final report
```

---

## 🛠️ Tech Stack

### Frontend

* React 19 with Vite
* React Router and Redux Toolkit
* Tailwind CSS
* Axios
* Recharts and Monaco Editor
* Firebase Authentication

### Backend

* Node.js and Express
* REST API gateway and independent backend services
* MongoDB with Mongoose
* Redis with ioredis

### AI & Integrations

* LangChain and Groq
* LangGraph for interview and roadmap workflows
* YouTube Data API for roadmap resources
* Razorpay for payments

---

## 📁 Project Structure

```text
Intervue/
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
└── frontend/
    ├── src/
    │   ├── apis/                # Browser API clients
    │   ├── components/          # Shared and feature UI
    │   ├── pages/               # Application pages
    │   ├── theme/               # Persistent theme settings
    │   └── App.jsx               # Routes and authentication gates
    └── README.md                # This guide
```

---

## 🔐 Authentication

Intervue uses Firebase Authentication for Google sign-in. The auth service verifies Firebase ID tokens with Firebase Admin, creates or finds the user in MongoDB, and stores the session in Redis for seven days. The session ID is sent in an HTTP-only cookie, which the API gateway checks on protected routes.

The flow includes:

* Google sign-in through Firebase in the frontend
* Firebase ID-token verification by the auth service
* User lookup or creation in MongoDB
* Seven-day Redis-backed session creation and logout
* Gateway middleware for protected API requests

---

## ⚡ Redis

Redis is used for temporary and cached data, including:

* User sessions used by the gateway and auth service
* Cached interview, resume, and roadmap responses
* Session and data-cache invalidation when user data changes

---

## 🐳 Docker

The included Docker Compose configuration starts **Redis only**; the application services are run with their npm scripts during local development.

From the repository's `backend` directory:

```powershell
docker compose up -d redis
```

Redis uses port `6379` by default.

---

## 🚀 Getting Started

### Prerequisites

* Node.js compatible with Vite 8 (Node.js 20.19+ or 22.12+)
* npm
* Docker Desktop with Docker Compose, or a separately running Redis instance
* MongoDB
* Firebase project credentials
* Groq API key
* Razorpay keys for payment features
* YouTube Data API key for roadmap resources

### 1. Configure environment variables

Set values in the `.env` file for each package. Use your own credentials and do not commit secrets.

**Frontend** — `frontend/.env`:

```dotenv
VITE_BACKEND_URL=http://localhost:6000
VITE_FIREBASE_APIKEY=your-firebase-web-api-key
VITE_RAZORPAY_KEY_ID=your-razorpay-key-id
```

The Firebase project identifiers are also configured in `frontend/src/utils/firebase.js`; update that configuration when using a different Firebase project.

**Gateway** — `backend/gateway/.env`:

```dotenv
PORT=6000
FRONTEND_URL=http://localhost:5173
AUTH_SERVICE_URL=http://localhost:6001
RESUME_SERVICE_URL=http://localhost:6002
INTERVIEW_SERVICE_URL=http://localhost:6003
ROADMAP_SERVICE_URL=http://localhost:6004
BILLING_SERVICE_URL=http://localhost:6005
```

**Backend services** — create one `.env` in each service directory. All services use `PORT` and `MONGODB_URL`. `MONGODB_DNS_SERVERS` is optional.

| Service | Additional environment variables | Default port |
|---|---|---:|
| Auth | `REDIS_URL` | 6001 |
| Resume | `REDIS_URL`, `GROQ_API_KEY`, optional `GROQ_MODEL` | 6002 |
| Interview | `REDIS_URL`, `GROQ_API_KEY`, optional `GROQ_MODEL` | 6003 |
| Roadmap | `REDIS_URL`, `GROQ_API_KEY`, `YOUTUBE_API_KEY`, optional `GROQ_MODEL` | 6004 |
| Billing | `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | 6005 |

`GROQ_MODEL` defaults to `openai/gpt-oss-20b`. A local Redis URL is commonly `redis://localhost:6379`.

The auth service loads Firebase Admin credentials from `backend/services/auth/serviceAccountKey.json`. Use your own service-account file and keep it private; never publish it or commit it to source control.

### 2. Install backend dependencies and start Redis

From the repository root:

```powershell
cd backend
npm install
docker compose up -d redis
```

### 3. Start backend services

Run the gateway and each service in separate terminals. Install dependencies once in each package directory. For example:

```powershell
cd backend\services\auth
npm install
npm run dev
```

Repeat for these service directories:

| Component | Directory | Default port |
|---|---|---:|
| API Gateway | `backend\gateway` | 6000 |
| Authentication | `backend\services\auth` | 6001 |
| Resume | `backend\services\resume` | 6002 |
| Interview | `backend\services\interview` | 6003 |
| Roadmap | `backend\services\roadmap` | 6004 |
| Billing | `backend\services\billing` | 6005 |

Backend packages provide `npm start` for running without the development watcher.

### 4. Start the frontend

In another terminal from the repository root:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Configure `VITE_BACKEND_URL` to point to the gateway.

---

## 🌐 Main Routes

| Route | Page |
|---|---|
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

Workspace routes require an authenticated user.

---

## 🔌 API Overview

Browser requests go through the gateway at `VITE_BACKEND_URL`.

| Endpoint prefix | Purpose |
|---|---|
| `/api/auth` | Login, logout, and interview-credit operations |
| `/api/resume` | Upload and retrieve resumes |
| `/api/interview` | Start sessions, submit answers, list interviews, and retrieve reports |
| `/api/roadmap` | Generate and retrieve roadmaps |
| `/api/billing` | Create and verify Razorpay payments |
| `/api/me` | Retrieve the current authenticated user |

---

## 🧪 Development Checks

From `frontend/`:

```powershell
npm run lint
npm run build
```

The backend services have development and start scripts; a backend automated test suite is not currently configured.

---

## 🎯 Project Highlights

| Area | Implementation |
|---|---|
| Architecture | API gateway and focused backend services |
| Interview practice | Technical and HR sessions with saved answers |
| AI orchestration | LangChain and LangGraph workflows |
| Application data | MongoDB with Mongoose |
| Sessions and caching | Redis |
| Authentication | Firebase Google sign-in and gateway session checks |
| Resume tools | Resume creation, PDF upload, and scoring |
| Career growth | AI roadmaps and YouTube learning resources |
| Payments | Razorpay order creation and verification |
| User experience | Interview history and persistent light/dark themes |

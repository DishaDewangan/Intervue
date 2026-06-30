# 🤖 Intervue — AI-Powered Interview Agent

![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat&logo=mongodb)
![Express](https://img.shields.io/badge/Express.js-Backend-000000?style=flat&logo=express)
![React](https://img.shields.io/badge/React.js-Frontend-61DAFB?style=flat&logo=react)
![Node](https://img.shields.io/badge/Node.js-Runtime-339933?style=flat&logo=node.js)
![Redux](https://img.shields.io/badge/Redux-Toolkit-764ABC?style=flat&logo=redux)
![Firebase](https://img.shields.io/badge/Firebase-Google%20Auth-FFCA28?style=flat&logo=firebase)
![Razorpay](https://img.shields.io/badge/Razorpay-Payments-02042B?style=flat&logo=razorpay)
![Motion](https://img.shields.io/badge/Motion-Animations-0055FF?style=flat&logo=framer)
![Render](https://img.shields.io/badge/Deployed-Render-46E3B7?style=flat&logo=render)

> An AI Interview Agent that analyzes your resume, generates personalized interview questions, conducts Technical & HR rounds with voice or text interaction, and delivers AI-scored feedback — built with the **MERN Stack**.
>
> Note: the app is branded **"InterviewIQ.AI"** throughout the UI (navbar, page title, footer, checkout). "Intervue" is the repository name.

---

## 📌 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Project Pipeline](#project-pipeline)
- [API Endpoints](#api-endpoints)
- [Setup & Installation](#setup--installation)
- [Deployment](#deployment)
- [Key Implementations](#key-implementations)
- [Known Limitations / Not Yet Implemented](#known-limitations--not-yet-implemented)

---

## 📖 Overview

**Intervue** is an AI Interview Agent built with the MERN stack. Users can optionally upload a resume (PDF), which the AI parses to extract role, experience, skills, and projects. Based on the selected role, experience, and interview mode (Technical or HR), the AI generates 5 interview questions with escalating difficulty. Candidates answer by voice (via the Web Speech API) or by typing, each question is timed, and the AI scores every answer on confidence, communication, and correctness. A credit-based system gates interview creation, with additional credits purchasable through Razorpay.

---

## ✨ Features

### 👤 For Users
- Optionally upload a resume in **PDF format** for AI analysis (role, experience, skills, and projects are auto-extracted and pre-filled)
- Select **role & experience level** so the AI adjusts question difficulty accordingly
- Receive **5 AI-generated interview questions** with escalating difficulty (easy → easy → medium → medium → hard) and per-question time limits
- Practice **Technical or HR interview rounds**
- Answer via **voice (speech-to-text) or typed text**
- **Timer-based simulation** per question (auto-submits as "not evaluated" if time runs out)
- Get **AI feedback after every answer**, plus a downloadable PDF report at the end of the session
- View complete **interview history** and a per-session **analytics dashboard** with a score-by-question performance chart
- Track current **credit balance** directly from the navbar
- Purchase **credits via Razorpay** to keep taking interviews

### 🤖 AI Capabilities
- **Resume parsing** (pdfjs-dist text extraction) + structured analysis via the **OpenRouter API** (`openai/gpt-4o-mini`)
- **Context-aware question generation** based on resume content, selected role, experience, and mode
- **AI Answer Evaluation** — each answer is scored 0–10 on confidence, communication, and correctness, based on the transcribed/typed text, with short natural-language feedback
- Supports a guided multi-step interview flow (Setup → Interview → Report)

### 🎙️ Interview Modes
- **HR Interview Mode** — behavioral and communication-based questions
- **Technical Mode** — role-specific technical questions
- **Smart Voice Interview** — the AI speaks each question aloud (Web Speech Synthesis) and the candidate can respond by voice (live transcription) or by typing, with a visible countdown timer per question

> Resume content, when provided, is folded into whichever mode (HR/Technical) you pick — it is not a separate selectable third mode.

### 📊 Reports & Analytics
- **Downloadable PDF Report** (generated client-side) showing final score, the three skill scores, AI advice, and a per-question table
- **History dashboard** listing past sessions with role, experience, mode, score, and status
- **Per-session analytics page** with a score-by-question area chart and per-question feedback breakdown

### 💳 Credit-Based System
- New users start with **100 free credits**
- Live credit balance displayed in the navbar at all times
- Generating a new interview (5 questions) costs **50 credits**, with a minimum balance check before generation
- Additional credits purchasable via **Razorpay** (Starter Pack: ₹100 → 150 credits, Pro Pack: ₹500 → 650 credits)

### 🔐 Authentication & Security
- One-click **Firebase Google Authentication** (client-side popup sign-in; the resulting name/email is sent to the backend to create or fetch the user)
- **JWT-based middleware** (`isAuth`) protecting interview, user, and payment routes, with the token stored in an HTTP cookie
- Razorpay payments are verified server-side via HMAC-SHA256 signature check before credits are added

### 🎨 UI / UX
- Smooth animations with the **Motion** library (the modern package for what was Framer Motion)
- Clean, responsive design with **Tailwind CSS**
- Multi-step interview flow (Setup → Voice Interview → Report) with intuitive UX
- Live interview status panel showing current question count, total questions, and a countdown timer

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React.js (Vite), Redux Toolkit, React Router, Tailwind CSS, Motion, Axios, Recharts, react-circular-progressbar |
| **Backend** | Node.js, Express.js, Mongoose, JWT, Multer |
| **Database** | MongoDB |
| **Auth** | Firebase (Google OAuth, client-side only) |
| **AI** | OpenRouter API — `openai/gpt-4o-mini` (resume parsing, question generation, answer scoring) |
| **Voice** | Browser Web Speech API — `SpeechSynthesis` for AI questions/feedback, `webkitSpeechRecognition` for transcribing spoken answers (Chromium-based browsers only) |
| **Reports** | Client-side PDF generation with `jsPDF` + `jspdf-autotable` (no backend PDF endpoint) |
| **Payments** | Razorpay (order creation + signature-verified credit purchase) |
| **Deployment** | Render |

---

## 📂 Project Structure

```
Intervue/
│
├── server/
│   ├── controllers/       # auth, user, interview, payment route logic
│   ├── middlewares/       # isAuth (JWT guard), multer (resume upload)
│   ├── models/            # Mongoose schemas: User, Interview, Payment
│   ├── routes/            # auth, user, interview, payment route definitions
│   ├── config/            # connectDb.js (MongoDB), token.js (JWT signing)
│   ├── services/          # openRouter.service.js (AI calls), razorpay.service.js
│   └── index.js           # Server entry point
│
├── client/
│   ├── src/
│   │   ├── components/    # Navbar, Footer, AuthModel, Step1SetUp, Step2Interview, Step3Report, Timer
│   │   ├── redux/         # store.js + a single userSlice (holds user + credits)
│   │   ├── pages/         # Home, Auth, InterviewPage, InterviewHistory, InterviewReport, Pricing
│   │   ├── utils/         # firebase.js (client Firebase config)
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## 🔄 Project Pipeline

```
User visits Intervue (InterviewIQ.AI)
       ↓
Firebase Google Sign-In (popup) → backend issues JWT cookie
       ↓
Credit Check — balance shown in navbar, 50 credits required per interview
       ↓
┌────────────────────────────────────────────────────────┐
│  Step 1: Setup                                          │
│  Select Role & Experience → (Optional) Upload Resume     │
│  → AI Extracts Role/Experience/Skills/Projects            │
│                ↓                                         │
│  Step 2: Interview (HR or Technical)                      │
│  AI Generates 5 Questions (easy→hard) → Voice or Text     │
│  → Per-Question Timer → AI Scores Each Answer              │
│                ↓                                         │
│  Step 3: Report                                          │
│  Aggregated Score + Skill Breakdown + Downloadable PDF     │
│  → Saved to History & Analytics                          │
└────────────────────────────────────────────────────────┘
       ↓
Redux holds the logged-in user (incl. credits) across pages
       ↓
MongoDB ← REST API → React UI
       ↓
OpenRouter (AI) + Razorpay (Credits) + Firebase (Auth)
```

---

## 🔌 API Endpoints

All routes are mounted without an `/api/v1` prefix.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/google` | — | Create/fetch user from Firebase name+email, issues JWT cookie |
| GET | `/api/auth/logout` | — | Clear the auth cookie |
| GET | `/api/user/current-user` | JWT | Get current authenticated user (includes credit balance) |
| POST | `/api/interview/resume` | JWT | Upload resume (PDF, multipart `resume` field) & get AI analysis |
| POST | `/api/interview/generate-questions` | JWT | Create a new interview session and generate 5 questions (costs 50 credits) |
| POST | `/api/interview/submit-answer` | JWT | Submit an answer for a question index & get AI score/feedback |
| POST | `/api/interview/finish` | JWT | Finalize the interview and compute aggregate scores |
| GET | `/api/interview/get-interview` | JWT | Get the current user's interview history |
| GET | `/api/interview/report/:id` | JWT | Get a single interview's detailed report |
| POST | `/api/payment/order` | JWT | Create a Razorpay order for a credit pack |
| POST | `/api/payment/verify` | JWT | Verify Razorpay signature and add credits |

> 11 REST API endpoints total across Auth, User, Interview, and Payment routes. There is no separate "download report as PDF" or "get credits" endpoint — the PDF is built client-side, and credit balance comes back as part of `current-user`.

---

## ⚙️ Setup & Installation

**1. Clone the repository**
```bash
git clone https://github.com/DishaDewangan/Intervue.git
cd Intervue
```

**2. Backend Setup**
```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory (variable names must match exactly — these are what the code actually reads):
```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OPENROUTER_API_KEY=your_openrouter_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```
> Firebase credentials are **not** needed on the backend — Google sign-in is handled entirely client-side, and the backend just receives the resulting name/email.

Start the backend:
```bash
npm run dev
```

**3. Frontend Setup**
```bash
cd client
npm install
```

Create a `.env` file in the `client/` directory:
```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```
> Only these two variables are read via `import.meta.env`. The backend URL (`http://localhost:8000`) and the rest of the Firebase config (authDomain, projectId, storageBucket, messagingSenderId, appId) are currently hardcoded in `client/src/App.jsx` and `client/src/utils/firebase.js` — update those files directly if you need to point at a different backend or Firebase project.

Start the frontend:
```bash
npm run dev
```

---

## 🚀 Deployment

To deploy your own instance on **Render**:
1. Create a [Render](https://render.com) account
2. Connect your GitHub repository
3. Deploy `server/` and `client/` as separate services, configuring the environment variables listed above on each
4. Update the hardcoded `ServerUrl` in `client/src/App.jsx` to point to your live backend URL before building the frontend

---

## ✅ Key Implementations

| Feature | Status |
|---------|--------|
| Firebase Google Authentication (client-side) | ✅ |
| JWT cookie + middleware-protected routes | ✅ |
| Resume upload via Multer (PDF, optional) | ✅ |
| AI resume parsing (OpenRouter) | ✅ |
| Role & experience-based question difficulty | ✅ |
| AI interview question generation (5 fixed questions/session) | ✅ |
| Smart voice interview (Web Speech Synthesis + Recognition) | ✅ |
| Timer-based interview simulation | ✅ |
| AI answer scoring (confidence/communication/correctness from text) | ✅ |
| Downloadable PDF report (client-side, jsPDF) | ✅ |
| Interview history & per-session analytics chart | ✅ |
| Multi-step interview flow | ✅ |
| Credit-based access system with live balance | ✅ |
| Razorpay payment integration with signature verification | ✅ |
| Redux state management (single user slice) | ✅ |
| Motion-based animations | ✅ |
| JWT-protected routes | ✅ |
| Responsive design | ✅ |

---

## 👩‍💻 Author

**Disha Dewangan**
[![GitHub](https://img.shields.io/badge/GitHub-DishaDewangan-black?style=flat&logo=github)](https://github.com/DishaDewangan)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Disha%20Dewangan-blue?style=flat&logo=linkedin)](https://www.linkedin.com/in/disha-dewangan-9a0071291/)
[![LeetCode](https://img.shields.io/badge/LeetCode-DishaDewangan-orange?style=flat&logo=leetcode)](https://leetcode.com/DishaDewangan/)

---

If this project helped you, consider giving it a ⭐!

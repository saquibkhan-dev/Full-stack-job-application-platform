# CareerLift — AI-Powered Job Application Platform

CareerLift is a full-stack job application management platform that helps users optimize resumes using AI, match jobs, apply, and track application progress with analytics.

This project is designed as a realistic ATS (Application Tracking System) simulation, focusing on clean architecture, secure APIs, and interview-grade features.

---

## 🚀 Features

### 🔐 Authentication
- User signup & login
- JWT-based authentication
- Protected routes and user-specific data

### 📄 Resume Management
- Upload resume (PDF)
- Backend PDF parsing
- Resume editing
- AI-based resume optimization
- Download optimized resume as PDF

### 🤖 AI Capabilities
- Resume optimization using LLM
- Job matching based on resume content
- Match score with job description display

### 🧑‍💼 Job Applications
- Apply to matched jobs
- Application history
- Status tracking:
  - Applied
  - Interview
  - Offer
  - Rejected
- Follow-up reminder dates

### 📊 Dashboard Analytics
- Total applications
- Interview & offer conversion rates
- Recent application activity
- Backend-computed insights

### 🎨 UI / UX
- Clean Blue + White SaaS theme
- Tailwind CSS v4
- Responsive layout
- Interview-friendly design

---

## 🛠 Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS v4
- Wouter (routing)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Multer (file uploads)
- pdf-parse
- pdfkit (PDF generation)

### AI
- OpenAI API (resume optimization & job matching)

---

## 📂 Project Structure

```
careerLift/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── main.tsx
│   └── index.html
│
├── server/
│   ├── applications/
│   ├── auth/
│   ├── resume/
│   ├── ai/
│   ├── db/
│   ├── index.js
│   ├── .env
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## ⚙️ Environment Setup

### 1️⃣ Clone Repository

```
git clone <your-repo-url>
cd careerLift
```

---

### 2️⃣ Backend Setup

```
cd server
npm install
```

Create a `.env` file in `server/` using `.env.example`:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key
```

Run backend:

```
npm run dev
```

---

### 3️⃣ Frontend Setup

```
cd client
npm install
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

Backend runs on:
```
http://localhost:5000
```

---

## 🔒 Security Practices

- `.env` files are never committed
- `.env.example` provided for configuration
- JWT used for all protected APIs
- User data isolated per account

---

## 🧠 What This Project Is (and Is Not)

### ✅ This Project IS:
- A realistic job application tracking system
- An AI-assisted career tool
- A strong portfolio project
- Suitable for fresher / junior interviews

### ❌ This Project Is NOT:
- A real LinkedIn / Naukri / Indeed apply bot
- A third-party ATS integration
- A scraper or automation tool

Real job portals do not expose public apply APIs.  
This project simulates the application workflow realistically.

---

## 🗣 Interview Explanation (Short)

“I built a full-stack job application platform where users upload resumes, get AI-optimized suggestions, match with jobs, apply, and track applications with analytics and follow-ups.”

---

## 📌 Future Enhancements
- Charts & visual analytics
- Calendar view for follow-ups
- Admin / recruiter panel
- Email apply simulation
- Production deployment

---

## 👤 Author

Saquib Khan  
Full-Stack Developer  

---

## ⭐ Final Note

This project focuses on clean architecture, honest feature claims, and interview-ready implementation.

Not just CRUD — a real product simulation.

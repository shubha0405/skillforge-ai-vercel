# SkillForge AI 🚀

### AI-Powered Student Networking & Career Development Platform

🌐 **Live Demo:** https://skillforge-ai-vercel-x7tc.vercel.app

# SkillForge_AI

A MERN career-networking platform starter for students, recruiters, working professionals, mentors and industry experts.

## Included in this starter
- React + Vite frontend
- Express + Node.js backend
- MongoDB with Mongoose
- JWT registration/login and role-based profiles
- User discovery and connection requests
- One-to-one chat with Socket.IO
- Socket.IO signaling events for WebRTC calls
- Jobs and internships API starter
- AI career-assistant API integration point (Gemini)

## Requirements
- Node.js 20+
- MongoDB Community Server or MongoDB Atlas
- Git (optional)
- A Gemini API key (optional; only needed for AI assistant)

## 1. Configure the backend
Open a terminal in `server`:

```bash
npm install
```

Copy `.env.example` to `.env` and set your MongoDB URI, JWT secret, and (optionally) Gemini API key.

Start the backend:

```bash
npm run dev
```

Backend runs at http://localhost:5000

## 2. Configure the frontend
Open another terminal in `client`:

```bash
npm install
```

Copy `.env.example` to `.env`.

Start React:

```bash
npm run dev
```

Open the Vite URL shown in your terminal (normally http://localhost:5173).

## Packages used

### Backend
express, mongoose, dotenv, cors, bcryptjs, jsonwebtoken, socket.io, multer, @google/generative-ai, nodemon

Install manually:
```bash
cd server
npm install express mongoose dotenv cors bcryptjs jsonwebtoken socket.io multer @google/generative-ai
npm install -D nodemon
```

### Frontend
react, react-dom, react-router-dom, axios, socket.io-client, lucide-react

Install manually:
```bash
cd client
npm install react react-dom react-router-dom axios socket.io-client lucide-react
npm install -D vite @vitejs/plugin-react
```

## Important setup notes
- Create a MongoDB database named `skillforge_ai` (Mongoose creates collections automatically).
- Never expose `JWT_SECRET` or `GEMINI_API_KEY` in the frontend.
- For local testing, use two different browser profiles/accounts to test messaging.
- Socket.IO call events in this starter provide signaling. A production WebRTC calling experience also needs browser media permissions, peer-connection handling, TURN/STUN configuration, and HTTPS.
- File upload is a starter endpoint. Add file-type validation, size limits, malware scanning and private cloud storage before production.
- Add rate limiting, email verification, password reset, input validation, moderation and reporting before public deployment.


# SkillForge AI 🚀
### AI-Powered Student Networking, Career Development & Placement Platform

SkillForge AI is a full-stack web application designed to help students connect, collaborate, develop technical skills and prepare for their careers. It combines student networking, job opportunities, messaging and an AI-powered career assistant into one platform.

The platform aims to create a collaborative environment where students can build their professional profiles, connect with peers, explore career opportunities and receive personalized AI-based career guidance.

---

## ✨ Key Features

### 1. Student Authentication
- User registration and login.
- Secure authentication using JWT.
- Protected routes for authenticated users.
- Personalized user accounts.

### 2. Dashboard
- Centralized student dashboard.
- Quick access to platform features.
- Career and networking overview.

### 3. Student Networking
- Connect with other students.
- Discover and interact with peers.
- Build a professional student community.

### 4. Messaging System
- Student-to-student communication.
- Chat conversations.
- Support for message attachments.
- Read-status tracking.

### 5. Job Opportunities
- Explore career and placement opportunities.
- Access job-related information.
- Support students in their placement journey.

### 6. Student Profile
- Personalized profile management.
- Showcase academic and professional information.
- Present skills and career interests.

### 7. AI Career Assistant
An AI-powered career mentor integrated using Google's Gemini API.

It helps students with:
- Java and Data Structures & Algorithms.
- SQL and technical interview preparation.
- Resume improvement.
- Placement preparation.
- Career planning.
- Technical learning guidance.

---

## 🛠️ Technology Stack

SkillForge AI follows the MERN stack architecture, with additional AI integration.

| Technology | Purpose |
|---|---|
| MongoDB | NoSQL database |
| Express.js | Backend web framework |
| React.js | Frontend user interface |
| Node.js | Backend JavaScript runtime |
| Vite | Frontend development and build tool |
| Axios | API communication |
| JWT | Authentication |
| Gemini API | AI career assistance |

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- REST APIs

### Artificial Intelligence
- Google Gemini API
- AI-powered career guidance
- Natural-language question answering

---

## 🏗️ Project Architecture

```text
             SKILLFORGE AI
                   |
       +-----------+-----------+
       |                       |
   FRONTEND                 BACKEND
   React + Vite             Node.js
       |                    Express.js
       |                       |
       |                  REST APIs
       |                       |
       +----------+------------+
                  |
              MongoDB
                  |
          Persistent Storage

           AI Integration
                  |
             Gemini API
                  |
         AI Career Assistant
```

### Application Flow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Express processes requests and applies authentication where required.
4. Mongoose communicates with MongoDB.
5. The AI Career Assistant communicates with the Gemini API.
6. The backend returns responses to the frontend.

---

## 📁 Project Structure

```text
SkillForge_AI/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Dashboard
│   │   │   ├── Network
│   │   │   ├── Messages
│   │   │   ├── Jobs
│   │   │   ├── Profile
│   │   │   └── AICareerAssistant
│   │   ├── App.jsx
│   │   └── api.js
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js
- npm
- MongoDB or MongoDB Atlas account
- Git
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/shubha0405/SkillForge-AI.git

cd SkillForge-AI
```

### 2. Setup the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Use your actual environment variable names if they differ from these examples.

Start the backend using the development script configured in `server/package.json`:

```bash
npm run dev
```

### 3. Setup the Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your terminal.

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used for JWT authentication |
| GEMINI_API_KEY | Google Gemini API key |
| VITE_API_URL | Backend API base URL for frontend |

**Security:** Never upload real API keys, database credentials or JWT secrets to GitHub. Keep them in environment files excluded by `.gitignore`.

---

## 🌐 Deployment

The application can be deployed using:

| Component | Suggested Platform |
|---|---|
| React frontend | Vercel |
| Express backend | Render |
| Database | MongoDB Atlas |
| AI integration | Google Gemini API |

The frontend and backend require appropriate production environment variables and CORS configuration.

---

## 🎯 Project Objectives

- Build a centralized platform for student networking.
- Improve access to placement preparation resources.
- Make AI-powered career guidance accessible.
- Encourage technical collaboration among students.
- Help students prepare for internships and job opportunities.

---

## 🔮 Future Enhancements

- Real-time messaging using Socket.IO.
- AI-based resume analysis.
- Personalized job recommendations.
- Skill assessment and progress tracking.
- Interview simulation and feedback.
- Learning roadmaps based on individual skill gaps.
- Notifications for networking and job activities.

---

## 👩‍💻 Project Information

**Project Name:** SkillForge AI  
**Category:** Full-Stack Web Development / Artificial Intelligence  
**Architecture:** MERN Stack  
**Frontend:** React.js + Vite  
**Backend:** Node.js + Express.js  
**Database:** MongoDB  
**AI Integration:** Google Gemini API

**GitHub Repository:**  
https://github.com/shubha0405/SkillForge-AI

---

## 📄 License

This project is developed for educational and professional development purposes. Add a license file if you intend to distribute or reuse the project under a specific open-source license.

---

**SkillForge AI — Connect. Learn. Build. Grow.**
## 📸 Application Screenshots

### Dashboard
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/0afa461e-98ec-40e1-8b26-697355f5c053" />


### Authentication
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/fe255159-9791-4656-adf8-443da1c364e5" />
<img width="1920" height="1020" alt="Screenshot 2026-12-17 163442" src="https://github.com/user-attachments/assets/86dc694e-3c79-4597-97ac-41a376d466de" />


### Student Networking
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/4ff0c909-ead5-4d7c-bb59-158bc423ddf6" />


### Messaging
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/0964cd60-0192-4270-9024-06cd64d14119" />


### Job Opportunities
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/db8bda57-66a8-45b9-87f3-ee39c1a7246e" />


### AI Career Assistant
<img width="1920" height="1020" alt="Screenshot 2026-12-17 153440" src="https://github.com/user-attachments/assets/eb580b42-68ae-4625-bc33-0e71543b40b7" />




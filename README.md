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

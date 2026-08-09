# Plagiarism Checker

🔗 **Live Demo : https://plagiarismanalyser.netlify.app/

A full-stack plagiarism detection app built with the MERN stack.

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (student / admin roles)
- **File parsing:** pdf-parse (.pdf), mammoth (.docx), plain text (.txt)
- **Similarity:** TF-IDF + cosine similarity (overall score) + n-gram shingling (phrase-level matches)

## Folder Structure

```
plagiarism-checker/
├── client/              # React frontend (deployed on Netlify)
│   ├── public/
│   │   └── _redirects   # SPA routing fallback for Netlify
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── index.css
├── server/               # Express API (deploy separately - see below)
│   ├── config/           # DB connection
│   ├── models/           # Mongoose schemas: User, Document, Submission
│   ├── routes/           # API route definitions
│   ├── controllers/      # Route logic
│   ├── middleware/       # JWT auth, role checks, file upload (multer)
│   ├── utils/            # File parsing + similarity algorithms
│   └── server.js         # Entry point
└── netlify.toml          # Netlify build config
```

## Getting Started (Local Development)

### Backend

```bash
cd server
npm install
cp .env.example .env   # fill in your MongoDB URI and JWT secret
npm run dev
```

Server runs on `http://localhost:5000` by default.

### Frontend

```bash
cd client
npm install
cp .env.example .env   # set VITE_API_URL if backend isn't on localhost:5000
npm run dev
```

Frontend runs on `http://localhost:5173` by default.

## Deployment

### Frontend → Netlify

This repo includes a `netlify.toml` that builds from the `client/` folder automatically.

1. Connect this repo to Netlify (or drag-and-drop deploy)
2. Netlify auto-detects the build settings from `netlify.toml`:
   - Base directory: `client`
   - Build command: `npm install && npm run build`
   - Publish directory: `client/dist`
3. Add an environment variable in Netlify: `VITE_API_URL` → your deployed backend URL

### Backend → Render / Railway / Fly.io

Netlify only hosts static frontends, so the Express + MongoDB backend needs a separate host:

1. Deploy the `server/` folder to a Node-friendly host (Render, Railway, Fly.io, etc.)
2. Set the required environment variables there (see `server/.env.example`):
   - `MONGO_URI`
   - `JWT_SECRET`
   - `PORT`
   - `CLIENT_URL` (your Netlify site URL, for CORS)
3. Once live, copy that backend URL into Netlify's `VITE_API_URL` env variable

## License

See [LICENSE](./LICENSE).

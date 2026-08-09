Plagiarism Checker
Full-stack plagiarism detection app.

Frontend: React + Vite + Tailwind CSS
Backend: Node.js + Express
Database: MongoDB (Mongoose)
Auth: JWT (student / admin roles)
File parsing: pdf-parse (.pdf), mammoth (.docx), plain text (.txt)
Similarity: TF-IDF + cosine similarity (overall score) + n-gram shingling (phrase-level matches)
Folder Structure
plagiarism-checker/
├── server/          # Express API
│   ├── config/       # DB connection
│   ├── models/       # Mongoose schemas: User, Document, Submission
│   ├── routes/        # API route definitions
│   ├── controllers/   # Route logic
│   ├── middleware/    # JWT auth, role checks, file upload (multer)
│   ├── utils/         # File parsing + similarity algorithms
│   └── server.js      # Entry point
└── client/          # React app
    └── src/
        ├── pages/       # Login, Signup, Submit, Results, History, Admin
        ├── components/  # Reusable UI pieces
        ├── context/     # Auth context (JWT storage)
        └── api/         # Axios instance + API calls
UI preview
preview/veritype-preview.html is a standalone, click-through mockup of the finished app (mock data, no backend needed). Open it directly in a browser to see the intended look and flow — login, submit, results with highlighted matches, history, and admin panel.

ER Diagram (data model)
User (1) ───< uploads >─── (N) Document      [corpus checked against]
User (1) ───< makes  >─── (N) Submission     [plagiarism check history]
Submission (1) ───< contains >─── (N) Match  [embedded array: sourceDoc, sentence, similarity]
role on User is "student" or "admin". Admin can view all submissions; students see only their own.
By default, every submitted text is ALSO saved as a Document after being checked, so the corpus grows over time (realistic plagiarism-checker behavior). This is configurable — see server/controllers/checkController.js once we build it.
Build Progress
 Step 1: Project structure
 Step 2: MongoDB schemas
 Step 3: Auth system
 Step 4: File upload + parsing
 Step 5: TF-IDF + cosine similarity
 Step 6: /check-plagiarism API route
 Step 7: N-gram shingle phrase matching
 Step 8: React frontend pages
 Step 9: Connect frontend to backend
 Step 10 (stretch): Web search API integration
 Step 11 (stretch): Download report as PDF
Setup (once all steps are done)
# server
cd server
npm install
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm run dev

# client (in a new terminal)
cd client
npm install
npm run dev

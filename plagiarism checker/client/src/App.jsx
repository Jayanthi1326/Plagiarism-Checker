import { useEffect, useState } from "react";

// This is a temporary placeholder App.
// Real routing (Login, Signup, Submit, Results, History, Admin pages)
// gets built in Step 8. For now this just proves the frontend can
// talk to the backend health check route.
function App() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
    fetch(`${apiUrl}/api/health`)
      .then((res) => res.json())
      .then((data) => setStatus(data.message))
      .catch(() => setStatus("Could not reach backend (start the server first)"));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white shadow-md rounded-xl p-8 text-center">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Plagiarism Checker
        </h1>
        <p className="text-slate-500">Backend status: {status}</p>
      </div>
    </div>
  );
}

export default App;

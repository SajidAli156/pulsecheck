
import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [message, setMessage] = useState("Connecting to backend...");

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get("/health");
        setMessage(response.data.message);
      } catch (error) {
        setMessage("Unable to connect to backend");
        console.error(error);
      }
    };

    checkBackend();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-400">
          PulseCheck
        </h1>

        <p className="mt-4 text-slate-400">
          API Health Monitoring Platform
        </p>

        <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">
            Backend connection status
          </p>

          <p className="mt-2 font-medium text-emerald-400">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;

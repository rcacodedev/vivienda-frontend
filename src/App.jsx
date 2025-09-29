import { useEffect, useState } from "react";
import { apiHealth } from "./lib/api";

export default function App() {
  const [status, setStatus] = useState("checking...");
  const [err, setErr] = useState("");

  useEffect(() => {
    apiHealth().then(
      (data) => setStatus(data.status),
      (e) => setErr(e.message)
    );
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">
          Vivienda · Predicción de precios
        </h1>
        <div className="rounded-2xl shadow p-4 bg-white">
          <p className="font-medium">Backend status:</p>
          <p className="mt-1">{err ? `❌ ${err}` : `✅ ${status}`}</p>
        </div>
        <p className="mt-6 text-sm text-gray-600">
          A partir de aquí montamos navbar, auth, datasets y el módulo de
          predicción.
        </p>
      </div>
    </div>
  );
}

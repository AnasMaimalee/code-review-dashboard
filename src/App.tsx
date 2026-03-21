import { useState } from "react";

export default function App() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://localhost:8001/api/v1/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code, language }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-gray-900 dark:text-white px-4">

      {/* Header */}
      <div className="py-6 text-center border-b border-gray-200 dark:border-neutral-800">
        <h1 className="text-3xl font-bold">AI Code Reviewer 🚀</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Paste your code and get instant feedback
        </p>
      </div>

      {/* Main */}
      <div className="max-w-5xl mx-auto mt-10">

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="
              px-4 py-2 rounded-xl 
              border border-gray-300 dark:border-neutral-700
              bg-white dark:bg-neutral-900
              focus:outline-none focus:ring-2 focus:ring-emerald-500
            "
          >
            <option value="python">Python</option>
            <option value="php">PHP</option>
            <option value="cpp">C++</option>
            <option value="javascript">JavaScript</option>
          </select>

          <button
            onClick={handleAnalyze}
            className="
              px-6 py-2 rounded-xl font-medium
              bg-emerald-500 text-white
              hover:bg-emerald-600
              transition shadow-md hover:shadow-lg
            "
          >
            Analyze Code
          </button>
        </div>

        {/* Code Editor */}
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Paste your code here..."
          className="
            w-full h-64 p-4 rounded-xl
            border border-gray-300 dark:border-neutral-700
            bg-gray-50 dark:bg-neutral-900
            font-mono text-sm
            focus:outline-none focus:ring-2 focus:ring-emerald-500
          "
        />

        {/* Loader */}
        {loading && (
          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce"></span>
              <span className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce delay-150"></span>
              <span className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce delay-300"></span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              AI is reviewing your code...
            </p>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-6 p-4 rounded-xl bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800">
            <pre className="text-sm overflow-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
}
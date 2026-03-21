import { useState } from "react";
import Loader from "../ui/Loader";

export default function Review() {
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
    <section className="min-h-screen pt-32 px-4 max-w-5xl mx-auto">

      {/* Title */}
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          AI Code Review
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Paste your code and let AI analyze it instantly ⚡
        </p>
      </div>

      {/* Card */}
      <div className="bg-white dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-2xl shadow-lg p-6 space-y-5">

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4">

          {/* Dropdown */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="
              px-4 py-2 rounded-xl 
              border border-gray-300 dark:border-neutral-700
              bg-white dark:bg-neutral-900
              text-gray-800 dark:text-white
              focus:outline-none
              focus:ring-2 focus:ring-emerald-500
              transition
            "
          >
            <option value="python">Python</option>
            <option value="php">PHP</option>
            <option value="cpp">C++</option>
            <option value="javascript">JavaScript</option>
          </select>

          {/* Button */}
          <button
            onClick={handleAnalyze}
            className="
              px-6 py-2 rounded-xl font-medium
              bg-emerald-500 text-white
              hover:bg-emerald-600
              focus:ring-2 focus:ring-emerald-400
              transition-all duration-200
              shadow-md hover:shadow-lg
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
            text-gray-800 dark:text-white
            font-mono text-sm
            focus:outline-none
            focus:ring-2 focus:ring-emerald-500
            transition
            resize-none
          "
        />

        {/* Loader */}
        {loading && <Loader />}

        {/* Result */}
        {result && (
          <div className="mt-4 p-4 rounded-xl bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800">
            <pre className="text-sm overflow-auto text-gray-800 dark:text-gray-200">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
import { useState } from "react";
import Header from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

export default function App() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("https://convert-chapters-jam-ventures.trycloudflare.com/api/v1/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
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
    <div className="min-h-screen flex flex-col bg-white dark:bg-neutral-950 text-gray-900 dark:text-white">

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 pt-28 px-4">
        <div className="max-w-5xl mx-auto">

          {/* Title */}
          <div className="mb-8 text-center">
            <h2 className="text-4xl font-bold">
              AI Code Review 🚀
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Paste your code and let AI analyze it instantly ⚡
            </p>
          </div>

          {/* Card */}
          <div className="bg-white dark:bg-neutral-950 border border-gray-200 dark:border-neutral-800 rounded-2xl shadow-lg p-6 space-y-5">

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4">

              {/* Language */}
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

              {/* Button */}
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

            {/* Editor */}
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
              <div className="mt-4 p-4 rounded-xl bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800">
                <pre className="text-sm overflow-auto">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
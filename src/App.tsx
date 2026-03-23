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
      const res = await fetch("https://reliability-inputs-domestic-coordination.trycloudflare.com/api/v1/analyze", {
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
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-black text-gray-900 dark:text-white">

      <Header />

      <main className="flex-1 pt-28 px-4">
        <div className="max-w-5xl mx-auto">

          {/* Title */}
          <div className="mb-10 text-center">
            <h2 className="text-5xl font-extrabold tracking-tight">
              AI Code Review 🚀
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-3 text-lg">
              Instant feedback. Clean insights. Better code.
            </p>
          </div>

          {/* Card */}
          <div className="
            backdrop-blur-xl
            bg-white/70 dark:bg-neutral-900/70
            border border-emerald-500/60 dark:border-emerald-800/60
            rounded-2xl
            shadow-xl
            p-6
            space-y-6
            transition
            mb-10
          ">

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4">

              <div className="relative w-full md:w-56">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="
                    appearance-none w-full
                    px-4 py-2 pr-10 rounded-xl
                    border border-emerald-500/60 dark:border-emerald-700/60
                    bg-white dark:bg-neutral-900
                    text-gray-800 dark:text-white
                    font-medium
                    shadow-sm

                    focus:outline-none
                    focus:ring-2 focus:ring-emerald-500
                    focus:border-emerald-500

                    hover:border-emerald-500
                    transition-all duration-200
                    cursor-pointer
                  "
                >
                  <option value="python">🐍 Python</option>
                  <option value="php">🐘 PHP</option>
                  <option value="cpp">⚙️ C++</option>
                  <option value="javascript">🟨 JavaScript</option>
                </select>

                {/* Custom Arrow */}
                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-emerald-500">
                  ▼
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                className="
                  px-6 py-2 rounded-xl font-semibold
                  bg-emerald-500
                  text-white
                  hover:bg-emerald-600
                  hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]
                  transition-all duration-300
                  active:scale-95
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
                border border-emerald-400/50 dark:border-emerald-800/50
                bg-gray-50 dark:bg-neutral-900
                font-mono text-sm
                focus:outline-none
                focus:ring-2 focus:ring-emerald-500
                focus:shadow-[0_0_15px_rgba(16,185,129,0.4)]
                transition-all
                resize-none
              "
            />

            {/* Loader */}
            {loading && (
              <div className="mt-6 flex flex-col items-center gap-4">
                <div className="flex gap-3">
                  <span className="w-3 h-3 bg-emerald-400 rounded-full animate-bounce"></span>
                  <span className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce delay-150"></span>
                  <span className="w-3 h-3 bg-emerald-600 rounded-full animate-bounce delay-300"></span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm tracking-wide">
                  AI is deeply analyzing your code...
                </p>
              </div>
            )}

            {/* Result */}
            {result && (
              <div className="
                mt-4 p-5 rounded-xl mb-5
                bg-white/60 dark:bg-neutral-900/60
                border border-emerald-400/40 dark:border-emerald-800/40
                shadow-inner
              ">
                <h3 className="mb-3 font-semibold text-emerald-600 dark:text-emerald-400">
                  Analysis Result
                </h3>

                <pre className="text-sm overflow-auto text-gray-800 dark:text-gray-200">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            )}

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
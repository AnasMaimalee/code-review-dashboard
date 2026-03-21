import { useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-neutral-950 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <Code2 className="text-emerald-500" size={28} />
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            AI Code Reviewer
          </h1>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Analyze your code instantly
          </span>
          <ThemeToggle />
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-6 pb-4 text-gray-700 dark:text-gray-200">
          AI-powered code analysis 🚀
        </div>
      )}
    </header>
  );
}
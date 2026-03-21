export default function Loader() {
  return (
    <div className="mt-6 flex flex-col items-center justify-center gap-4">

      {/* Animated dots */}
      <div className="flex gap-2">
        <span className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce"></span>
        <span className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce delay-150"></span>
        <span className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce delay-300"></span>
      </div>

      {/* Text */}
      <p className="text-gray-600 dark:text-gray-300 text-sm">
        AI is reviewing your code...
      </p>
    </div>
  );
}
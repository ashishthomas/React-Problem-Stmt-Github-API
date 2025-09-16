import { useState } from "react";

export default function SearchBox({ onSearch }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center gap-2 mb-6">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter repo keyword..."
        className="border rounded-lg px-4 py-2 w-64"
      />
      <button
        type="submit"
        disabled={!input.trim()}
        className={`px-4 py-2 rounded-lg text-white 
          ${
            input.trim()
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
      >
        Search
      </button>
    </form>
  );
}

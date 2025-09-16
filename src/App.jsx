import { useState } from "react";
import SearchBox from "./components/SearchBox";
import RepoGrid from "./components/RepoGrid";

export default function App() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://api.github.com/search/repositories?q=${query}`
      );
      const data = await res.json();
      setRepos(data.items || []);
    } catch (error) {
      console.error("Error fetching repos:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        GitHub Repo Finder
      </h1>
      <SearchBox onSearch={handleSearch} />
      {loading ? (
        <p className="text-center mt-6">Loading...</p>
      ) : (
        <RepoGrid repos={repos} />
      )}
    </div>
  );
}

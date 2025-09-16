import { Star, GitFork } from "lucide-react";

export default function RepoCard({ repo }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col">
      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
        className="font-semibold text-lg text-blue-700 hover:underline"
      >
        {repo.full_name}
      </a>
      <p className="text-sm text-gray-600 mt-2 line-clamp-2">
        {repo.description}
      </p>
      <div className="flex gap-4 mt-4 text-gray-700">
        <span className="flex items-center gap-1">
          <Star size={16} /> {repo.stargazers_count}
        </span>
        <span className="flex items-center gap-1">
          <GitFork size={16} /> {repo.forks_count}
        </span>
      </div>
    </div>
  );
}

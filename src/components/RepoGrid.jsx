import RepoCard from "./RepoCard";

export default function RepoGrid({ repos }) {
  if (!repos.length) {
    return <p className="text-center text-gray-500">No repositories found.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </div>
  );
}

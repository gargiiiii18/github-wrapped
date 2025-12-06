import StatCard from './StatCard';

export default function TotalCommits() {
  // TODO: Replace with real data from API
  const totalCommits = 1234; // Placeholder

  return (
    <StatCard 
      size="medium" 
      title="Total Commits"
      className="rotate-[-1deg]"
    >
      <div className="flex items-baseline gap-2">
        <span className="font-hand text-6xl md:text-7xl font-bold text-black sketchy-text">
          {totalCommits.toLocaleString()}
        </span>
        <span className="font-sketch text-lg md:text-xl text-gray-700">
          commits
        </span>
      </div>
      <p className="font-sketch text-sm md:text-base text-gray-600 mt-3">
        {/* TODO: Add dynamic message based on commits */}
        You've been busy! 🚀
      </p>
    </StatCard>
  );
}


import StatCard from './StatCard';

export default function TotalCommits({totalContributions} : {totalContributions? : number}) {
  // TODO: Replace with real data from API

  return (
    <StatCard 
      size="medium" 
      title="Total Contributions"
      className="-rotate-2"
    >
      <div className="flex items-baseline gap-2">
        <span className="font-hand text-6xl md:text-7xl font-bold text-black sketchy-text">
          {totalContributions?.toLocaleString()}
        </span>
        <span className="font-sketch text-lg md:text-xl text-gray-700">
          contributions
        </span>
      </div>
      <p className="font-sketch text-sm md:text-base text-gray-600 mt-3">
        {/* TODO: Add dynamic message based on commits */}
        You've been busy! 🚀
      </p>
    </StatCard>
  );
}


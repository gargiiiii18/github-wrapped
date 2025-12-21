import StatCard from './StatCard';

export default function TotalCommits({totalContributions, forceDesktop} : {totalContributions? : number, forceDesktop?: boolean}) {
  // TODO: Replace with real data from API

  totalContributions = totalContributions ?? 0;

  return (
    <StatCard 
      size="medium" 
      title="Total Contributions"
      className="-rotate-2"
      forceDesktop={forceDesktop}
    >
      <div className="flex items-baseline gap-2">
        <span className={`font-hand text-6xl md:text-7xl font-bold text-black sketchy-text ${forceDesktop ? 'text-7xl' : ''}`}>
          {totalContributions?.toLocaleString()}
        </span>
        <span className={`font-sketch text-lg md:text-xl text-gray-700 ${forceDesktop ? 'text-xl' : ''}`}>
          contributions
        </span>
      </div>
      <p className={`font-sketch text-sm md:text-base text-gray-600 mt-3 ${forceDesktop ? 'text-base' : ''}`}>
      {(totalContributions >= 50) && "You've been busy! 🚀"}
      </p>
    </StatCard>
  );
}


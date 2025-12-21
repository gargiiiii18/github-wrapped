//NAMES AS MISC STATS BUT CONTAINS STARS EARNED INFO
import StatCard from './StatCard';

export default function TotalCommits({totalStarsEarned} : {totalStarsEarned?: number}) {
  // TODO: Replace with real data from API

  totalStarsEarned = totalStarsEarned ?? 0;

  return (
    <StatCard 
      size="medium" 
      title="Total Stars Earned"
      className="rotate-2"
    >
      <div className="flex items-baseline gap-2">
        <span className="font-hand text-center text-6xl md:text-7xl font-bold text-black sketchy-text">
          {totalStarsEarned}
        </span>
        <span className="font-sketch text-lg md:text-xl text-gray-700">
          ⭐
        </span>
      </div>
      <p className="font-sketch text-sm md:text-base text-gray-600 mt-3">
        {/* TODO: Add dynamic message based on commits */}
          {(totalStarsEarned > 0) && "You're doing good work! 💫"}
      </p>
    </StatCard>
  );
}


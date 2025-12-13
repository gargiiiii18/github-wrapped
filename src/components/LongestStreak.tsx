import StatCard from './StatCard';

export default function LongestStreak({longestStreak, startDate, endDate, mostProductiveDay} : {longestStreak?: number, startDate?: string | null, endDate?: string | null, mostProductiveDay? : string | null}) {
  // TODO: Replace with real data from API
  const streakDays = 42; // Placeholder
  const streakStart = "2024-03-15"; // Placeholder
  const streakEnd = "2024-04-26"; // Placeholder

  return (
    <StatCard 
      size="small" 
      title="Longest Streak"
      className="rotate-[1.5deg]"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline gap-2">
          <span className="font-hand text-5xl md:text-6xl font-bold text-black sketchy-text">
            {longestStreak}
          </span>
          <span className="font-sketch text-lg md:text-xl text-gray-700">
            days
          </span>
        </div>
        <div className="font-sketch text-sm md:text-base text-gray-600">
          <p>
            {/* TODO: Format dates dynamically */}
            {startDate} → {endDate}
          </p>
        </div>
        <div className="flex gap-1 mt-2">
          Most Productive Day: {mostProductiveDay} 🔥
          {/* TODO: Generate fire emojis based on streak length
          {Array.from({ length: Math.min(streakDays, 10) }).map((_, i) => (
            <span key={i} className="text-xl"></span>
          ))} */}
        </div>
      </div>
    </StatCard>
  );
}


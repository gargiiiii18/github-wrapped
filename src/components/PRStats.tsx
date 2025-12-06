import StatCard from './StatCard';

export default function PRStats() {
  // TODO: Replace with real data from API
  const stats = {
    opened: 23,
    merged: 18,
    reviewed: 45,
    comments: 156,
  }; // Placeholder

  return (
    <StatCard 
      size="small" 
      title="Pull Requests"
      className="rotate-[-1.5deg]"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="font-hand text-3xl md:text-4xl font-bold text-black sketchy-text">
            {stats.opened}
          </div>
          <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
            Opened
          </div>
        </div>
        <div className="text-center">
          <div className="font-hand text-3xl md:text-4xl font-bold text-black sketchy-text">
            {stats.merged}
          </div>
          <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
            Merged
          </div>
        </div>
        <div className="text-center">
          <div className="font-hand text-3xl md:text-4xl font-bold text-black sketchy-text">
            {stats.reviewed}
          </div>
          <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
            Reviewed
          </div>
        </div>
        <div className="text-center">
          <div className="font-hand text-3xl md:text-4xl font-bold text-black sketchy-text">
            {stats.comments}
          </div>
          <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
            Comments
          </div>
        </div>
      </div>
    </StatCard>
  );
}


import StatCard from './StatCard';

export default function MiscStats() {
  // TODO: Replace with real data from API
  const stats = [
    { label: 'Issues Created', value: 12, icon: '📝' },
    { label: 'Issues Closed', value: 28, icon: '✅' },
    { label: 'Stars Received', value: 89, icon: '⭐' },
    { label: 'Forks', value: 15, icon: '🍴' },
  ]; // Placeholder

  return (
    <StatCard 
      size="medium" 
      title="More Stats"
      className="rotate-[0.8deg]"
    >
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="text-center hand-drawn-border bg-gray-50 p-3 border-2"
          >
            <div className="text-2xl md:text-3xl mb-1">{stat.icon}</div>
            <div className="font-hand text-2xl md:text-3xl font-bold text-black sketchy-text">
              {stat.value}
            </div>
            <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </StatCard>
  );
}


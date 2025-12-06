"use client"
import StatCard from './StatCard';

export default function Languages() {
  // TODO: Replace with real data from API
  const languages = [
    { name: 'TypeScript', percentage: 45, color: '#3178c6' },
    { name: 'JavaScript', percentage: 30, color: '#f7df1e' },
    { name: 'Python', percentage: 15, color: '#3776ab' },
    { name: 'CSS', percentage: 10, color: '#1572b6' },
  ]; // Placeholder

  return (
    <StatCard 
      size="medium" 
      title="Languages"
      className="rotate-[1deg]"
    >
      <div className="space-y-4">
        {languages.map((lang, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-hand text-lg md:text-xl font-semibold text-black sketchy-text">
                {lang.name}
              </span>
              <span className="font-sketch text-sm md:text-base text-gray-700">
                {lang.percentage}%
              </span>
            </div>
            <div className="hand-drawn-border bg-gray-200 h-6 border-2 overflow-hidden">
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${lang.percentage}%`,
                  backgroundColor: lang.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </StatCard>
  );
}


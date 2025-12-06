"use client"
import StatCard from './StatCard';
import { useWrapped } from '@/app/contexts/ApiDataContext';

export default function TopRepos() {
  // TODO: Replace with real data from API
  const topRepos = [
    { name: 'awesome-project', commits: 234, stars: 45 },
    { name: 'my-app', commits: 189, stars: 32 },
    { name: 'learning-repo', commits: 156, stars: 12 },
  ]; // Placeholder

  const {wrappedData} = useWrapped();

  const top5Repos = wrappedData?.top5Repos2025;

  console.log(top5Repos);
  

  return (
    <StatCard 
      size="large" 
      title="Top Repositories"
      className="rotate-[-0.5deg]"
    >
      <div className="space-y-4">
        {top5Repos?.map((repo, index) => (
          <div 
            key={index}
            className="hand-drawn-border bg-gray-50 p-4 border-2"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-hand text-xl md:text-2xl font-semibold text-black sketchy-text">
                {repo.name}
              </h4>
              <span className="font-sketch text-sm text-gray-600">
                {/* ⭐ {repo.stars} */}
              </span>
            </div>
            <p className="font-sketch text-sm md:text-base text-gray-700">
              {repo.commits} commits
            </p>
          </div>
        ))}
        {/* TODO: Add "View All" link when data is available */}
      </div>
    </StatCard>
  );
}


"use client"
import { topRepo } from '../../types/githubRepo';
import StatCard from './StatCard';

export default function TopRepos({top5Repos, title, forceDesktop} : {top5Repos? : topRepo[], title: string, forceDesktop?: boolean}) {
  // TODO: Replace with real data from API

  return (
    <StatCard 
      size="large" 
      title={title || "Top Repositories"}
      className="rotate-[-0.5deg]"
      forceDesktop={forceDesktop}
    >
      <div className="space-y-4">
        {top5Repos?.map((repo, index) => (
          <div 
            key={index}
            className="hand-drawn-border bg-gray-50 p-4 border-2"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className={`font-hand text-xl md:text-2xl font-semibold text-black sketchy-text ${forceDesktop ? 'text-2xl' : ''}`}>
                {repo.name}
              </h4>
              <span className="font-sketch text-sm text-gray-600 whitespace-nowrap">
                ⭐ {repo.stars}
              </span>
            </div>
            <p className={`font-sketch text-sm md:text-base text-gray-700 ${forceDesktop ? 'text-base' : ''}`}>
              { repo.commits} commits
            </p>
          </div>
        ))}
        
        {/* TODO: Add "View All" link when data is available */}
      </div>
    </StatCard>
  );
}


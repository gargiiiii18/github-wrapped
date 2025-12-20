import StatCard from './StatCard';
import { apiData } from '../../types/githubRepo';

export default function PRStats({prStats, forceDesktop}: {prStats? : Partial<apiData["prData"]>, forceDesktop?: boolean}) {
  // TODO: Replace with real data from API


  return (
    <StatCard 
      size="small" 
      title="Pull Requests"
      className="rotate-[-1.5deg]"
      forceDesktop={forceDesktop}
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className={`font-hand text-3xl md:text-4xl font-bold text-black sketchy-text ${forceDesktop ? 'text-4xl' : ''}`}>
            {prStats?.prsOpened}
          </div>
          <div className={`font-sketch text-xs md:text-sm text-gray-600 mt-1 ${forceDesktop ? 'text-sm' : ''}`}>
            Opened
          </div>
        </div>
        <div className="text-center">
          <div className={`font-hand text-3xl md:text-4xl font-bold text-black sketchy-text ${forceDesktop ? 'text-4xl' : ''}`}>
            {prStats?.prsMerged}
          </div>
          <div className={`font-sketch text-xs md:text-sm text-gray-600 mt-1 ${forceDesktop ? 'text-sm' : ''}`}>
            Merged
          </div>
        </div>
        <div className="text-center">
          <div className={`font-hand text-3xl md:text-4xl font-bold text-black sketchy-text ${forceDesktop ? 'text-4xl' : ''}`}>
            {prStats?.prsReview}
          </div>
          <div className={`font-sketch text-xs md:text-sm text-gray-600 mt-1 ${forceDesktop ? 'text-sm' : ''}`}>
            Reviewed
          </div>
        </div>
        <div className="text-center">
          <div className={`font-hand text-3xl md:text-4xl font-bold text-black sketchy-text ${forceDesktop ? 'text-4xl' : ''}`}>
            {prStats?.prsReviewComments}
          </div>
          <div className={`font-sketch text-xs md:text-sm text-gray-600 mt-1 ${forceDesktop ? 'text-sm' : ''}`}>
            Comments
          </div>
        </div>
      </div>
    </StatCard>
  );
}


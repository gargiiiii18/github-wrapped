import StatCard from './StatCard';
import { apiData } from '../../types/githubRepo';

export default function PRStats({prStats}: {prStats? : Partial<apiData["prData"]>}) {
  // TODO: Replace with real data from API


  return (
    <StatCard 
      size="small" 
      title="Pull Requests"
      className="rotate-[-1.5deg]"
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className="font-hand text-3xl md:text-4xl font-bold text-black sketchy-text">
            {prStats?.prsOpened}
          </div>
          <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
            Opened
          </div>
        </div>
        <div className="text-center">
          <div className="font-hand text-3xl md:text-4xl font-bold text-black sketchy-text">
            {prStats?.prsMerged}
          </div>
          <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
            Merged
          </div>
        </div>
        <div className="text-center">
          <div className="font-hand text-3xl md:text-4xl font-bold text-black sketchy-text">
            {prStats?.prsReview}
          </div>
          <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
            Reviewed
          </div>
        </div>
        <div className="text-center">
          <div className="font-hand text-3xl md:text-4xl font-bold text-black sketchy-text">
            {prStats?.prsReviewComments}
          </div>
          <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
            Comments
          </div>
        </div>
      </div>
    </StatCard>
  );
}


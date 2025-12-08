"use client"
import TotalCommits from '@/components/TotalContributions';
import LongestStreak from '@/components/LongestStreak';
import TopRepos from '@/components/TopRepos';
import Languages from '@/components/Languages';
import PRStats from '@/components/PRStats';
import MiscStats from '@/components/MiscStats';
import TilesGraph from '@/components/TilesGraph';
import Footer from '@/components/Footer';
import ProfilePhoto from '@/components/ProfilePhoto';
import { useWrapped } from '../contexts/ApiDataContext';
import { apiData } from '../../../types/githubRepo';

export default function Wrapped() {

  const {wrappedData} = useWrapped();

  const userName = wrappedData?.userName;
  const userLogin = wrappedData?.userLogin;
  const userPfpUrl = wrappedData?.userPfpUrl;
  const totalContributions = wrappedData?.totalContributions;
  const top5Repos = wrappedData?.top5Repos2025;
  const prStats = {
    prsOpened: wrappedData?.prData.prsOpened,
    prsMerged: wrappedData?.prData.prsMerged,
    prsReview: wrappedData?.prData.prsReview,
    prsReviewComments: wrappedData?.prData.prsReviewComments
  }; 
  const totalStarsEarned = wrappedData?.totalStarsEarned;
  const langMap = wrappedData?.langMap;

  return (
    <div className="min-h-screen bg-[#fefefe] py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12 px-4">
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-4">
            <ProfilePhoto userPfpUrl={userPfpUrl}/>
            <h1 className="font-hand text-3xl sm:text-5xl md:text-7xl lg:text-7xl font-bold text-black sketchy-text">
              {userName ? userName : userLogin}'s GitHub Wrapped
            </h1>
          </div>
          <p className="font-sketch text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-700">
            {/* TODO: Add dynamic year and username */}
            Your 2025 in code ✨
          </p>
        </header>

        {/* Uneven Grid Layout - Lunchbox Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 auto-rows-max">
          {/* Row 1: Total Commits (medium, rotated) */}
          <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-start">
            <TotalCommits totalContributions={totalContributions}/>
          </div>

          {/* Row 1: Longest Streak (small, rotated) */}
          <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-end lg:justify-center">
             <MiscStats totalStarsEarned={totalStarsEarned}/>
          </div>

          {/* Row 1: PR Stats (small, rotated) */}
          <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-start lg:justify-end">
            <PRStats prStats={prStats}/>
          </div>

          {/* Row 2: Top Repos (large, spans more space) */}
          <div className="sm:col-span-2 lg:col-span-2 flex justify-center">
            <TopRepos top5Repos={top5Repos}/>
          </div>

          {/* Row 2: Languages (medium, rotated) */}
          <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-start lg:justify-center">
            <Languages langMap={langMap}/>
          </div>

          {/* Row 3: Misc Stats (medium, rotated) */}
          {/* <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-end">
            <MiscStats />
          </div> */}
        </div>

        {/* Tiles Graph - Full Width at Bottom */}
        <div className="w-full mt-8 md:mt-12">
          <TilesGraph />
        </div>

        {/* Footer */}
      <Footer/>
      </div>
    </div>
  );
}


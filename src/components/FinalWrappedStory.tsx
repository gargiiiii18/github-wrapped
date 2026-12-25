import React from 'react';
import { langStat, contributionsGraph, topRepo } from '../../types/githubRepo';
import ProfilePhoto from './ProfilePhoto';
import TotalContributions from './TotalContributions';
import PRStats from './PRStats';
import Languages from './Languages';
import TopRepos from './TopRepos';
import TilesGraph from './TilesGraph';

interface FinalWrappedProps {
  userName: string | null;
  userLogin: string;
  userPfpUrl: string;
  totalContributions: number;
  prStats: {
    prsOpened: number;
    prsMerged: number;
    prsReview: number;
    prsReviewComments: number;
  };
  langMap: langStat[];
  top5Repos: topRepo[];
  contributionsGraph: contributionsGraph;
  streakStats: {
    longestStreak: number;
    startDate: string | null;
    endDate: string | null;
    mostProductiveDay: string | null;
  };
  forceDesktop?: boolean;
}

const FinalWrappedStory: React.FC<FinalWrappedProps> = ({
  userName,
  userLogin,
  userPfpUrl,
  totalContributions,
  prStats,
  langMap,
  top5Repos,
  contributionsGraph,
  streakStats,
  forceDesktop = false
}) => {
  return (
    <div
      id="final-wrapped-story"
      className="w-full max-w-[1080px] h-auto bg-[#fbfbfb] text-black overflow-hidden relative flex justify-center items-center flex-col font-sans selection:bg-none"
    >

      {/* Content Container - Compact Padding */}
      <div className={`flex flex-col w-full p-4 md:p-8 pt-10 relative z-10 items-center ${forceDesktop ? 'p-8' : ''}`}>

        {/* 1. Header Section: Profile Photo + Name */}
        <div className={`flex flex-row items-center justify-start w-full gap-4 md:gap-6 mb-6 pl-2 md:pl-4 animate-fade-in ${forceDesktop ? 'gap-6 pl-4' : ''}`}>
          <div className={`transform-gpu scale-[1.2] md:scale-[1.4] origin-center mx-2 relative ${forceDesktop ? 'scale-[1.4]' : ''}`}>
            <ProfilePhoto userPfpUrl={userPfpUrl} dimLarge={24} dimMed={24} dimSmall={24} forceDesktop={forceDesktop} />
          </div>
          <div className={`flex flex-col justify-center ml-4 md:ml-6 ${forceDesktop ? 'ml-6' : ''}`}>
            <h1 className={`font-hand text-4xl md:text-6xl font-bold mb-1 sketchy-text leading-tight break-all relative ${forceDesktop ? 'text-6xl' : ''}`}>
              {userName || userLogin}'s GitHub Wrapped
            </h1>
            <p className={`font-sketch text-xl md:text-3xl text-gray-600 ${forceDesktop ? 'text-3xl' : ''}`}>
              @{userLogin}
            </p>
          </div>
        </div>

        {/* 2. Grid Container with Central GIF & Threads */}
        <div className="relative w-full mb-8 animate-fade-in delay-100">

          {/* Connecting Threads (SVG Layer) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ overflow: 'visible' }}>
            <g className="text-black opacity-90">
              {/* Threads: Hand-drawn organic look (Cubic Bezier, no dashes) */}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                {/* Thread to Top-Left: Gentle wave */}
                <path d="M50 50 C 38 48 32 30 20 20" stroke="currentColor" strokeWidth="0.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                {/* Thread to Top-Right: Asymmetric wave */}
                <path d="M50 50 C 62 48 68 30 80 20" stroke="currentColor" strokeWidth="0.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                {/* Thread to Bottom-Left: Swooping wave */}
                <path d="M50 50 C 38 52 32 70 20 80" stroke="currentColor" strokeWidth="0.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                {/* Thread to Bottom-Right: Relaxed wave */}
                <path d="M50 50 C 62 52 68 80 80 80" stroke="currentColor" strokeWidth="0.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              {/* Connection Dots: 20% / 80% */}
              <circle cx="20%" cy="20%" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
              <circle cx="80%" cy="20%" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
              <circle cx="20%" cy="80%" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
              <circle cx="80%" cy="80%" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
            </g>
          </svg>

          {/* Central GIF & Streak Stats */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">

            {/* ABOVE: Longest Streak */}
            <div className="absolute bottom-full mb-3 flex flex-col justify-center items-center w-64 text-center pointer-events-none left-1/2 -translate-x-1/2">
              <span className="font-sketch text-4xl font-bold text-orange-500/90 transform -rotate-2">
                {streakStats?.longestStreak || 0}
              </span>
              <span className={`font-hand text-sm md:text-base text-gray-500 transform rotate-1 ${forceDesktop ? 'text-base' : ''}`}>
                Longest Streak 🔥
              </span>
              {streakStats?.startDate && streakStats?.endDate && (
                <span className="font-hand text-xs text-gray-400 mt-1 whitespace-nowrap">
                  {streakStats.startDate} → {streakStats.endDate}
                </span>
              )}
            </div>

            <img
              src="/octocats/octocat_original.png"
              alt="Center Character"
              className={`w-20 h-20 md:w-24 md:h-24 object-contain rounded-full ${forceDesktop ? 'w-24 h-24' : ''}`}
            />

            {/* BELOW: Most Productive Day */}
            {streakStats?.mostProductiveDay && (
              <div className="absolute top-full mt-3 flex flex-col items-center w-64 text-center pointer-events-none left-1/2 -translate-x-1/2">
                <span className={`font-hand text-xs md:text-sm text-gray-400 mb-0.5 ${forceDesktop ? 'text-sm' : ''}`}>
                  Most Productive Day 💪
                </span>
                <span className={`font-sketch text-lg md:text-xl text-blue-500/90 transform -rotate-1 ${forceDesktop ? 'text-xl' : ''}`}>
                  {streakStats.mostProductiveDay}
                </span>
              </div>
            )}
          </div>

          {/* The 4 Components Grid */}
          {/* RESET gap to standard to allow transforms to do the spacing work */}
          <div className={`grid grid-cols-2 gap-4 md:gap-8 relative z-10 p-4 ${forceDesktop ? 'gap-8' : ''}`}>

            {/* Top-Left: TotalContributions */}
            {/* Transform: Scale 0.8, Translate AWAY (-x, -y) */}
            <div className={`flex justify-center items-center transform-gpu scale-[0.8] origin-center -translate-x-4 -translate-y-4 md:-translate-x-8 md:-translate-y-8 transition-transform duration-300 ${forceDesktop ? '-translate-x-8 -translate-y-8' : ''}`}>
              <div className="w-full min-h-[280px] min-w-[280px] flex items-center justify-center">
                <TotalContributions totalContributions={totalContributions} forceDesktop={forceDesktop} />
              </div>
            </div>

            {/* Top-Right: PRStats */}
            {/* Transform: Scale 0.8, Translate AWAY (+x, -y) */}
            <div className={`flex justify-center items-center transform-gpu scale-[0.8] origin-center translate-x-4 -translate-y-4 md:translate-x-8 md:-translate-y-8 transition-transform duration-300 ${forceDesktop ? 'translate-x-8 -translate-y-8' : ''}`}>
              <div className="w-full min-h-[280px] min-w-[280px] flex items-center justify-center">
                <PRStats prStats={prStats} forceDesktop={forceDesktop} />
              </div>
            </div>

            {/* Bottom-Left: Languages */}
            {/* Transform: Scale 0.8, Translate AWAY (-x, +y) */}
            <div className={`flex justify-center items-center transform-gpu scale-[0.8] origin-center -translate-x-4 translate-y-4 md:-translate-x-8 md:translate-y-8 transition-transform duration-300 ${forceDesktop ? '-translate-x-8 translate-y-8' : ''}`}>
              <div className="w-full min-h-[280px] min-w-[280px] flex items-center justify-center">
                <Languages langMap={langMap?.slice(0, 1)} title="Top Language" forceDesktop={forceDesktop} />
              </div>
            </div>

            {/* Bottom-Right: TopRepos */}
            {/* Transform: Scale 0.8, Translate AWAY (+x, +y) */}
            <div className={`flex justify-center items-center transform-gpu scale-[0.8] origin-center translate-x-4 translate-y-4 md:translate-x-8 md:translate-y-8 transition-transform duration-300 ${forceDesktop ? 'translate-x-8 translate-y-8' : ''}`}>
              <div className="w-full min-h-[280px] min-w-[280px] flex items-center justify-center">
                <TopRepos top5Repos={top5Repos?.slice(0, 1)} title="Top Repository" forceDesktop={forceDesktop} />
              </div>
            </div>


          </div>
        </div>

      </div>

      {/* 3. Graph Section: Bottom */}
      <div className="w-full pb-4 relative z-10 flex flex-col items-center justify-center overflow-visible mt-8 px-4 animate-fade-in delay-300">
        <div className="w-[180%] transform-gpu scale-[0.55] origin-top flex justify-center">
          <TilesGraph contributionsGraph={contributionsGraph} size="story" forceDesktop={forceDesktop} />
        </div>

        {/* Footer Tag */}
        <div className="text-center -mt-20 relative">
          <p className={`font-sketch text-xl md:text-2xl text-black/40 font-bold tracking-widest ${forceDesktop ? 'text-2xl' : ''}`}>
            #GitHubWrapped{new Date().getFullYear()}
          </p>
          <svg className="absolute top-full left-1/2 -translate-x-1/2 w-32 h-2 text-black/20" viewBox="0 0 100 10" preserveAspectRatio="none">
            <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default FinalWrappedStory;

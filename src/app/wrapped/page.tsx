import TotalCommits from '@/components/TotalCommits';
import LongestStreak from '@/components/LongestStreak';
import TopRepos from '@/components/TopRepos';
import Languages from '@/components/Languages';
import PRStats from '@/components/PRStats';
import MiscStats from '@/components/MiscStats';
import TilesGraph from '@/components/TilesGraph';

export default function Wrapped() {
  return (
    <div className="min-h-screen bg-[#fefefe] py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12 px-4">
          <h1 className="font-hand text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-black sketchy-text mb-4">
            GitHub Wrapped
          </h1>
          <p className="font-sketch text-base sm:text-lg md:text-xl text-gray-700">
            {/* TODO: Add dynamic year and username */}
            Your 2025 in code ✨
          </p>
        </header>

        {/* Uneven Grid Layout - Lunchbox Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 auto-rows-max">
          {/* Row 1: Total Commits (medium, rotated) */}
          <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-start">
            <TotalCommits />
          </div>

          {/* Row 1: Longest Streak (small, rotated) */}
          <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-end lg:justify-center">
            <LongestStreak />
          </div>

          {/* Row 1: PR Stats (small, rotated) */}
          <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-start lg:justify-end">
            <PRStats />
          </div>

          {/* Row 2: Top Repos (large, spans more space) */}
          <div className="sm:col-span-2 lg:col-span-2 flex justify-center">
            <TopRepos />
          </div>

          {/* Row 2: Languages (medium, rotated) */}
          <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-start lg:justify-center">
            <Languages />
          </div>

          {/* Row 3: Misc Stats (medium, rotated) */}
          <div className="sm:col-span-1 lg:col-span-1 flex justify-center sm:justify-end">
            <MiscStats />
          </div>
        </div>

        {/* Tiles Graph - Full Width at Bottom */}
        <div className="w-full mt-8 md:mt-12">
          <TilesGraph />
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 md:mt-16 mb-8">
          <p className="font-sketch text-sm md:text-base text-gray-500">
            {/* TODO: Add share button and other actions */}
            Made with ❤️ and lots of commits
          </p>
        </footer>
      </div>
    </div>
  );
}


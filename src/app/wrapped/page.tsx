"use client"

export const dynamic = 'force-dynamic';

import TotalCommits from '@/components/TotalContributions';
import TopRepos from '@/components/TopRepos';
import Languages from '@/components/Languages';
import PRStats from '@/components/PRStats';
import MiscStats from '@/components/MiscStats';
import TilesGraph from '@/components/TilesGraph';
import Footer from '@/components/Footer';
import ProfilePhoto from '@/components/ProfilePhoto';
import { apiData } from '../../../types/githubRepo';
import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import LoadingScreen from '@/components/LoadingScreen';
import toast from 'react-hot-toast';
import DownloadImg from '@/components/DownloadImg';
import LongestStreak from '@/components/LongestStreak';

// interface ApIDataContextType {
//       wrappedData : apiData | null;
//       setWrappedData : (d: apiData | null) => void;
//   }

export default function Wrapped() {

  // const {wrappedData} = useWrapped();
  const searchParams = useSearchParams();

  const [wrappedData, setWrappedData] = useState<apiData | null>(null);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWrappedData = async () => {

      const username = searchParams.get("user");
      try {
        const response = await fetch(`/api/wrapped?user=${username}`);


        const userWrappedData = await response.json();

        if (!response.ok) {
          toast.error(userWrappedData.error || "Failed to fetch user data");
          setLoading(false);
          return;
        }

        setWrappedData(userWrappedData);
        setLoading(false);

        // if()
      } catch (error) {
        toast.error("Something went wrong")
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    fetchWrappedData();
  }, [searchParams]);

  const userName = wrappedData?.userName ?? null;
  const userLogin = wrappedData?.userLogin ?? "";
  const userPfpUrl = wrappedData?.userPfpUrl ?? "";
  const totalContributions = wrappedData?.totalContributions ?? 0;
  const top5Repos = wrappedData?.top5Repos2025 ?? [];
  const prStats = {
    prsOpened: wrappedData?.prData.prsOpened ?? 0,
    prsMerged: wrappedData?.prData.prsMerged ?? 0,
    prsReview: wrappedData?.prData.prsReview ?? 0,
    prsReviewComments: wrappedData?.prData.prsReviewComments ?? 0
  };
  const totalStarsEarned = wrappedData?.totalStarsEarned ?? 0;
  const langMap = wrappedData?.langMap ?? [];
  // const longestStreak = wrappedData?.longestStreak;
  const contributionsGraph = wrappedData?.contributionsGraph ?? { weeks: [] };
  const streakStats = {
    longestStreak: wrappedData?.streakStats.longestStreak ?? 0,
    startDate: wrappedData?.streakStats.startDate ?? null,
    endDate: wrappedData?.streakStats.endDate ?? null,
    highestContributionDate: wrappedData?.streakStats.highestContributionDate ?? null,
    mostProductiveDay: wrappedData?.streakStats.mostProductiveDay ?? null
  }

  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 7;


  const scrollToSlide = (index: number) => {
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.clientWidth;
      carouselRef.current.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth'
      });
      setCurrentSlide(index);
    }
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const slideWidth = carouselRef.current.clientWidth;
      const scrollLeft = carouselRef.current.scrollLeft;
      const newSlide = Math.round(scrollLeft / slideWidth);
      setCurrentSlide(newSlide);
    }
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('scroll', handleScroll);
      return () => carousel.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      scrollToSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      scrollToSlide(currentSlide - 1);
    }
  };

  if (!wrappedData) {
    return (
      <LoadingScreen messages={["Packing your Data", "Cooking your Data", "Unwrapping your Data"]} />
    )
  }

  return (
      <div className="min-h-screen bg-[#fefefe] flex flex-col">
        {/* Fixed Header */}
        {/* Fixed Header */}
        <header className="text-center mt-2 py-6 px-4 shrink-0">
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-0">
            <ProfilePhoto userPfpUrl={userPfpUrl} dimSmall={20} dimMed={22} dimLarge={28} />
            <h1 className="font-hand text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black sketchy-text leading-none m-0">
              {userName ? userName : userLogin}'s GitHub Wrapped
            </h1>
          </div>
          <p className="font-sketch text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700 m-0 leading-tight">
            Your 2025 in code ✨
          </p>
        </header>

        {/* Carousel Container - Compact */}
        <div className="w-full flex justify-center items-start relative overflow-hidden min-h-0">
          {/* Carousel */}
          <div
            ref={carouselRef}
            className="w-full flex overflow-x-auto snap-x snap-mandatory scrollbar-hide items-start"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* Slide 1: Total Contributions */}
            <div className="min-w-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-2 min-h-[400px]">
              <TotalCommits totalContributions={totalContributions} />
            </div>

            {/* Slide 2: Top Repos */}
            <div className="min-w-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-2">
              <TopRepos top5Repos={top5Repos} title='Top Repositories' />
            </div>

            {/* Slide 3: Languages */}
            <div className="min-w-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-2">
              <Languages langMap={langMap} title='Languages' />
            </div>

            {/* Slide 4: Misc Stats */}
            <div className="min-w-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-2 min-h-[400px]">
              <MiscStats totalStarsEarned={totalStarsEarned} />
            </div>

            {/* Slide 5: PR Stats */}
            <div className="min-w-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-2 min-h-[400px]">
              <PRStats prStats={prStats} />
            </div>

            {/* Slide 6: streak info */}
            <div className="min-w-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-2 min-h-[400px]">
              <LongestStreak longestStreak={streakStats.longestStreak} startDate={streakStats?.startDate} endDate={streakStats?.endDate} mostProductiveDay={streakStats?.mostProductiveDay} />
            </div>

            {/* Slide 7: Download*/}
            <div className="min-w-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-2 min-h-[400px]">
              {/* <TilesGraph /> */}
              <DownloadImg
                userName={userName}
                userLogin={userLogin}
                userPfpUrl={userPfpUrl}
                totalContributions={totalContributions}
                prStats={prStats}
                langMap={langMap}
                totalStarsEarned={totalStarsEarned}
                top5Repos={top5Repos}
                contributionsGraph={contributionsGraph}
                streakStats={streakStats}
              />
            </div>
          </div>



          {/* Navigation Arrows - Desktop Only */}
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="hidden md:flex justify-center items-center absolute left-4 top-1/2 -translate-y-full z-10 bg-white/80 hover:bg-white border-2 border-black rounded-full p-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-full z-10 bg-white/80 hover:bg-white border-2 border-black rounded-full p-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dot Indicators - Desktop Only */}
          <div className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-10 gap-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${currentSlide === index
                  ? 'bg-black w-8'
                  : 'bg-gray-400 hover:bg-gray-600'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Fixed Footer */}
        <div className='m-1 md:m-3'>
          <TilesGraph contributionsGraph={contributionsGraph} size='full' />
        </div>
        <Footer />
      </div>
  );
}


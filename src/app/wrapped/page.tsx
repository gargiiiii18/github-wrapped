"use client"
import TotalCommits from '@/components/TotalContributions';
import TopRepos from '@/components/TopRepos';
import Languages from '@/components/Languages';
import PRStats from '@/components/PRStats';
import MiscStats from '@/components/MiscStats';
import TilesGraph from '@/components/TilesGraph';
import Footer from '@/components/Footer';
import ProfilePhoto from '@/components/ProfilePhoto';
import { useWrapped } from '../contexts/ApiDataContext';
import { apiData } from '../../../types/githubRepo';
import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import LoadingScreen from '@/components/LoadingScreen';

  // interface ApIDataContextType {
  //       wrappedData : apiData | null;
  //       setWrappedData : (d: apiData | null) => void;
  //   }

export default function Wrapped() {

  // const {wrappedData} = useWrapped();
  const searchParams = useSearchParams();

const[wrappedData, setWrappedData] = useState<apiData | null>(null);

  useEffect(() => {
     const fetchWrappedData = async() => {

      const username = searchParams.get("user");
         try {
            const response = await fetch(`/api/wrapped?user=${username}`);
            if(response.ok){
                const userWrappedData = await response.json();
                setWrappedData(userWrappedData);
            }
         } catch (error) {
            console.log(error);
         }
     } 
     fetchWrappedData();
    }, []);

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
  // const longestStreak = wrappedData?.longestStreak;
  const contributionsGraph = wrappedData?.contributionsGraph;

  const carouselRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 6;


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

  if(!wrappedData){
    return(
      <LoadingScreen messages={["Packing your Data", "Cooking your Data", "Unwrapping your Data"]}/>
    )
  }

  return (
    // {!wrappedData && 

    //   <LoadingScreen/>
    // }
    <div className="min-h-screen bg-[#fefefe] flex flex-col">
      {/* Fixed Header */}
      <header className="text-center mt-4 py-4 md:py-6 px-4 shrink-0">
        <div className="flex items-center justify-center gap-4 md:gap-6 mb-2">
          <ProfilePhoto userPfpUrl={userPfpUrl}/>
          <h1 className="font-hand text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black sketchy-text">
            {userName ? userName : userLogin}'s GitHub Wrapped
          </h1>
        </div>
        <p className="font-sketch text-base sm:text-lg md:text-xl lg:text-2xl text-gray-700">
          Your 2025 in code ✨
        </p>
      </header>

      {/* Carousel Container - Full Height */}
      <div className="flex-1 h-full justify-center items-center relative overflow-hidden">
        {/* Carousel */}
        <div 
          ref={carouselRef}
          className="w-full h-full flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* Slide 1: Total Contributions */}
          <div className="min-w-full h-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
            <TotalCommits totalContributions={totalContributions}/>
          </div>

          {/* Slide 2: Top Repos */}
          <div className="min-w-full h-full  snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
            <TopRepos top5Repos={top5Repos}/>
          </div>

          {/* Slide 3: Languages */}
          <div className="min-w-full h-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
            <Languages langMap={langMap}/>
          </div>

          {/* Slide 4: Misc Stats */}
          <div className="min-w-full h-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
            <MiscStats totalStarsEarned={totalStarsEarned}/>
          </div>

          {/* Slide 5: PR Stats */}
          <div className="min-w-full h-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
            <PRStats prStats={prStats}/>
          </div>

          {/* Slide 6: Tiles Graph */}
          {/* <div className="min-w-full h-full snap-center flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
            <TilesGraph />
          </div> */}
        </div>

        {/* Navigation Arrows - Desktop Only */}
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="hidden md:flex justify-center items-center absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white border-2 border-black rounded-full p-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white border-2 border-black rounded-full p-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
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
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlide === index 
                  ? 'bg-black w-8' 
                  : 'bg-gray-400 hover:bg-gray-600'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Fixed Footer */}
      <div className='m-5'>
      <TilesGraph contributionsGraph={contributionsGraph}/>
      </div>
      <Footer/>
    </div>
  );
}


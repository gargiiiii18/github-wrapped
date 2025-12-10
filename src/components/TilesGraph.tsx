'use client';
import { useWrapped } from '@/app/contexts/ApiDataContext';
import React from 'react';
import { contributionsGraph } from '../../types/githubRepo';


export default function TilesGraph({contributionsGraph} : {contributionsGraph? : contributionsGraph}) {

  // const { wrappedData } = useWrapped();

  // const contributionsGraph = wrappedData?.contributionsGraph;

  // TODO: Replace with real contribution data from API
  // This creates a placeholder grid similar to GitHub's contribution graph
  const weeks = 52; // 52 weeks in a year
  const daysPerWeek = 7;
  const totalDays = weeks * daysPerWeek;

  // Generate placeholder data with varying intensity
  // const generateTileData = () => {
  //   const tiles = [];
  //   for (let i = 0; i < totalDays; i++) {
  //     // Random intensity levels (0-4) for visual variety
  //     const intensity = Math.floor(Math.random() * 5);
  //     tiles.push(intensity);
  //   }
  //   return tiles;
  // };

  // const [tileData] = React.useState(generateTileData());

  const getIntensityColor = (intensity: number) => {
    const colors = [
      '#ebedf0', // No contributions
      '#c6e48b', // Low
      '#7bc96f', // Medium
      '#239a3b', // High
      '#196127', // Very high
    ];
    return colors[intensity];
  };

  const getIntensityBorder = (intensity: number) => {
    if (intensity === 0) return 'border-gray-300';
    return 'border-black';
  };

  const graphWeeks = contributionsGraph?.weeks ?? [];

  return (
    <div className="w-full md:mt-12">
      <div className="hand-drawn-border bg-white p-6 md:p-8 border-3">
        <h2 className="font-hand text-3xl md:text-4xl font-bold mb-6 sketchy-text text-black text-center">
          Contribution Graph
        </h2>

        {/* Legend */}
        <div className="flex items-center justify-center gap-2 md:gap-4 mb-6 flex-wrap">
          <span className="font-sketch text-xs md:text-sm text-gray-700">Less</span>
          {[0, 1, 2, 3, 4].map((intensity) => (
            <div
              key={intensity}
              className={`hand-drawn-square w-4 h-4 md:w-5 md:h-5 ${getIntensityBorder(intensity)}`}
              style={{ backgroundColor: getIntensityColor(intensity) }}
            />
          ))}
          <span className="font-sketch text-xs md:text-sm text-gray-700">More</span>
        </div>

        {/* Grid */}
        <div className="overflow-x-auto pb-2 -mx-2 px-2">
            <div className="flex gap-0.5 sm:gap-1 md:gap-1.5 justify-center min-w-max mx-auto">
            {graphWeeks.map((week, weekIndex) => (  
                <div key={weekIndex} className="flex flex-col gap-0.5 sm:gap-1 md:gap-1.5">

                  {Array.from({length: 7}).map((_, dayIndex) => {
                    const day = week.contributionDays.find(d => d.weekday === dayIndex);
                    return (
                      <div
                        key={dayIndex}
                        className={`
                        hand-drawn-square
                        w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 lg:w-5 lg:h-5
                  
                        transition-all duration-200
                        hover:scale-110
                        hover:z-10
                        relative
                        cursor-pointer
                      `}
                        style={{ backgroundColor: day?.color }}
                        title={`${day?.date ?? "No date"} - ${day?.contributionCount ?? "No"} contributions`}
                      />
                    );
                  })}
                </div>
  
              ))}
            </div>
        </div>

        <p className="font-sketch text-xs md:text-sm text-gray-500 text-center mt-4">
          Jan 1 - Dec 31, 2025
        </p>
      </div>
    </div>
  );
}


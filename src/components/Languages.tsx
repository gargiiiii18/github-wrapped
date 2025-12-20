"use client"
import { langStat } from '../../types/githubRepo';
import StatCard from './StatCard';
import languages from '../data/LanguageColors.json'

type languagesType = Record<string, string>;
const languageColors = languages as languagesType;

export default function Languages({langMap, title, forceDesktop} : {langMap? : langStat[], title? : string, forceDesktop?: boolean}) {
  // TODO: Replace with real data from API
  // const languages = [
  //   { name: 'TypeScript', percentage: 45, color: '#3178c6' },
  //   { name: 'JavaScript', percentage: 30, color: '#f7df1e' },
  //   { name: 'Python', percentage: 15, color: '#3776ab' },
  //   { name: 'CSS', percentage: 10, color: '#1572b6' },
  // ]; // Placeholder

  const getColor = (langName: string) : string => {
    return languageColors[langName];
  }

  return (
    <StatCard 
      size="medium" 
      title={title || "Languages"}
      className="rotate-1"
      forceDesktop={forceDesktop}
    >
      <div className="space-y-4">
        {langMap?.map((language, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className={`font-hand text-lg md:text-xl font-semibold text-black sketchy-text ${forceDesktop ? 'text-xl' : ''}`}>
                {language.lang}
              </span>
              <span className={`font-sketch text-sm md:text-base text-gray-700 ${forceDesktop ? 'text-base' : ''}`}>
                {language.percent}%
              </span>
            </div>
            <div className="hand-drawn-border bg-gray-200 h-6 border-2 overflow-hidden">
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${language.percent}%`,
                  backgroundColor: `${getColor(language.lang) || '#3178c6'}`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </StatCard>
  );
}


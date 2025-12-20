import React from 'react';

interface StatCardProps {
  children: React.ReactNode;
  className?: string;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  title?: string;
}

export default function StatCard({ 
  children, 
  className = '', 
  size = 'large',
  title,
  forceDesktop = false
}: StatCardProps & { forceDesktop?: boolean }) {
  const sizeClasses = {
    small: 'w-full sm:w-[280px] md:w-[300px]',
    medium: 'w-full sm:w-[320px] md:w-[360px]',
    large: 'w-full sm:w-[380px] md:w-[440px]',
    xlarge: 'w-full sm:w-full md:w-[600px]'
  };

  const desktopSizeClasses = {
    small: 'w-[300px]',
    medium: 'w-[360px]',
    large: 'w-[440px]',
    xlarge: 'w-[600px]'
  };

  return (
    <div
      className={`
        ${forceDesktop ? desktopSizeClasses[size] : sizeClasses[size]}
        hand-drawn-border
        bg-white
        p-4 sm:p-5 md:p-6
        transition-all
        duration-300
        hover:shadow-[4px_4px_0_0_#1a1a1a,6px_6px_0_0_rgba(26,26,26,0.1)]
        hover:-translate-y-1
        hover:-translate-x-1
        focus-within:outline-none
        focus-within:ring-2
        focus-within:ring-offset-2
        focus-within:ring-black
        cursor-pointer
        ${className}
      `}
      tabIndex={0}
    >
      {title && (
        <h3 className="font-hand text-2xl md:text-3xl font-bold mb-4 sketchy-text text-black">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}


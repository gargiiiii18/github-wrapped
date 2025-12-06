'use client';

import { useRouter } from 'next/navigation';
import UsernameForm from '@/components/UsernameForm';

export default function Home() {
  const router = useRouter();

  const handleViewWrapped = (username: string) => {
    // TODO: Implement navigation logic
    // This function will navigate to /wrapped?user=USERNAME
    // Placeholder for now - will be implemented later
    router.push(`/wrapped?user=${encodeURIComponent(username)}`);
  };

  return (
    <div className="min-h-screen bg-[#fefefe] flex items-center justify-center py-8 md:py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-4xl mx-auto text-center">
        {/* Header */}
        <header className="mb-8 md:mb-12 px-4">
          <h1 className="font-hand text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-black sketchy-text mb-4">
            GitHub Wrapped
          </h1>
          <p className="font-sketch text-lg sm:text-xl md:text-2xl text-gray-700 mb-2">
            Discover your coding journey
          </p>
          <p className="font-sketch text-base sm:text-lg text-gray-600">
            See your year in code, commits, and contributions ✨
          </p>
        </header>

        {/* Username Form Card */}
        <div className="flex justify-center mb-8 md:mb-12">
          <UsernameForm onSubmit={handleViewWrapped} />
        </div>

        {/* Decorative Elements - Hand-drawn style */}
        <div className="flex justify-center gap-4 md:gap-6 flex-wrap mt-12 md:mt-16">
          <div className="hand-drawn-border border-2 bg-gray-50 p-4 rotate-[2deg] w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
            <span className="font-hand text-3xl md:text-4xl">📊</span>
          </div>
          <div className="hand-drawn-border border-2 bg-gray-50 p-4 rotate-[-1.5deg] w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
            <span className="font-hand text-3xl md:text-4xl">🔥</span>
          </div>
          <div className="hand-drawn-border border-2 bg-gray-50 p-4 rotate-[1deg] w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
            <span className="font-hand text-3xl md:text-4xl">💻</span>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 md:mt-16">
          <p className="font-sketch text-sm md:text-base text-gray-500">
            Made with ❤️ and lots of commits
          </p>
        </footer>
      </div>
    </div>
  );
}

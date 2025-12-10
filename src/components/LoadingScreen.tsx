"use client"

import { useEffect, useState } from "react";

interface LoadingScreenProps {
  messages: string[]
}

export default function LoadingScreen({messages} : LoadingScreenProps) {

  const[messageIndex, setMessageIndex] = useState<number>(0);

  useEffect(() => {
    if(messageIndex < messages.length-1){
      const timer = setTimeout(() => setMessageIndex(messageIndex+1), 2000);
      return () => clearTimeout(timer);
    }
  }, [messageIndex, messages.length]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-[#fefefe] bg-opacity-80 backdrop-blur-sm" />
      
      <div className="relative hand-drawn-border bg-white p-8 md:p-12 max-w-sm w-full mx-4 rotate-[-0.5deg]">
        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="relative w-16 h-16 md:w-20 md:h-20">
            <div className="absolute inset-0 border-4 border-gray-200 rounded-full" />
            <div className="absolute inset-0 border-4 border-transparent border-t-black rounded-full animate-spin" style={{ animationDuration: '0.8s' }} />
          </div>
          
          <p className="font-sketch text-lg md:text-xl text-gray-700 text-center">
            {messages[messageIndex]}
          </p>
        </div>
      </div>
    </div>
  );
}


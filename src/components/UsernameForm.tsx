'use client';

import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import toast, {Toaster} from 'react-hot-toast';
import LoadingScreen from '@/components/LoadingScreen';

interface UsernameFormProps {
  onSubmit: (username: string) => void;
}

export default function UsernameForm({ onSubmit }: UsernameFormProps) {

  const router = useRouter();
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();

    const cleanUsername = username.trim();
    console.log(cleanUsername);
    

    if (!cleanUsername) {
      toast.error("No username provided");
      setUsername("");
      return;
    }

    setLoading(true);

      try {
        console.log("hi");
        
        const res = await fetch(`/api/wrapped?user=${cleanUsername}`);

        if(!res.ok){
          const data = await res.json();
          toast.error(data.error || "User does not exist");
          setUsername("");
          setLoading(false);
          return;
        }
        router.push(`/wrapped?user=${cleanUsername}`);
      } catch (error) {
        toast.error("Something went wrong. Please try again later");
        setLoading(false);
      }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      {loading && 
        <LoadingScreen messages={["Calling Mona the Octocat", "Asking for your name", "Noting your Data"]}/>
      }
      <div className="hand-drawn-border bg-white p-6 md:p-8 rotate-[-0.5deg]">
        <label 
          htmlFor="username" 
          className="block font-hand text-xl md:text-2xl font-semibold text-black sketchy-text mb-4"
        >
          Enter GitHub Username
        </label>
        
        <div className="space-y-4">
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="octocat"
            className="
              w-full
              hand-drawn-border
              border-2
              bg-white
              px-4
              py-3
              font-sketch
              text-base
              md:text-lg
              text-black
              placeholder-gray-400
              focus:outline-none
              focus:ring-2
              focus:ring-black
              focus:ring-offset-2
              transition-all
              duration-200
            "
            required
          />
          
          <button
            type="submit"
            className="
              w-full
              hand-drawn-border
              bg-black
              text-black
              px-6
              py-3
              font-hand
              text-xl
              md:text-2xl
              font-bold
              sketchy-text
              transition-all
              duration-300
              hover:bg-gray-800
              hover:shadow-[4px_4px_0_0_#1a1a1a,6px_6px_0_0_rgba(26,26,26,0.1)]
              hover:-translate-y-1
              hover:-translate-x-1
              focus:outline-none
              focus:ring-2
              focus:ring-offset-2
              focus:ring-black
              active:translate-y-0
              active:translate-x-0
            "
          >
            View Wrapped
          </button>
        </div>
      </div>
    </form>
  );
}


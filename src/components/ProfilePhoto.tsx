"use client"
export default function ProfilePhoto({userPfpUrl, dimLarge, dimMed, dimSmall, forceDesktop} : {userPfpUrl?: string; dimLarge?: number; dimMed?: number; dimSmall?: number; forceDesktop?: boolean}) {


  return (
    <div
      className={`relative shrink-0 min-h-[70px] min-w-[70px] w-20 h-20 sm:w-24 sm:h-24 md:w-${dimLarge} md:h-${dimLarge} rounded-full border-[3px] border-black bg-gray-200 flex items-center justify-center overflow-hidden shadow-[2px_2px_0_0_#1a1a1a,4px_4px_0_0_rgba(26,26,26,0.1)] ${forceDesktop ? `w-${dimLarge} h-${dimLarge}` : ''}`}
    >
      {/* Inner border for hand-drawn effect */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none border border-black/20"
      />
      <img className="w-full h-full object-cover rounded-full" src={userPfpUrl ? userPfpUrl : "loading..."} alt="loading..." />
      
    </div>
  );
}

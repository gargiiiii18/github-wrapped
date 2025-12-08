"use client"
export default function ProfilePhoto({userPfpUrl} : {userPfpUrl?: string}) {


  return (
    <div
      className="
        relative
        shrink-0
        min-h-[70px] min-w-[70px]
        w-20 h-20
        sm:w-34 sm:h-34
        md:w-38 md:h-38
        rounded-full
        border-[3px]
        border-black
        bg-gray-200
        flex
        items-center
        justify-center
        overflow-hidden
        shadow-[2px_2px_0_0_#1a1a1a,4px_4px_0_0_rgba(26,26,26,0.1)]
      "
    >
      {/* Inner border for hand-drawn effect */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none border border-black/20"
      />
      <img className="w-full h-full object-cover rounded-full" src={userPfpUrl ? userPfpUrl : "loading..."} alt="loading..." />
      
      {/* Placeholder icon */}
      {/* <svg
        className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-gray-400"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg> */}
    </div>
  );
}

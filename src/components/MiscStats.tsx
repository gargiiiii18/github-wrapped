// import StatCard from './StatCard';

// export default function MiscStats({totalStarsEarned} : {totalStarsEarned?: number}) {
//   // TODO: Replace with real data from API

//   // const stats = [
//   //   // { label: 'Issues Created', value: 12, icon: '📝' },
//   //   // { label: 'Issues Closed', value: 28, icon: '✅' },
//   //   { label: 'Stars Received', value: totalStarsEarned, icon: '⭐' },

//   // ]; // Placeholder

//   return (
//     <StatCard 
//       size="large" 
//       title="Total Stars Earned"
//       className="rotate-[0.8deg]"
//     >
//       <div className="">

//           <div 
//             className="text-center hand-drawn-border bg-gray-50 p-3 border-2"
//           >
//             <div className="text-2xl md:text-3xl mb-1">⭐</div>
//             <div className="font-hand text-2xl md:text-3xl font-bold text-black sketchy-text">
//               {totalStarsEarned}
//             </div>
//             <div className="font-sketch text-xs md:text-sm text-gray-600 mt-1">
//               Stars Earned
//             </div>
//           </div>
//       </div>
//     </StatCard>
//   );
// }

import StatCard from './StatCard';

export default function TotalCommits({totalStarsEarned} : {totalStarsEarned?: number}) {
  // TODO: Replace with real data from API

  return (
    <StatCard 
      size="medium" 
      title="Total Stars Earned"
      className="rotate-2"
    >
      <div className="flex items-baseline gap-2">
        <span className="font-hand text-center text-6xl md:text-7xl font-bold text-black sketchy-text">
          {totalStarsEarned}
        </span>
        <span className="font-sketch text-lg md:text-xl text-gray-700">
          ⭐
        </span>
      </div>
      <p className="font-sketch text-sm md:text-base text-gray-600 mt-3">
        {/* TODO: Add dynamic message based on commits */}
        You've been busy! 🚀
      </p>
    </StatCard>
  );
}


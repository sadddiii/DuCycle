import React from 'react';
import { Trophy, Medal, Award } from 'lucide-react';

function LeaderboardItem({ entry, isCurrentUser }) {
  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-amber-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-neutral-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-amber-700" />;
    return null;
  };
  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
      isCurrentUser 
        ? 'bg-primary-50 border-primary-200' 
        : 'bg-white border-neutral-100'
    }`}>
      <div className="w-10 flex items-center justify-center flex-shrink-0">
        {getRankIcon(entry.rank) || (
          <span className="text-lg font-bold text-neutral-400">{entry.rank}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-neutral-900 truncate">
          {entry.name}
          {isCurrentUser && <span className="text-primary-600 ml-1">(You)</span>}
        </p>
        <p className="text-xs text-neutral-500">{entry.co2} kg CO₂ saved</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-lg font-bold text-primary-600">{entry.points}</p>
        <p className="text-xs text-neutral-500">points</p>
      </div>
    </div>
  );
}

export default LeaderboardItem;

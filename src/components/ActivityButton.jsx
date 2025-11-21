import React from 'react';
import { Bus, Train, Bike, ShoppingBag, Sparkles } from 'lucide-react';

const iconMap = {
  Bus, Train, Bike, ShoppingBag, Sparkles
};

function ActivityButton({ activity, onClick }) {
  const Icon = iconMap[activity.icon];
  return (
    <button
      onClick={() => onClick(activity)}
      className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border-2 border-neutral-100 hover:border-primary-500 hover:bg-primary-50 transition-all active:scale-95"
    >
      <div className="w-14 h-14 rounded-xl bg-primary-100 flex items-center justify-center">
        <Icon className="w-7 h-7 text-primary-600" />
      </div>
      <span className="text-sm font-semibold text-neutral-900 text-center">{activity.name}</span>
      <span className="text-xs font-medium text-primary-600">+{activity.points} pts</span>
    </button>
  );
}

export default ActivityButton;

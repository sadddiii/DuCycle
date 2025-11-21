import React from 'react';
import { Bus, Train, Bike, ShoppingBag, Sparkles } from 'lucide-react';
import { activityTypes } from '../utils/mockData';

const iconMap = {
  Bus, Train, Bike, ShoppingBag, Sparkles
};

function ActivityItem({ activity }) {
  const type = activityTypes.find(t => t.id === activity.type);
  const Icon = iconMap[type.icon];
  const date = new Date(activity.date);
  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-neutral-100">
      <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-primary-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-neutral-900">{type.name}</p>
        <p className="text-xs text-neutral-500">
          {date.toLocaleDateString()} at {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-sm font-bold text-primary-600">+{activity.points}</p>
        <p className="text-xs text-neutral-500">{activity.co2} kg CO₂</p>
      </div>
    </div>
  );
}

export default ActivityItem;

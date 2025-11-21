import React from 'react';
import { motion } from 'framer-motion';

function RewardCard({ reward, onRedeem, userPoints }) {
  const canAfford = userPoints >= reward.points;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 hover:shadow-md transition-shadow"
    >
      <div className="aspect-square bg-neutral-100 overflow-hidden">
        <img 
          src={reward.image} 
          alt={reward.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-neutral-900 mb-1">{reward.name}</h3>
        <p className="text-sm text-neutral-600 mb-3 line-clamp-2">{reward.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-primary-600">{reward.points}</p>
            <p className="text-xs text-neutral-500">points</p>
          </div>
          <button
            onClick={() => onRedeem(reward)}
            disabled={!canAfford}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              canAfford
                ? 'bg-primary-600 text-white hover:bg-primary-700 active:scale-95'
                : 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
            }`}
          >
            {canAfford ? 'Redeem' : 'Not Enough'}
          </button>
        </div>
        <p className="text-xs text-neutral-500 mt-2">Stock: {reward.stock} available</p>
      </div>
    </motion.div>
  );
}

export default RewardCard;

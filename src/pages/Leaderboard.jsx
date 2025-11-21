import React from 'react';
import { motion } from 'framer-motion';
import LeaderboardItem from '../components/LeaderboardItem';
import { leaderboard, mockUser } from '../utils/mockData';

function Leaderboard() {
  return (
    <div id="leaderboard-page" className="min-h-screen bg-neutral-50 pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Community Leaderboard</h1>
          <p className="text-neutral-600">See how you rank among eco-warriors</p>
        </motion.div>
        <div className="space-y-3">
          {leaderboard.map((entry, index) => (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <LeaderboardItem 
                entry={entry} 
                isCurrentUser={entry.name === mockUser.name}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;

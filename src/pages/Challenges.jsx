import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Calendar, Award } from 'lucide-react';
import { challenges } from '../utils/mockData';

function Challenges() {
  return (
    <div id="challenges-page" className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Monthly Challenges</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Complete challenges to earn badges and bonus points</p>
        </motion.div>

        <div className="space-y-6">
          {challenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-700"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
                    {challenge.title}
                  </h2>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-3">
                    {challenge.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(challenge.startDate).toLocaleDateString()} - {new Date(challenge.endDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                {challenge.targets.map((target) => {
                  const progress = (target.current / target.target) * 100;
                  return (
                    <div key={target.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
                          <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                            {target.name}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                          {target.current} / {target.target} {target.unit}
                        </span>
                      </div>
                      <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-500 dark:text-neutral-400">
                          {Math.round(progress)}% complete
                        </span>
                        <span className="text-primary-600 dark:text-primary-400 font-semibold">
                          +{target.points} pts
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-xl border border-primary-200 dark:border-primary-800">
                <div className="flex items-center gap-3">
                  <Award className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                      Reward: {challenge.reward.badge}
                    </p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">
                      {challenge.reward.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      {challenge.reward.points}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">bonus pts</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Challenges;

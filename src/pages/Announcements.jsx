import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Tag } from 'lucide-react';
import { announcements } from '../utils/mockData';

function Announcements() {
  const getTypeColor = (type) => {
    switch (type) {
      case 'event': return 'bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400';
      case 'news': return 'bg-secondary-100 text-secondary-600 dark:bg-secondary-900/30 dark:text-secondary-400';
      case 'challenge': return 'bg-accent-100 text-accent-600 dark:bg-accent-900/30 dark:text-accent-400';
      default: return 'bg-neutral-100 text-neutral-600 dark:bg-neutral-700 dark:text-neutral-300';
    }
  };

  return (
    <div id="announcements-page" className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Announcements</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Stay updated with events, challenges, and news</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {announcements.map((announcement, index) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-neutral-800 rounded-2xl overflow-hidden shadow-sm border border-neutral-100 dark:border-neutral-700 hover:shadow-md transition-shadow"
            >
              <div className="aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-700">
                <img 
                  src={announcement.image}
                  alt={announcement.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(announcement.type)}`}>
                    {announcement.type.charAt(0).toUpperCase() + announcement.type.slice(1)}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-neutral-500 dark:text-neutral-400">
                    <Calendar className="w-4 h-4" />
                    {new Date(announcement.date).toLocaleDateString()}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                  {announcement.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-3">
                  {announcement.description}
                </p>
                <button className="mt-4 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
                  Learn More →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Announcements;

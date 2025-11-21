import React from 'react';
import { motion } from 'framer-motion';

function StatsCard({ icon: Icon, label, value, unit, color = "primary" }) {
  const colorClasses = {
    primary: "bg-primary-100 text-primary-600",
    secondary: "bg-secondary-100 text-secondary-600",
    accent: "bg-accent-100 text-accent-600"
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100"
    >
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl ${colorClasses[color]} flex items-center justify-center`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-neutral-600">{label}</p>
          <p className="text-2xl font-bold text-neutral-900">
            {value}
            <span className="text-sm font-normal text-neutral-500 ml-1">{unit}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default StatsCard;

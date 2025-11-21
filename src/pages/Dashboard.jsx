import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, Leaf, TrendingUp, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import Swal from 'sweetalert2';
import StatsCard from '../components/StatsCard';
import ActivityButton from '../components/ActivityButton';
import ActivityItem from '../components/ActivityItem';
import { mockUser, activityTypes, recentActivities as initialActivities } from '../utils/mockData';
import { storage } from '../utils/storage';

function Dashboard() {
  const [user, setUser] = useState(mockUser);
  const [activities, setActivities] = useState(initialActivities);
  const [showQR, setShowQR] = useState(false);
  useEffect(() => {
    const storedPoints = storage.getPoints();
    if (storedPoints > 0) {
      setUser(prev => ({ ...prev, points: storedPoints }));
    }
    const storedActivities = storage.getActivities();
    if (storedActivities.length > 0) {
      setActivities(storedActivities);
    }
  }, []);
  const handleActivityClick = async (activity) => {
    const result = await Swal.fire({
      title: `Log ${activity.name}`,
      text: `This will add ${activity.points} points and save ${activity.co2} kg CO₂`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#16a34a',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Confirm Activity'
    });
    if (result.isConfirmed) {
      const newActivity = {
        id: Date.now(),
        type: activity.id,
        date: new Date().toISOString(),
        points: activity.points,
        co2: activity.co2
      };
      setActivities(prev => [newActivity, ...prev]);
      setUser(prev => ({
        ...prev,
        points: prev.points + activity.points,
        co2Saved: prev.co2Saved + activity.co2
      }));
      storage.addActivity(newActivity);
      storage.addPoints(activity.points);
      Swal.fire({
        title: 'Success!',
        text: `You earned ${activity.points} points!`,
        icon: 'success',
        confirmButtonColor: '#16a34a'
      });
    }
  };
  return (
    <div id="dashboard-page" className="min-h-screen bg-neutral-50 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Welcome back, {user.name}!</h1>
          <p className="text-neutral-600">Track your cycling impact across Dubai and unlock exclusive rewards</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatsCard 
            icon={Award} 
            label="Total Points" 
            value={user.points} 
            unit="pts" 
            color="primary" 
          />
          <StatsCard 
            icon={Leaf} 
            label="CO₂ Saved" 
            value={user.co2Saved} 
            unit="kg" 
            color="secondary" 
          />
          <StatsCard 
            icon={TrendingUp} 
            label="Level" 
            value={user.level} 
            unit="" 
            color="accent" 
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-neutral-900">Digital ID Card</h2>
            <button
              onClick={() => setShowQR(!showQR)}
              className="p-2 rounded-lg bg-primary-100 text-primary-600 hover:bg-primary-200 transition-colors"
            >
              <QrCode className="w-5 h-5" />
            </button>
          </div>
          {showQR && (
            <div className="flex justify-center p-6 bg-neutral-50 rounded-xl">
              <QRCodeSVG value={user.id} size={200} level="H" />
            </div>
          )}
          {!showQR && (
            <div className="text-center">
              <div className="inline-block bg-neutral-100 px-6 py-3 rounded-lg mb-2">
                <p className="text-3xl font-bold text-neutral-900 tracking-wider">{user.id}</p>
              </div>
              <p className="text-sm text-neutral-600">Scan this at smart recycling bins</p>
            </div>
          )}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <h2 className="text-xl font-bold text-neutral-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {activityTypes.map(activity => (
              <ActivityButton 
                key={activity.id} 
                activity={activity} 
                onClick={handleActivityClick}
              />
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl font-bold text-neutral-900 mb-4">Recent Activities</h2>
          <div className="space-y-3">
            {activities.slice(0, 6).map(activity => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Dashboard;

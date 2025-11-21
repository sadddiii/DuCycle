import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import RewardCard from '../components/RewardCard';
import { rewards, mockUser } from '../utils/mockData';
import { storage } from '../utils/storage';

function Rewards() {
  const [userPoints, setUserPoints] = useState(mockUser.points);
  useEffect(() => {
    const storedPoints = storage.getPoints();
    if (storedPoints > 0) {
      setUserPoints(storedPoints);
    }
  }, []);
  const handleRedeem = async (reward) => {
    if (userPoints < reward.points) {
      Swal.fire({
        title: 'Not Enough Points',
        text: `You need ${reward.points - userPoints} more points to redeem this reward`,
        icon: 'warning',
        confirmButtonColor: '#16a34a'
      });
      return;
    }
    const result = await Swal.fire({
      title: `Redeem ${reward.name}?`,
      text: `This will cost ${reward.points} points`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#16a34a',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Redeem Now'
    });
    if (result.isConfirmed) {
      setUserPoints(prev => prev - reward.points);
      storage.deductPoints(reward.points);
      Swal.fire({
        title: 'Redeemed!',
        text: `${reward.name} has been added to your account. Check your email for delivery details.`,
        icon: 'success',
        confirmButtonColor: '#16a34a'
      });
    }
  };
  return (
    <div id="rewards-page" className="min-h-screen bg-neutral-50 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">DUCYCLE Rewards</h1>
          <p className="text-neutral-600">Redeem your points for exclusive Dubai rewards and eco-friendly prizes</p>
          <div className="mt-4 inline-block bg-primary-100 px-6 py-3 rounded-xl">
            <p className="text-sm font-medium text-primary-700">Your Points</p>
            <p className="text-3xl font-bold text-primary-600">{userPoints}</p>
          </div>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward, index) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <RewardCard 
                reward={reward} 
                onRedeem={handleRedeem}
                userPoints={userPoints}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Rewards;

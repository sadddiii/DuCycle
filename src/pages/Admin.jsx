import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Scan, Users, Gift, TrendingUp, MapPin, Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Swal from 'sweetalert2';
import { recyclingItems, binLocations, leaderboard, rewards } from '../utils/mockData';
import { storage } from '../utils/storage';

function Admin() {
  const [activeTab, setActiveTab] = useState('bins');
  const [selectedItems, setSelectedItems] = useState([]);
  const [userId, setUserId] = useState('');
  const chartData = [
    { category: 'Plastic', items: 450 },
    { category: 'Metal', items: 320 },
    { category: 'Glass', items: 280 },
    { category: 'Paper', items: 390 }
  ];
  const handleScanItem = (item) => {
    setSelectedItems(prev => [...prev, item]);
  };
  const handleProcessRecycling = async () => {
    if (!userId.trim()) {
      Swal.fire({
        title: 'User ID Required',
        text: 'Please scan or enter a user ID',
        icon: 'warning',
        confirmButtonColor: '#16a34a'
      });
      return;
    }
    if (selectedItems.length === 0) {
      Swal.fire({
        title: 'No Items Scanned',
        text: 'Please scan at least one item',
        icon: 'warning',
        confirmButtonColor: '#16a34a'
      });
      return;
    }
    const totalPoints = selectedItems.reduce((sum, item) => sum + item.points, 0);
    const result = await Swal.fire({
      title: 'Process Recycling',
      html: `
        <p>User: ${userId}</p>
        <p>Items: ${selectedItems.length}</p>
        <p>Points: ${totalPoints}</p>
      `,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#16a34a',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Process'
    });
    if (result.isConfirmed) {
      setSelectedItems([]);
      setUserId('');
      Swal.fire({
        title: 'Success!',
        text: `${totalPoints} points awarded to user ${userId}`,
        icon: 'success',
        confirmButtonColor: '#16a34a'
      });
    }
  };
  return (
    <div id="admin-page" className="min-h-screen bg-neutral-50 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">DUCYCLE Admin Dashboard</h1>
          <p className="text-neutral-600">Manage users, smart bins across Dubai, and rewards program</p>
        </motion.div>
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'bins', label: 'Smart Bins', icon: Scan },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'rewards', label: 'Rewards', icon: Gift },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
        {activeTab === 'bins' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100"
            >
              <h2 className="text-xl font-bold text-neutral-900 mb-4">Dubai Smart Bin Simulator</h2>
              <div className="mb-4">
                <label className="block text-sm font-medium text-neutral-700 mb-2">User ID</label>
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="Scan user card or enter ID"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Scan Items ({selectedItems.length})
                </label>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {recyclingItems.map(item => (
                    <button
                      key={item.id}
                      onClick={() => handleScanItem(item)}
                      className="p-3 text-left border border-neutral-200 rounded-lg hover:bg-primary-50 hover:border-primary-500 transition-all"
                    >
                      <p className="text-sm font-semibold text-neutral-900">{item.name}</p>
                      <p className="text-xs text-primary-600">+{item.points} pts</p>
                    </button>
                  ))}
                </div>
              </div>
              {selectedItems.length > 0 && (
                <div className="mb-4 p-4 bg-neutral-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium text-neutral-700">Scanned Items</p>
                    <button
                      onClick={() => setSelectedItems([])}
                      className="text-sm text-red-600 hover:text-red-700"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="space-y-1">
                    {selectedItems.map((item, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span className="text-neutral-600">{item.name}</span>
                        <span className="text-primary-600 font-semibold">+{item.points}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-neutral-200">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-neutral-900">Total</span>
                      <span className="font-bold text-primary-600">
                        +{selectedItems.reduce((sum, item) => sum + item.points, 0)} pts
                      </span>
                    </div>
                  </div>
                </div>
              )}
              <button
                onClick={handleProcessRecycling}
                className="w-full py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                Process Recycling
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100"
            >
              <h2 className="text-xl font-bold text-neutral-900 mb-4">Dubai Bin Network Status</h2>
              <div className="space-y-3">
                {binLocations.map(bin => (
                  <div key={bin.id} className="flex items-center gap-4 p-4 bg-neutral-50 rounded-xl">
                    <MapPin className="w-5 h-5 text-neutral-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-neutral-900">{bin.name}</p>
                      <p className="text-xs text-neutral-500">{bin.type} Recycling</p>
                    </div>
                    <div className="text-right">
                      <div className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                        bin.status === 'online' 
                          ? 'bg-primary-100 text-primary-600' 
                          : 'bg-amber-100 text-amber-600'
                      }`}>
                        {bin.status}
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">{bin.items} items</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100"
          >
            <h2 className="text-xl font-bold text-neutral-900 mb-4">User Management</h2>
            <div className="space-y-2">
              {leaderboard.map(user => (
                <div key={user.rank} className="flex items-center gap-4 p-4 bg-neutral-50 rounded-xl">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary-600">{user.rank}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-neutral-900">{user.name}</p>
                    <p className="text-xs text-neutral-500">{user.points} points • {user.co2} kg CO₂</p>
                  </div>
                  <button className="px-3 py-1 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                    View
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
        {activeTab === 'rewards' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100"
          >
            <h2 className="text-xl font-bold text-neutral-900 mb-4">Rewards Inventory</h2>
            <div className="space-y-2">
              {rewards.map(reward => (
                <div key={reward.id} className="flex items-center gap-4 p-4 bg-neutral-50 rounded-xl">
                  <img 
                    src={reward.image} 
                    alt={reward.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-neutral-900">{reward.name}</p>
                    <p className="text-xs text-neutral-500">{reward.points} points • Stock: {reward.stock}</p>
                  </div>
                  <button className="px-3 py-1 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}
        {activeTab === 'analytics' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
              <h2 className="text-xl font-bold text-neutral-900 mb-4">Recycling Statistics</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="items" fill="#16a34a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
                <p className="text-sm font-medium text-neutral-600 mb-2">Active Users</p>
                <p className="text-3xl font-bold text-neutral-900">1,248</p>
                <p className="text-sm text-primary-600 mt-1">+12% this month</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
                <p className="text-sm font-medium text-neutral-600 mb-2">Items Recycled</p>
                <p className="text-3xl font-bold text-neutral-900">45,320</p>
                <p className="text-sm text-primary-600 mt-1">+8% this month</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
                <p className="text-sm font-medium text-neutral-600 mb-2">Total CO₂ Saved</p>
                <p className="text-3xl font-bold text-neutral-900">2,450 kg</p>
                <p className="text-sm text-primary-600 mt-1">+15% this month</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Admin;

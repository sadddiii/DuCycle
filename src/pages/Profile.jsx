import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Award, Leaf, TrendingUp } from 'lucide-react';
import { mockUser } from '../utils/mockData';

function Profile() {
  return (
    <div id="profile-page" className="min-h-screen bg-neutral-50 pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Profile</h1>
          <p className="text-neutral-600">Manage your account and view achievements</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 mb-6"
        >
          <div className="flex items-center gap-6 mb-6">
            <img 
              src={mockUser.avatar} 
              alt={mockUser.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-primary-100"
            />
            <div>
              <h2 className="text-2xl font-bold text-neutral-900">{mockUser.name}</h2>
              <p className="text-neutral-600">{mockUser.email}</p>
              <div className="mt-2 inline-block bg-primary-100 px-3 py-1 rounded-full">
                <p className="text-sm font-semibold text-primary-600">{mockUser.level}</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-xl">
              <User className="w-5 h-5 text-neutral-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-neutral-600">User ID</p>
                <p className="text-base font-semibold text-neutral-900">{mockUser.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-xl">
              <Mail className="w-5 h-5 text-neutral-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-neutral-600">Email Address</p>
                <p className="text-base font-semibold text-neutral-900">{mockUser.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-xl">
              <Calendar className="w-5 h-5 text-neutral-600" />
              <div className="flex-1">
                <p className="text-sm font-medium text-neutral-600">Member Since</p>
                <p className="text-base font-semibold text-neutral-900">
                  {new Date(mockUser.joinedDate).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100"
        >
          <h3 className="text-xl font-bold text-neutral-900 mb-4">Your Impact</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-primary-50 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-5 h-5 text-primary-600" />
                <p className="text-sm font-medium text-primary-700">Total Points</p>
              </div>
              <p className="text-3xl font-bold text-primary-600">{mockUser.points}</p>
            </div>
            <div className="p-4 bg-secondary-50 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <Leaf className="w-5 h-5 text-secondary-600" />
                <p className="text-sm font-medium text-secondary-700">CO₂ Saved</p>
              </div>
              <p className="text-3xl font-bold text-secondary-600">{mockUser.co2Saved} kg</p>
            </div>
            <div className="p-4 bg-accent-50 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-5 h-5 text-accent-600" />
                <p className="text-sm font-medium text-accent-700">Current Level</p>
              </div>
              <p className="text-xl font-bold text-accent-600">{mockUser.level}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Profile;

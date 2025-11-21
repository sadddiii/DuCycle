import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Globe, Bell, Shield, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

function Settings() {
  const navigate = useNavigate();
  const { signOut, user } = useAuth();
  const { theme, toggleTheme, language, changeLanguage } = useTheme();

  const handleSignOut = async () => {
    const result = await Swal.fire({
      title: 'Sign Out',
      text: 'Are you sure you want to sign out?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#16a34a',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Sign Out'
    });

    if (result.isConfirmed) {
      signOut();
      navigate('/signin');
      Swal.fire({
        title: 'Signed Out',
        text: 'You have been successfully signed out',
        icon: 'success',
        confirmButtonColor: '#16a34a',
        timer: 2000
      });
    }
  };

  return (
    <div id="settings-page" className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-20 md:pb-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">Settings</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Manage your preferences and account</p>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-700"
          >
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">Appearance</h2>
            <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-700 rounded-xl mb-4">
              <div className="flex items-center gap-3">
                {theme === 'light' ? (
                  <Sun className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                ) : (
                  <Moon className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                )}
                <div>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">Theme</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
                  </p>
                </div>
              </div>
              <button
                onClick={toggleTheme}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
              >
                Toggle
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-700 rounded-xl">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">Language</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {language === 'en' ? 'English' : 'العربية'}
                  </p>
                </div>
              </div>
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              >
                <option value="en">English</option>
                <option value="ar">العربية</option>
              </select>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-700"
          >
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">Notifications</h2>
            <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-700 rounded-xl">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                <div>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">Push Notifications</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">Receive updates about challenges and events</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-neutral-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-neutral-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-700"
          >
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">Account</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-4 bg-neutral-50 dark:bg-neutral-700 rounded-xl">
                <Shield className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">Privacy & Security</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">Manage your data and privacy settings</p>
                </div>
              </div>

              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
              >
                <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-red-600 dark:text-red-400">Sign Out</p>
                  <p className="text-xs text-red-500 dark:text-red-400">Sign out from your account</p>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Settings;

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Gift, Trophy, User, Bell } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

function MobileNav() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/rewards', icon: Gift, label: 'Rewards' },
    { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
    { path: '/announcements', icon: Bell, label: 'News' },
    { path: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav id="mobile-nav" className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 z-50 md:hidden">
      <div className="flex items-center justify-around h-16">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive 
                  ? 'text-primary-600' 
                  : 'text-neutral-400 hover:text-neutral-600'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default MobileNav;
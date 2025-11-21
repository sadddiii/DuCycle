import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

function Header() {
  const { user } = useAuth();

  return (
    <header id="app-header" className="bg-white border-b border-neutral-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary-600" />
            </div>
            <span className="text-xl font-bold text-neutral-900">DUCYCLE</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {user && (
              <>
            <Link to="/" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
              Dashboard
            </Link>
            <Link to="/rewards" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
              Rewards
            </Link>
            <Link to="/leaderboard" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
              Leaderboard
            </Link>
            <Link to="/announcements" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
              Announcements
            </Link>
            <Link to="/challenges" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
              Challenges
            </Link>
            <Link to="/profile" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
              Profile
            </Link>
            <Link to="/settings" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">
              <Settings className="w-4 h-4" />
            </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;

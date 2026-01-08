
import React from 'react';
import { AppTab } from '../types';

interface BottomNavProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  onCreateClick: () => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, onCreateClick }) => {
  const tabs = [
    { id: AppTab.HOME, icon: 'home', label: 'Home' },
    { id: AppTab.DISCOVER, icon: 'explore', label: 'Discover' },
    { id: AppTab.LIKES, icon: 'favorite', label: 'Likes' },
    { id: AppTab.PROFILE, icon: 'person', label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 w-full max-w-md bg-surface-light/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 pb-8 pt-3 px-6 z-50 left-1/2 -translate-x-1/2">
      <div className="flex justify-between items-center">
        {tabs.slice(0, 2).map(tab => (
          <button 
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center gap-1 group w-12"
          >
            <span className={`material-icons-round text-2xl transition-colors ${activeTab === tab.id ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>
              {tab.icon}
            </span>
            <span className={`text-[10px] font-medium transition-colors ${activeTab === tab.id ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>
              {tab.label}
            </span>
          </button>
        ))}

        <div className="relative -top-6">
          <button 
            onClick={onCreateClick}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/40 flex items-center justify-center text-white transform transition-transform active:scale-95 border-4 border-surface-light dark:border-background-dark"
          >
            <span className="material-icons-round text-3xl">add</span>
          </button>
        </div>

        {tabs.slice(2).map(tab => (
          <button 
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center gap-1 group w-12"
          >
            <span className={`material-icons-round text-2xl transition-colors ${activeTab === tab.id ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>
              {tab.icon}
            </span>
            <span className={`text-[10px] font-medium transition-colors ${activeTab === tab.id ? 'text-primary' : 'text-slate-400 group-hover:text-primary'}`}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;


import React from 'react';

interface HeaderProps {
  onToggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleDarkMode }) => {
  return (
    <>
      {/* Status Bar Mock */}
      <div className="h-10 w-full flex items-center justify-between px-6 pt-2 z-20">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex items-center gap-1.5">
          <span className="material-icons-round text-xs">signal_cellular_alt</span>
          <span className="material-icons-round text-xs">wifi</span>
          <span className="material-icons-round text-xs">battery_full</span>
        </div>
      </div>

      <header className="px-5 py-3 flex items-center justify-between z-30 sticky top-0 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
        <div className="flex items-center gap-2 cursor-pointer" onClick={onToggleDarkMode}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span className="material-icons-round text-xl">play_arrow</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight gradient-text">ChromaStream</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <span className="material-icons-outlined text-slate-600 dark:text-slate-300">search</span>
          </button>
          <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors relative">
            <span className="material-icons-outlined text-slate-600 dark:text-slate-300">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-background-light dark:border-background-dark"></span>
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;


import React from 'react';

interface DashboardProps {
  onCreateClick: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onCreateClick }) => {
  return (
    <section className="px-5 mb-6">
      <h3 className="text-lg font-semibold mb-3 px-1">Studio Dashboard</h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl p-4 text-white relative overflow-hidden group shadow-lg shadow-indigo-500/20">
          <div className="absolute top-0 right-0 p-3 opacity-20">
            <span className="material-icons-round text-4xl">monetization_on</span>
          </div>
          <div className="relative z-10">
            <span className="inline-block p-2 bg-white/20 rounded-lg mb-2 backdrop-blur-sm">
              <span className="material-icons-round text-sm">trending_up</span>
            </span>
            <h4 className="font-bold text-sm">Monetize Pro</h4>
            <p className="text-xs text-white/80 mt-1">$1,240.50 earned</p>
          </div>
        </div>
        <button 
          onClick={onCreateClick}
          className="bg-surface-light dark:bg-surface-dark border border-dashed border-primary/50 rounded-xl p-4 flex flex-col items-center justify-center gap-2 hover:bg-primary/5 transition-colors group"
        >
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
            <span className="material-icons-round">add</span>
          </div>
          <span className="text-sm font-medium text-primary">Create New</span>
        </button>
      </div>
      <div className="mt-4 flex gap-3 overflow-x-auto hide-scrollbar pb-2">
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-sm font-medium whitespace-nowrap shadow-sm hover:border-primary transition-colors">
          <span className="material-icons-outlined text-sm text-primary">group_add</span> Collaborate
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-sm font-medium whitespace-nowrap shadow-sm hover:border-orange-500 transition-colors">
          <span className="material-icons-outlined text-sm text-orange-500">analytics</span> Analytics
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-sm font-medium whitespace-nowrap shadow-sm hover:border-purple-500 transition-colors">
          <span className="material-icons-outlined text-sm text-purple-500">history</span> Archive
        </button>
      </div>
    </section>
  );
};

export default Dashboard;

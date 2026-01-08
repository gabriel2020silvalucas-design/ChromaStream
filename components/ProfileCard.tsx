
import React from 'react';
import { UserProfile } from '../types';

interface ProfileCardProps {
  user: UserProfile;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
  return (
    <section className="px-5 py-4">
      <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-slate-700/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <div className="flex items-start justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                alt="Profile" 
                className="w-16 h-16 rounded-full object-cover border-2 border-primary p-0.5" 
                src={user.avatar}
              />
              <div className="absolute bottom-0 right-0 bg-green-500 w-4 h-4 rounded-full border-2 border-surface-light dark:border-surface-dark"></div>
            </div>
            <div>
              <h2 className="text-lg font-bold">{user.name}</h2>
              <p className="text-sm text-primary font-medium">{user.handle}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{user.bio}</p>
            </div>
          </div>
          <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
            <span className="material-icons-outlined">settings</span>
          </button>
        </div>
        <div className="flex justify-between mt-6 px-2">
          <div className="text-center">
            <p className="text-lg font-bold">{user.stats.videos}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Videos</p>
          </div>
          <div className="h-10 w-px bg-slate-200 dark:bg-slate-700"></div>
          <div className="text-center">
            <p className="text-lg font-bold">{user.stats.followers}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Followers</p>
          </div>
          <div className="h-10 w-px bg-slate-200 dark:bg-slate-700"></div>
          <div className="text-center">
            <p className="text-lg font-bold">{user.stats.following}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Following</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileCard;

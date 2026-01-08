
import React, { useState, useEffect } from 'react';
import { AppTab, VideoItem } from './types';
import { INITIAL_USER, RECENT_UPLOADS } from './constants';
import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import Dashboard from './components/Dashboard';
import VideoGrid from './components/VideoGrid';
import BottomNav from './components/BottomNav';
import CreateModal from './components/CreateModal';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.PROFILE);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [videos] = useState<VideoItem[]>(RECENT_UPLOADS);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);
  const openCreateModal = () => setIsCreateModalOpen(true);
  const closeCreateModal = () => setIsCreateModalOpen(false);

  return (
    <div className="max-w-md mx-auto min-h-screen relative flex flex-col pb-28 bg-background-light dark:bg-background-dark overflow-x-hidden transition-colors duration-300">
      <Header onToggleDarkMode={toggleDarkMode} />
      
      <main className="flex-1">
        {activeTab === AppTab.PROFILE && (
          <>
            <ProfileCard user={INITIAL_USER} />
            <Dashboard onCreateClick={openCreateModal} />
            <VideoGrid videos={videos} />
          </>
        )}
        
        {activeTab !== AppTab.PROFILE && (
          <div className="flex flex-col items-center justify-center py-20 px-10 text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="material-icons-round text-4xl text-primary">construction</span>
            </div>
            <h2 className="text-xl font-bold">Coming Soon</h2>
            <p className="text-sm text-slate-500">
              The {activeTab} section is currently under development. Stay tuned for updates!
            </p>
            <button 
              onClick={() => setActiveTab(AppTab.PROFILE)}
              className="px-6 py-2 bg-primary text-white rounded-full font-medium"
            >
              Back to Profile
            </button>
          </div>
        )}
      </main>

      <BottomNav 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onCreateClick={openCreateModal}
      />

      <CreateModal isOpen={isCreateModalOpen} onClose={closeCreateModal} />

      {/* Decorative desktop elements */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 bg-slate-900 hidden md:block opacity-20 pointer-events-none"></div>
    </div>
  );
};

export default App;

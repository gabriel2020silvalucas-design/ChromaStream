
import React from 'react';
import { VideoItem } from '../types';

interface VideoGridProps {
  videos: VideoItem[];
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos }) => {
  return (
    <section className="flex-1 px-5 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Recent Uploads</h3>
        <span className="text-xs text-primary font-medium cursor-pointer hover:underline">View All</span>
      </div>
      <div className="grid grid-cols-2 gap-4 pb-4">
        {videos.map((video) => (
          <div 
            key={video.id} 
            className="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700/50 group hover:border-primary/30 transition-all"
          >
            <div className="relative aspect-[4/5] bg-slate-800">
              <img 
                alt={video.title} 
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" 
                src={video.thumbnail}
              />
              {video.isNew && (
                <div className="absolute top-2 right-2 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded shadow-sm font-bold">
                  NEW
                </div>
              )}
              {!video.isNew && video.id === '1' && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.8)]"></div>
              )}
              <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-white font-medium flex items-center gap-1">
                <span className="material-icons-round text-[10px]">visibility</span> {video.views}
              </div>
            </div>
            <div className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <img 
                  alt="Avatar" 
                  className="w-5 h-5 rounded-full ring-1 ring-white dark:ring-slate-700" 
                  src={video.authorAvatar}
                />
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">{video.author}</span>
              </div>
              <h4 className="text-sm font-medium line-clamp-1">{video.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VideoGrid;

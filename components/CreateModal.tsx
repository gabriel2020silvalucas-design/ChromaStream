
import React, { useState } from 'react';
import { generateVideoWithVeo, enhancePrompt } from '../services/geminiService';

interface CreateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INSPIRATIONS = [
  "Cyberpunk neon street",
  "Golden hour mountain lake",
  "Futuristic bioluminescent forest",
  "Abstract liquid metal art",
  "Retro synthwave sunset",
  "Cinematic portrait of a robot"
];

const CreateModal: React.FC<CreateModalProps> = ({ isOpen, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [status, setStatus] = useState('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleEnhance = async () => {
    if (!prompt.trim() || isEnhancing) return;
    setIsEnhancing(true);
    try {
      const expanded = await enhancePrompt(prompt);
      setPrompt(expanded);
    } catch (err) {
      console.error(err);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError(null);
    setStatus('Initializing session...');
    
    try {
      setStatus('Prompting Gemini Veo...');
      const url = await generateVideoWithVeo(prompt);
      setVideoUrl(url);
      setIsGenerating(false);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Generation failed. Check your API key.');
      setIsGenerating(false);
    }
  };

  const handleChipClick = (text: string) => {
    setPrompt(text);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-surface-light dark:bg-surface-dark w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700 animate-in slide-in-from-bottom-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Create with AI</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
            <span className="material-icons-round text-slate-500">close</span>
          </button>
        </div>

        {!videoUrl && !isGenerating && (
          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Inspiration</p>
              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
                {INSPIRATIONS.map((text, i) => (
                  <button
                    key={i}
                    onClick={() => handleChipClick(text)}
                    className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs whitespace-nowrap hover:border-primary transition-colors"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <textarea
                className="w-full h-32 p-4 pb-12 rounded-xl bg-slate-50 dark:bg-surface-darker border border-slate-200 dark:border-slate-700 focus:border-primary outline-none resize-none transition-colors text-sm"
                placeholder="Describe your vision..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <button
                onClick={handleEnhance}
                disabled={!prompt.trim() || isEnhancing}
                className={`absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isEnhancing 
                    ? 'bg-slate-200 text-slate-500' 
                    : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                }`}
              >
                <span className={`material-icons-round text-sm ${isEnhancing ? 'animate-spin' : ''}`}>
                  {isEnhancing ? 'sync' : 'auto_fix_high'}
                </span>
                {isEnhancing ? 'Enhancing...' : 'Magic Expand'}
              </button>
            </div>

            {error && (
              <p className="text-xs text-accent bg-accent/10 p-2 rounded-lg">{error}</p>
            )}

            <button
              onClick={handleGenerate}
              className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all"
            >
              <span className="material-icons-round">video_call</span>
              Generate Video
            </button>
          </div>
        )}

        {isGenerating && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
            <div className="relative">
              <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-icons-round text-primary text-3xl animate-pulse">videocam</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold">Generating Magic...</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-[200px] mx-auto">
                {status || 'Veo is crafting your video. This may take a few minutes.'}
              </p>
            </div>
          </div>
        )}

        {videoUrl && (
          <div className="space-y-6">
            <div className="aspect-video rounded-xl overflow-hidden bg-black shadow-inner border border-slate-700">
              <video src={videoUrl} controls autoPlay className="w-full h-full object-contain" />
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setVideoUrl(null)}
                className="flex-1 py-3 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Try Again
              </button>
              <button 
                onClick={onClose}
                className="flex-1 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity"
              >
                Save to Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateModal;

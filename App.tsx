import React, { useState } from 'react';
import { NewsFeed } from './components/NewsFeed';
import { ToolHub } from './components/ToolHub';
import { GlitchButton } from './components/ui/GlitchButton';

const App: React.FC = () => {
  const [view, setView] = useState<'news' | 'tools'>('news');

  return (
    <div className="min-h-screen text-white pb-20 overflow-x-hidden selection:bg-cyber-primary selection:text-black">
      
      {/* Header / Hero */}
      <header className="relative pt-10 pb-16 text-center z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        <h1 className="text-6xl md:text-8xl font-orbitron font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 mb-4 tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
          NEXUS AI
        </h1>
        <p className="text-cyber-primary font-mono text-sm tracking-[0.3em] uppercase opacity-80 mb-8">
          Daily Intelligence Stream // Tool Matrix
        </p>

        <div className="flex justify-center gap-6">
          <GlitchButton 
            isActive={view === 'news'} 
            onClick={() => setView('news')}
          >
            Daily Stream
          </GlitchButton>
          <GlitchButton 
            isActive={view === 'tools'} 
            onClick={() => setView('tools')}
            variant="secondary"
          >
            Tool Matrix
          </GlitchButton>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="container mx-auto px-4 relative z-10">
        <div className="animate-fade-in-up">
          {view === 'news' ? <NewsFeed /> : <ToolHub />}
        </div>
      </main>

      {/* Decorative Background Elements */}
      <div className="fixed top-20 left-10 w-64 h-64 bg-cyber-primary/20 rounded-full blur-[100px] pointer-events-none -z-0"></div>
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-cyber-secondary/20 rounded-full blur-[120px] pointer-events-none -z-0"></div>
    </div>
  );
};

export default App;

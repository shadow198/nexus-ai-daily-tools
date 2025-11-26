import React, { useState } from 'react';
import { AI_TOOLS, CATEGORIES } from '../constants';
import { NavItem } from '../types';
import { CyberCard } from './ui/CyberCard';
import { GlitchButton } from './ui/GlitchButton';
import { recommendTool } from '../services/geminiService';

export const ToolHub: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [recommendation, setRecommendation] = useState<string | null>(null);

  const filteredTools = AI_TOOLS.filter(tool => {
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleMagicSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setRecommendation(null);
    const result = await recommendTool(searchQuery);
    setRecommendation(result);
    setIsSearching(false);
  };

  return (
    <div className="max-w-6xl mx-auto">
      
      {/* Controls */}
      <div className="mb-10 space-y-6">
        
        {/* Search Bar */}
        <div className="relative group max-w-2xl mx-auto">
          <div className="absolute -inset-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleMagicSearch()}
              placeholder="Find a tool or ask AI (e.g., 'I want to make a song')"
              className="block w-full p-4 pl-6 text-sm text-white bg-slate-900 border border-slate-700 rounded-l-lg focus:ring-cyber-primary focus:border-cyber-primary focus:outline-none"
            />
            <button 
              onClick={handleMagicSearch}
              disabled={isSearching}
              className="bg-slate-800 hover:bg-slate-700 text-white px-6 rounded-r-lg border-y border-r border-slate-700 font-orbitron text-xs tracking-widest disabled:opacity-50"
            >
              {isSearching ? 'SCANNING...' : 'MAGIC SEARCH'}
            </button>
          </div>
        </div>

        {/* AI Recommendation Result */}
        {recommendation && (
            <div className="max-w-2xl mx-auto mb-6">
                <div className="bg-cyber-secondary/10 border border-cyber-secondary/30 p-4 rounded text-center">
                    <span className="text-cyber-secondary font-bold mr-2">AI RECOMMENDATION:</span>
                    <span className="text-white">{recommendation}</span>
                    <p className="text-xs text-gray-400 mt-1">Check the list below or search specifically for this tool.</p>
                </div>
            </div>
        )}

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`
                px-4 py-1.5 rounded-full text-xs font-bold font-orbitron uppercase transition-all
                ${activeCategory === cat 
                  ? 'bg-cyber-primary text-black shadow-[0_0_10px_rgba(0,243,255,0.4)]' 
                  : 'bg-slate-800/50 text-gray-400 hover:text-white hover:bg-slate-700 border border-transparent hover:border-slate-500'}
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTools.map((tool) => (
          <CyberCard key={tool.name} className="h-full flex flex-col justify-between group">
            <div>
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-rajdhani font-bold text-white group-hover:text-cyber-primary transition-colors">
                        {tool.name}
                    </h3>
                    <span className="text-[10px] font-mono border border-gray-700 px-1.5 py-0.5 rounded text-gray-400 uppercase">
                        {tool.category}
                    </span>
                </div>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                    {tool.description}
                </p>
            </div>
            <a 
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full text-center py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-xs font-orbitron tracking-widest transition-all"
            >
              LAUNCH_PROTOCOL
            </a>
          </CyberCard>
        ))}
      </div>
      
      {filteredTools.length === 0 && (
        <div className="text-center text-gray-500 py-20 font-mono">
            NO_DATA_FOUND // TRY_NEW_PARAMETERS
        </div>
      )}
    </div>
  );
};

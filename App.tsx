
import React, { useState, useMemo } from 'react';
import { City } from './types';
import { INITIAL_CITIES, ALL_AVAILABLE_CITIES } from './constants';
import ClockCard from './components/ClockCard';
import WorldMapViz from './components/WorldMapViz';

const App: React.FC = () => {
  const [selectedCities, setSelectedCities] = useState<City[]>(INITIAL_CITIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const filteredCities = useMemo(() => {
    if (!searchQuery) return [];
    return ALL_AVAILABLE_CITIES.filter(city => 
      (city.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
       city.country.toLowerCase().includes(searchQuery.toLowerCase())) &&
      !selectedCities.some(sc => sc.id === city.id)
    );
  }, [searchQuery, selectedCities]);

  const addCity = (city: City) => {
    setSelectedCities(prev => [...prev, city]);
    setSearchQuery('');
  };

  const removeCity = (id: string) => {
    setSelectedCities(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-cyan-500/30">
      {/* Hero / Header Section */}
      <div className="relative pt-12 pb-20 px-4 max-w-7xl mx-auto">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        
        <header className="relative z-10 text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 mb-6 shadow-xl shadow-cyan-500/20">
            <i className="fa-solid fa-clock text-white text-3xl"></i>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-4">
            GlobalSync
          </h1>
          <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed">
            Beautifully synchronized world time. Stay connected with global rhythms through dynamic visuals.
          </p>
        </header>

        {/* Search Bar Component */}
        <div className="relative max-w-xl mx-auto mb-16 z-20">
          <div className={`flex items-center glass-dark rounded-2xl p-2 border transition-all duration-300 ${isSearchFocused ? 'border-cyan-500 ring-4 ring-cyan-500/10 shadow-2xl' : 'border-white/10'}`}>
            <i className="fa-solid fa-magnifying-glass ml-4 text-white/30"></i>
            <input 
              type="text" 
              placeholder="Add a city (e.g., Berlin, Singapore...)" 
              className="bg-transparent border-none focus:ring-0 text-white placeholder-white/30 w-full py-3 px-4 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            />
          </div>

          {/* Search Results Dropdown */}
          {filteredCities.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-3 glass-dark border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 animate-in fade-in slide-in-from-top-4">
              {filteredCities.map(city => (
                <button 
                  key={city.id}
                  onClick={() => addCity(city)}
                  className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0"
                >
                  <div className="text-left">
                    <div className="text-white font-bold">{city.name}</div>
                    <div className="text-white/40 text-sm">{city.country}</div>
                  </div>
                  <div className="text-cyan-400 text-xs font-mono">{city.timezone}</div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Visualization Area */}
        <WorldMapViz cities={selectedCities} />

        {/* Dynamic Clock Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {selectedCities.map(city => (
            <ClockCard key={city.id} city={city} onRemove={removeCity} />
          ))}
          
          {/* Add City Placeholder - Focuses search on click */}
          <div 
            onClick={() => document.querySelector('input')?.focus()}
            className="rounded-3xl p-6 border-2 border-dashed border-white/5 flex flex-col items-center justify-center text-white/20 hover:text-white/40 hover:border-white/20 transition-all cursor-pointer min-h-[250px] group"
          >
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-plus text-2xl"></i>
            </div>
            <p className="font-bold uppercase tracking-widest text-xs">Sync more cities</p>
          </div>
        </div>
      </div>

      {/* Persistent Footer */}
      <footer className="mt-20 py-10 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-white/30 text-xs">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <span className="flex items-center gap-1"><i className="fa-solid fa-earth-americas text-cyan-500"></i> Offline-ready clock</span>
            <span className="w-1 h-1 bg-white/10 rounded-full"></span>
            <span>240+ Timezones supported</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Minimalist Design</span>
            <span>v1.2</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

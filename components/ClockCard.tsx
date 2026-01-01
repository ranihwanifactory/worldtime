
import React, { useState, useEffect, useMemo } from 'react';
import { City } from '../types';

interface ClockCardProps {
  city: City;
  onRemove: (id: string) => void;
}

const ClockCard: React.FC<ClockCardProps> = ({ city, onRemove }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = useMemo(() => currentTime.toLocaleTimeString('en-US', {
    timeZone: city.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }), [currentTime, city.timezone]);

  const formattedDate = useMemo(() => currentTime.toLocaleDateString('en-US', {
    timeZone: city.timezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  }), [currentTime, city.timezone]);

  const timeDetails = useMemo(() => {
    const cityTime = new Date(currentTime.toLocaleString('en-US', { timeZone: city.timezone }));
    const localTime = new Date();
    const diffInMs = cityTime.getTime() - localTime.getTime();
    const diffInHours = Math.round(diffInMs / (1000 * 60 * 60));
    
    const hour = cityTime.getHours();
    const isDay = hour >= 6 && hour < 18;
    
    return { diffInHours, isDay };
  }, [currentTime, city.timezone]);

  return (
    <div 
      className={`relative group transition-all duration-500 rounded-3xl p-6 glass border border-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-cyan-500/10 overflow-hidden`}
    >
      <button 
        onClick={() => onRemove(city.id)}
        className="absolute top-4 right-4 text-white/20 hover:text-red-400 transition-colors z-10"
        aria-label="Remove city"
      >
        <i className="fa-solid fa-circle-xmark text-xl"></i>
      </button>

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-bold text-white tracking-tight">{city.name}</h3>
          <p className="text-white/50 text-sm font-medium">{city.country}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${timeDetails.isDay ? 'bg-amber-500/20 text-amber-400' : 'bg-indigo-500/20 text-indigo-400'}`}>
          <i className={`fa-solid ${timeDetails.isDay ? 'fa-sun' : 'fa-moon'} mr-1`}></i>
          {timeDetails.isDay ? 'Day' : 'Night'}
        </div>
      </div>

      <div className="mb-6">
        <div className="text-5xl font-black text-white mono tracking-tighter tabular-nums drop-shadow-lg">
          {formattedTime}
        </div>
        <div className="text-white/40 text-sm mt-1 flex items-center gap-2">
          <span>{formattedDate}</span>
          <span className="w-1 h-1 bg-white/20 rounded-full"></span>
          <span className="font-mono">
            {timeDetails.diffInHours === 0 ? 'Same as local' : `${timeDetails.diffInHours > 0 ? '+' : ''}${timeDetails.diffInHours}h from local`}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 mt-4">
        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
          <div className="flex items-center justify-between text-[10px] text-white/40 uppercase tracking-widest font-bold">
            <span>Coordinates</span>
            <i className="fa-solid fa-location-dot"></i>
          </div>
          <div className="flex gap-4 mt-1 text-xs text-white/70 font-mono">
            <span>LAT: {city.lat.toFixed(2)}</span>
            <span>LNG: {city.lng.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Background Glow Effect */}
      <div className={`absolute -z-10 inset-0 opacity-10 blur-3xl rounded-full transition-all duration-1000 ${timeDetails.isDay ? 'bg-amber-400 group-hover:opacity-20' : 'bg-indigo-500 group-hover:opacity-20'}`}></div>
    </div>
  );
};

export default ClockCard;

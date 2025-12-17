
import React, { useState } from 'react';
import { ATTRACTIONS } from '../constants';
import { Attraction } from '../types';

const Attractions: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'red' | 'nature'>('all');
  const [selected, setSelected] = useState<Attraction | null>(null);

  const filtered = ATTRACTIONS.filter(a => filter === 'all' || a.type === filter);

  return (
    <div className="flex flex-col h-full bg-[#FFF9F2] overflow-y-auto pb-24">
      {/* Interactive Map Header */}
      <div className="relative w-full h-[350px] bg-[#E8F5E9] overflow-hidden">
        {/* Mock Map Image Background */}
        <img 
          src="https://picsum.photos/seed/donglimap/1200/800" 
          className="w-full h-full object-cover opacity-60 grayscale-[20%]"
          alt="Village Map"
        />
        <div className="absolute top-4 left-4 z-10 space-x-2">
           <button 
             onClick={() => setFilter('all')}
             className={`px-4 py-2 clay-button font-bold ${filter === 'all' ? 'bg-[#FF8E8E] text-white' : 'bg-white text-gray-500'}`}
           >全部</button>
           <button 
             onClick={() => setFilter('red')}
             className={`px-4 py-2 clay-button font-bold ${filter === 'red' ? 'bg-[#FF5C5C] text-white' : 'bg-white text-gray-500'}`}
           >红色记忆</button>
           <button 
             onClick={() => setFilter('nature')}
             className={`px-4 py-2 clay-button font-bold ${filter === 'nature' ? 'bg-[#4CAF50] text-white' : 'bg-white text-gray-500'}`}
           >自然风光</button>
        </div>

        {/* Map Markers */}
        {filtered.map(a => (
          <div 
            key={a.id}
            className={`absolute bouncy cursor-pointer group`}
            style={{ left: `${a.coords.x}%`, top: `${a.coords.y}%` }}
            onClick={() => setSelected(a)}
          >
            <div className={`w-6 h-6 rounded-full border-4 border-white shadow-md transform group-hover:scale-125 transition-transform ${a.type === 'red' ? 'bg-red-500' : 'bg-green-500'}`} />
            <div className="hidden group-hover:block absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-2 py-1 rounded-lg text-[10px] whitespace-nowrap shadow-md font-bold">
              {a.name}
            </div>
          </div>
        ))}

        {/* Floating Bubble Card on Selection */}
        {selected && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center p-6 z-20">
            <div className="clay-card p-4 w-full max-w-xs relative bg-white">
              <button onClick={() => setSelected(null)} className="absolute top-2 right-2 text-gray-400">✕</button>
              <img src={selected.image} className="w-full h-32 object-cover rounded-xl mb-3" />
              <h3 className="font-bold text-lg text-gray-800">{selected.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{selected.description}</p>
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-[#FF8E8E] text-white rounded-xl font-bold clay-button text-sm">前往详情</button>
                <button className="flex-1 py-2 bg-blue-400 text-white rounded-xl font-bold clay-button text-sm">唤起导航</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* List View */}
      <div className="p-4 space-y-4">
        <h2 className="text-2xl font-bold text-[#5D4037] flex items-center gap-2">
          <span className="text-3xl">🏞️</span> 推荐景点
        </h2>
        {filtered.map(a => (
          <div key={a.id} className="clay-card flex gap-4 p-3 bg-white">
            <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border-2 border-gray-100">
               <img src={a.image} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col justify-between flex-1">
              <div>
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-gray-800">{a.name}</h4>
                  <div className="flex text-yellow-400 animate-[bounce_3s_infinite]">
                    {[...Array(a.rating)].map((_, i) => <span key={i}>★</span>)}
                  </div>
                </div>
                <p className="text-xs text-gray-400 line-clamp-2 mt-1">{a.description}</p>
              </div>
              <button className="self-end text-xs font-bold text-[#FF8E8E] underline">去了解一下 →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Attractions;


import React, { useState } from 'react';
import { PEOPLE } from '../constants';

const People: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ancestor' | 'celebrity' | 'youth'>('ancestor');

  const categories = {
    ancestor: { label: '革命先辈', sub: '忆往昔岁月，不忘先驱精神', color: 'bg-red-50 text-red-600' },
    celebrity: { label: '名人乡贤', sub: '致富思源，推动家乡建设', color: 'bg-orange-50 text-orange-600' },
    youth: { label: '后辈杰俊', sub: '勤勉自强，共创东里未来', color: 'bg-blue-50 text-blue-600' },
  };

  return (
    <div className="h-full bg-white overflow-y-auto pb-24">
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">东里人物志</h1>
        <p className="text-gray-400 text-sm">记录东里村的骄傲与温情</p>
      </div>

      <div className="flex overflow-x-auto px-4 gap-4 mb-8 no-scrollbar">
        {(Object.entries(categories) as [keyof typeof categories, any][]).map(([key, info]) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex-shrink-0 px-6 py-4 rounded-3xl transition-all ${activeTab === key ? info.color + ' ring-4 ring-current/20 scale-105 shadow-lg' : 'bg-gray-50 text-gray-400'}`}
          >
            <div className="text-xl font-bold">{info.label}</div>
            <div className="text-[10px] opacity-70 mt-1">{info.sub}</div>
          </button>
        ))}
      </div>

      <div className="px-6 space-y-8">
        {PEOPLE.filter(p => p.category === activeTab).map(p => (
          <div key={p.id} className="relative group">
            <div className="absolute inset-0 bg-gray-100 rounded-[3rem] -rotate-2 scale-105 opacity-50 transition-transform group-hover:rotate-0" />
            <div className="relative clay-card bg-white p-4 flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-48 h-64 rounded-2xl overflow-hidden border-4 border-gray-50 shadow-inner">
                <img src={p.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              </div>
              <div className="flex-1 py-2">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-2xl font-bold text-gray-800">{p.name}</h3>
                  <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-xs font-medium">{p.title}</span>
                </div>
                <div className="w-12 h-1 bg-current opacity-20 mb-4" />
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  {p.description}
                </p>
                <button className="mt-6 flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-gray-800 transition-colors">
                  <span>查看详细事迹</span>
                  <span className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded-full">→</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default People;

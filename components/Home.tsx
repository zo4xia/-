
import React from 'react';
import { ViewType } from '../types';

interface HomeProps {
  onNavigate: (view: ViewType) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const modules = [
    { id: ViewType.ATTRACTIONS, title: '景点导览', icon: '📍', color: 'bg-red-400', desc: '红色足迹 & 自然风光', size: 'col-span-2' },
    { id: ViewType.PEOPLE, title: '东里人物志', icon: '👤', color: 'bg-orange-300', desc: '名人乡贤 & 先辈事迹', size: 'col-span-1' },
    { id: ViewType.MEDIA, title: '自媒体官方号', icon: '📺', color: 'bg-pink-300', desc: '最新视频 & 精彩呈现', size: 'col-span-1' },
    { id: ViewType.CHECKIN, title: '打卡活动', icon: '🎁', color: 'bg-yellow-300', desc: '参与互动 赢取好礼', size: 'col-span-2' },
  ];

  return (
    <div className="p-6 h-full flex flex-col space-y-6 overflow-y-auto pb-24">
      <header className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">你好呀, <span className="text-[#FF8E8E]">小东游</span></h2>
          <p className="text-gray-400 text-sm mt-1">今天想去哪里逛逛呢? 哒~</p>
        </div>
        <div className="w-14 h-14 bg-white rounded-2xl clay-card flex items-center justify-center text-2xl">
          🔔
        </div>
      </header>

      {/* Hero Announcement Module */}
      <div className="clay-card bg-gradient-to-r from-[#FF9A9E] to-[#FAD0C4] p-5 text-white flex justify-between items-center">
         <div>
            <span className="px-2 py-1 bg-white/30 rounded-lg text-xs font-bold mb-2 inline-block">动态资讯</span>
            <h3 className="text-xl font-bold leading-tight">东里村秋收节<br/>即将开幕啦!</h3>
         </div>
         <div className="text-5xl animate-bounce">🌾</div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {modules.map(m => (
          <div 
            key={m.id}
            onClick={() => onNavigate(m.id)}
            className={`${m.size} ${m.color} clay-card p-5 cursor-pointer relative overflow-hidden group`}
          >
             <div className="absolute -right-4 -bottom-4 text-7xl opacity-20 group-hover:scale-125 transition-transform duration-500">
               {m.icon}
             </div>
             <div className="relative z-10 flex flex-col h-full">
               <div className="text-3xl mb-3">{m.icon}</div>
               <h4 className="text-white font-bold text-xl drop-shadow-sm">{m.title}</h4>
               <p className="text-white/80 text-[10px] mt-1 mb-4">{m.desc}</p>
               {m.id === ViewType.CHECKIN && (
                 <button 
                   onClick={(e) => {
                     e.stopPropagation();
                     onNavigate(ViewType.CHECKIN);
                   }}
                   className="mt-auto self-start px-4 py-1.5 bg-white text-yellow-600 text-xs font-bold rounded-full shadow-sm hover:scale-105 active:scale-95 transition-transform"
                 >
                   查看全部活动
                 </button>
               )}
             </div>
          </div>
        ))}
      </div>

      {/* Media Feed Preview */}
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="font-bold text-lg text-gray-800">官方号动态</h3>
          <button className="text-xs text-gray-400 font-bold">查看更多</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-48 shrink-0 clay-card overflow-hidden bg-white">
              <div className="h-28 bg-gray-200">
                <img src={`https://picsum.photos/seed/media${i}/300/200`} className="w-full h-full object-cover" />
              </div>
              <div className="p-3">
                <h5 className="font-bold text-sm truncate">东里美景视频第{i}期</h5>
                <div className="flex items-center gap-1 mt-2">
                  <div className="w-4 h-4 bg-pink-100 rounded-full" />
                  <span className="text-[10px] text-gray-400">官方账号</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

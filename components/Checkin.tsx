
import React, { useState } from 'react';
import { CHECKIN_ACTIVITIES } from '../constants';
import { CheckinItem } from '../types';

const Checkin: React.FC = () => {
  const [participated, setParticipated] = useState<Set<string>>(new Set());

  const handleParticipate = (id: string) => {
    setParticipated(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <div className="h-full bg-[#FFF9F2] overflow-y-auto pb-24 p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">打卡活动</h1>
        <p className="text-gray-400 text-sm mt-1">参与东里村趣事，赢取丰厚好礼哒!</p>
      </div>

      <div className="space-y-6">
        {CHECKIN_ACTIVITIES.map((activity: CheckinItem) => (
          <div key={activity.id} className="clay-card bg-white overflow-hidden">
            <div className="relative h-48">
              <img 
                src={activity.image} 
                className={`w-full h-full object-cover ${activity.status === 'ended' ? 'grayscale' : ''}`} 
                alt={activity.title}
              />
              <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white ${activity.status === 'ongoing' ? 'bg-green-500' : 'bg-gray-400'}`}>
                {activity.status === 'ongoing' ? '进行中' : '已结束'}
              </div>
            </div>
            
            <div className="p-5">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{activity.title}</h3>
              
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <span className="text-lg">🎁</span>
                  <span>奖励: <span className="text-[#FF8E8E] font-bold">{activity.reward}</span></span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <span className="text-lg">👥</span>
                  <span>已参与: {activity.participants}人</span>
                </div>
              </div>

              {activity.status === 'ongoing' ? (
                <button 
                  onClick={() => handleParticipate(activity.id)}
                  disabled={participated.has(activity.id)}
                  className={`w-full py-3 rounded-2xl font-bold clay-button transition-all ${
                    participated.has(activity.id) 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                      : 'bg-[#FFD54F] text-yellow-900 hover:scale-[1.02]'
                  }`}
                >
                  {participated.has(activity.id) ? '已参与活动啦' : '立即参与打卡'}
                </button>
              ) : (
                <button 
                  disabled
                  className="w-full py-3 rounded-2xl font-bold bg-gray-100 text-gray-400 cursor-not-allowed"
                >
                  活动已圆满结束
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 clay-card bg-white p-5 border-dashed border-4 border-yellow-200">
        <h4 className="font-bold text-yellow-800 flex items-center gap-2 mb-2">
          <span>📜</span> 打卡说明
        </h4>
        <ul className="text-xs text-yellow-700/70 space-y-1.5 list-disc list-inside">
          <li>到达指定景点位置后，点击“立即参与打卡”即可完成。</li>
          <li>部分活动需要上传精美照片，导游小姐姐会进行审核哦。</li>
          <li>奖励书签、徽章等实物请至村口游客中心领取。</li>
        </ul>
      </div>
    </div>
  );
};

export default Checkin;


import React, { useState } from 'react';
import { ViewType } from './types';
import Intro from './components/Intro';
import Home from './components/Home';
import Attractions from './components/Attractions';
import People from './components/People';
import Checkin from './components/Checkin';
import GeminiGuide from './components/GeminiGuide';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.INTRO);

  const renderView = () => {
    switch (currentView) {
      case ViewType.INTRO:
        return <Intro onFinish={() => setCurrentView(ViewType.HOME)} />;
      case ViewType.HOME:
        return <Home onNavigate={setCurrentView} />;
      case ViewType.ATTRACTIONS:
        return <Attractions />;
      case ViewType.PEOPLE:
        return <People />;
      case ViewType.CHECKIN:
        return <Checkin />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center p-10">
             <div className="text-6xl mb-6">🚧</div>
             <h2 className="text-2xl font-bold text-gray-800">这个模块还在建设中哟</h2>
             <p className="text-gray-400 mt-2">导游小姐姐正在努力施工哒! 哒~</p>
             <button 
               onClick={() => setCurrentView(ViewType.HOME)}
               className="mt-8 px-6 py-3 bg-[#FF8E8E] text-white font-bold rounded-2xl clay-button"
             >返回首页</button>
          </div>
        );
    }
  };

  return (
    <div className="h-screen w-full flex justify-center bg-[#FDF1E8] overflow-hidden">
      {/* Container simulating a mobile view or centered content */}
      <main className="w-full max-w-md h-full relative bg-[#FFF9F2] shadow-2xl overflow-hidden flex flex-col">
        {/* Navigation Bar (Visible in main views) */}
        {currentView !== ViewType.INTRO && (
           <div className="flex-1 overflow-hidden">
              {renderView()}
           </div>
        )}

        {/* Global Intro Overlays */}
        {currentView === ViewType.INTRO && renderView()}

        {/* Persistent Bottom Nav (Visible after Intro) */}
        {currentView !== ViewType.INTRO && (
          <nav className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[85%] bg-white/90 backdrop-blur shadow-xl rounded-[2.5rem] border-4 border-[#F0F0F0] p-2 flex justify-around items-center z-50">
            <button 
              onClick={() => setCurrentView(ViewType.HOME)}
              className={`p-3 rounded-full transition-colors ${currentView === ViewType.HOME ? 'bg-orange-100 text-orange-500' : 'text-gray-400 hover:bg-gray-50'}`}
            >
              🏠
            </button>
            <button 
              onClick={() => setCurrentView(ViewType.ATTRACTIONS)}
              className={`p-3 rounded-full transition-colors ${currentView === ViewType.ATTRACTIONS ? 'bg-red-100 text-red-500' : 'text-gray-400 hover:bg-gray-50'}`}
            >
              📍
            </button>
            <div className="w-12" /> {/* Space for floating guide if needed, or just layout spacer */}
            <button 
              onClick={() => setCurrentView(ViewType.PEOPLE)}
              className={`p-3 rounded-full transition-colors ${currentView === ViewType.PEOPLE ? 'bg-blue-100 text-blue-500' : 'text-gray-400 hover:bg-gray-50'}`}
            >
              📜
            </button>
            <button 
              onClick={() => setCurrentView(ViewType.CHECKIN)}
              className={`p-3 rounded-full transition-colors ${currentView === ViewType.CHECKIN ? 'bg-yellow-100 text-yellow-500' : 'text-gray-400 hover:bg-gray-50'}`}
            >
              🎁
            </button>
          </nav>
        )}

        {/* The Floating Guide Girl - Visible after Intro */}
        {currentView !== ViewType.INTRO && <GeminiGuide />}
      </main>
    </div>
  );
};

export default App;

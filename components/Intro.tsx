
import React, { useEffect } from 'react';

interface IntroProps {
  onFinish: () => void;
}

const Intro: React.FC<IntroProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 bg-[#FFFAF0] flex flex-col items-center justify-center z-[100] overflow-hidden">
      {/* Floral Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-pink-300 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative flex flex-col items-center">
        {/* Floral Ring Circle */}
        <div className="w-64 h-64 md:w-80 md:h-80 relative flex items-center justify-center animate-[spin_10s_linear_infinite]">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-12 h-12 bg-[#FF8E8E] rounded-full"
              style={{
                transform: `rotate(${i * 30}deg) translateY(-140px)`,
                boxShadow: 'inset -4px -4px 8px rgba(0,0,0,0.1)'
              }}
            />
          ))}
          <div className="absolute w-[80%] h-[80%] bg-white rounded-full shadow-inner border-8 border-yellow-100" />
        </div>

        {/* The Guide Girl (Using the image provided as a base reference style) */}
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="animate-[bounce_2s_infinite] transition-all duration-1000 transform scale-125">
             <img 
               src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" 
               alt="Guide Girl" 
               className="hidden" // Just a placeholder logic, using real visual below
             />
             <div className="w-48 h-48 bg-[#FFB6C1] rounded-full border-8 border-white overflow-hidden shadow-xl relative">
                <img 
                  src="https://picsum.photos/seed/cute-guide/400/400" 
                  className="w-full h-full object-cover"
                  alt="Avatar"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-white/80 py-1 text-center font-bold text-[#FF6B6B]">
                  嗨~你好呀!
                </div>
             </div>
           </div>
        </div>

        <div className="mt-48 text-center animate-pulse">
          <h1 className="text-4xl md:text-5xl font-bold text-[#FF6B6B] drop-shadow-sm mb-2">东里村云游记</h1>
          <p className="text-[#A0A0A0] text-lg">正在为你准备温暖的旅程...</p>
        </div>
      </div>
    </div>
  );
};

export default Intro;

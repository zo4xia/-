
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { GUIDE_SYSTEM_INSTRUCTION } from '../constants';

// Manual Base64 functions as per guidelines
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const GeminiGuide: React.FC = () => {
  const [position, setPosition] = useState({ x: window.innerWidth - 100, y: window.innerHeight - 200 });
  const [isDragging, setIsDragging] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef(new Set<AudioBufferSourceNode>());
  const sessionRef = useRef<any>(null);

  const startDragging = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    e.preventDefault();
  };

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      setPosition({ x: clientX - 40, y: clientY - 40 });
    };
    const stopDragging = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', stopDragging);
    window.addEventListener('touchmove', handleMove);
    window.addEventListener('touchend', stopDragging);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', stopDragging);
    };
  }, [isDragging]);

  const handleSpeak = async () => {
    if (isListening) {
      if (sessionRef.current) sessionRef.current.close();
      setIsListening(false);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      
      const ctx = audioContextRef.current;
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setIsListening(true);
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) int16[i] = inputData[i] * 32768;
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000'
              };
              sessionPromise.then(s => s.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message) => {
            if (message.serverContent?.outputTranscription) {
              setTranscript(prev => prev + message.serverContent!.outputTranscription!.text);
            }
            if (message.serverContent?.turnComplete) {
              setTranscript("");
            }
            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const buffer = await decodeAudioData(decode(audioData), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              source.addEventListener('ended', () => sourcesRef.current.delete(source));
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }
          },
          onclose: () => setIsListening(false),
          onerror: (e) => console.error("Guide Error", e),
        },
        config: {
          responseModalities: [Modality.AUDIO],
          systemInstruction: GUIDE_SYSTEM_INSTRUCTION,
          outputAudioTranscription: {},
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error("Failed to start guide", err);
    }
  };

  return (
    <div 
      className="fixed z-[999] touch-none"
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    >
      {/* Speech Bubble */}
      {(isOpen || isListening) && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-48 bg-white p-3 rounded-2xl shadow-xl border-4 border-[#FFB6C1] animate-bounce text-sm font-bold text-gray-700">
          <div className="absolute bottom-[-16px] left-1/2 -translate-x-1/2 border-[8px] border-transparent border-t-white" />
          {isListening ? (transcript || "听着呢...哒!") : "点击我，我来带你逛逛东里村吧!"}
        </div>
      )}

      {/* Avatar Button */}
      <div 
        onMouseDown={startDragging}
        onTouchStart={startDragging}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden cursor-pointer transition-transform hover:scale-110 active:scale-95 bg-pink-100 ${isListening ? 'ring-4 ring-pink-400 animate-pulse' : ''}`}
      >
        <img 
          src="https://picsum.photos/seed/guide-head/150/150" 
          alt="Guide"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Interaction Panel */}
      {isOpen && (
        <div className="absolute bottom-24 right-0 w-64 clay-card p-4 space-y-3">
          <h3 className="text-[#FF6B6B] font-bold text-lg">百事通导游</h3>
          <p className="text-xs text-gray-500">我是东里村的百事通，有什么想问的尽管开口哦!</p>
          <button 
            onClick={handleSpeak}
            className={`w-full py-3 rounded-xl clay-button font-bold text-white transition-colors ${isListening ? 'bg-red-400' : 'bg-[#FF8E8E]'}`}
          >
            {isListening ? "停止对话" : "开始语音对话"}
          </button>
        </div>
      )}
    </div>
  );
};

export default GeminiGuide;

import React, { useState } from 'react';
import { Bot, Sparkles, MessageCircle, X } from 'lucide-react';

interface FloatingRobotMascotProps {
  onOpen: () => void;
}

export const FloatingRobotMascot: React.FC<FloatingRobotMascotProps> = ({ onOpen }) => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col items-start gap-2">
      {/* Interactive Speech Bubble */}
      {showTooltip && (
        <div className="bg-neutral-900 text-white rounded-2xl p-3 shadow-2xl border-2 border-red-600/40 text-xs font-bold max-w-xs flex items-start gap-2 animate-bounce">
          <div className="flex-1 text-right">
            <span className="text-emerald-400 block font-extrabold text-[11px] mb-0.5">
              مساعد قيم الذكي 🤖
            </span>
            <span>جاهز للإجابة عن مواعيد الكورس والتسجيل والأساتذة!</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-neutral-400 hover:text-white p-0.5 rounded"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Mascot Button */}
      <button
        id="floating-robot-btn"
        onClick={onOpen}
        className="group relative flex items-center justify-center w-16 h-16 rounded-3xl bg-neutral-950 text-white shadow-2xl border-2 border-red-600 hover:scale-105 active:scale-95 transition-all duration-200"
        title="اسأل مساعد قيم الذكي"
      >
        {/* Pulse glow background */}
        <span className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-red-600 via-emerald-600 to-red-600 opacity-70 blur-xs group-hover:opacity-100 transition duration-300 animate-pulse pointer-events-none" />

        {/* Robot Icon & Mascot Face */}
        <div className="relative w-full h-full rounded-3xl bg-neutral-950 flex items-center justify-center overflow-hidden">
          <Bot className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition-transform" />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-red-600 border border-white" />
        </div>
      </button>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  ArrowLeft,
  Volume2,
  Bot,
  Sparkles,
  Award,
  BookOpen,
  Scale,
  Building2,
  Users
} from 'lucide-react';
import { CenterInfo } from '../types';

interface HeroSectionProps {
  centerInfo: CenterInfo;
  onOpenRegister: (programId?: string) => void;
  onNavigate: (sectionId: string) => void;
  onOpenSmartAssistant: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  centerInfo,
  onOpenRegister,
  onNavigate,
  onOpenSmartAssistant,
}) => {
  // Target date for Intensive Course: August 20, 2026
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('2026-08-20T08:00:00');

    const updateTimer = () => {
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden bg-neutral-950 text-white pt-8 pb-16 lg:py-20 border-b border-neutral-800">
      {/* Background Subtle Geometric Pattern & Glows */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-600 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy (Left in LTR / Right in RTL) */}
          <div className="lg:col-span-7 text-right space-y-6">
            
            {/* Breaking Announcement Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-500/50 text-red-300 text-xs sm:text-sm font-bold shadow-inner">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>بشرى سارة للجالسين لامتحانات تنظيم مهنة القانون والمعادلة</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                كورس مكثف لمدة <span className="text-red-500 underline decoration-red-500/40 underline-offset-8">أسبوعين</span>
                <br />
                مع نخبة من الأساتذة المتخصصين
              </h1>
              <p className="text-base sm:text-xl text-neutral-300 font-medium max-w-2xl leading-relaxed">
                {centerInfo.name} يقدّم لك برنامج الإعداد القانوني الأقوى والأشمل بالسودان، مع شرح مركز لكافة القوانين، وتلخيصات ذهبية، وحل امتحانات السنوات السابقة.
              </p>
            </div>

            {/* Key Schedule Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="bg-neutral-900/90 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400 font-semibold">تاريخ الكورس المكثف</div>
                  <div className="text-sm font-black text-white">20 أغسطس 2026 – 5 سبتمبر 2026</div>
                </div>
              </div>

              <div className="bg-neutral-900/90 border border-neutral-800 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-neutral-400 font-semibold">مواعيد المحاضرات اليومية</div>
                  <div className="text-sm font-black text-white">8:00 صباحاً – 2:00 ظهراً</div>
                </div>
              </div>
            </div>

            {/* CTAs Button Row */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                id="hero-register-primary-btn"
                onClick={() => onOpenRegister('intensive-course')}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-base font-black text-white bg-red-600 hover:bg-red-700 active:scale-95 transition-all shadow-xl shadow-red-600/30 hover:shadow-red-600/50"
              >
                <span>سجل الآن في الكورس المكثف</span>
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                id="hero-voice-studio-btn"
                onClick={() => onNavigate('voice-ad')}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-2xl text-sm font-bold text-neutral-100 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 active:scale-95 transition-all"
              >
                <Volume2 className="w-5 h-5 text-emerald-400" />
                <span>الإعلان الصوتي الحماسي</span>
              </button>

              <button
                id="hero-assistant-quick-btn"
                onClick={onOpenSmartAssistant}
                className="inline-flex items-center justify-center gap-2 px-4 py-4 rounded-2xl text-sm font-bold text-neutral-300 hover:text-white bg-neutral-900/60 hover:bg-neutral-800 border border-neutral-800 transition-all"
              >
                <Bot className="w-5 h-5 text-red-400" />
                <span>اسأل المساعد الذكي</span>
              </button>
            </div>

            {/* Quick Guarantees / Features check list */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-neutral-300 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                مذكرات وتلخيصات مطبوعة مجاناً
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                حل وتفكيك امتحانات سابقة
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                قاعات مكيفة ومجهزة بالكامل
              </span>
            </div>

          </div>

          {/* Right Highlight Card with Countdown & Features */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Live Countdown Card */}
            <div className="bg-gradient-to-b from-neutral-900 to-neutral-950 border-2 border-red-600/40 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-red-600/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
                    العد التنازلي لانطلاق الكورس المكثف
                  </span>
                </div>
                <span className="text-xs font-bold text-neutral-400">20 أغسطس 2026</span>
              </div>

              {/* Countdown Numbers Grid */}
              <div className="grid grid-cols-4 gap-2 text-center mb-6">
                <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-3">
                  <div className="text-2xl sm:text-3xl font-black text-white font-mono">{timeLeft.days}</div>
                  <div className="text-[11px] font-bold text-neutral-400 mt-1">يوم</div>
                </div>
                <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-3">
                  <div className="text-2xl sm:text-3xl font-black text-white font-mono">{timeLeft.hours}</div>
                  <div className="text-[11px] font-bold text-neutral-400 mt-1">ساعة</div>
                </div>
                <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-3">
                  <div className="text-2xl sm:text-3xl font-black text-white font-mono">{timeLeft.minutes}</div>
                  <div className="text-[11px] font-bold text-neutral-400 mt-1">دقيقة</div>
                </div>
                <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-3">
                  <div className="text-2xl sm:text-3xl font-black text-red-500 font-mono">{timeLeft.seconds}</div>
                  <div className="text-[11px] font-bold text-neutral-400 mt-1">ثانية</div>
                </div>
              </div>

              {/* Summary Cards Inside Hero */}
              <div className="space-y-2.5">
                <div className="flex items-start gap-3 bg-neutral-950/70 border border-neutral-800/80 rounded-xl p-3">
                  <Scale className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">تأهيل متكامل لمهنة القانون والمعادلة</h4>
                    <p className="text-[11px] text-neutral-400 leading-snug">
                      منهجية دقيقة تغطي الجنائي، المدني، المعاملات، الإجراءات، المواريث، وقوانين الشركات.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-neutral-950/70 border border-neutral-800/80 rounded-xl p-3">
                  <Users className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">نخبة كبار الأساتذة والمستشارين</h4>
                    <p className="text-[11px] text-neutral-400 leading-snug">
                      محاضرون من أصحاب الباع الطويل في التدريس والتقاضي وصياغة اللوائح بالسودان.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-neutral-950/70 border border-neutral-800/80 rounded-xl p-3">
                  <Building2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-white">مقر متميز في الخرطوم عد حسين</h4>
                    <p className="text-[11px] text-neutral-400 leading-snug">
                      محطة الصهريج، شارع مستشفى بشائر، جوار مركز MTN.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Call */}
              <div className="mt-5 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs">
                <span className="text-neutral-400 font-medium">للاستفسار والحجز الفوري:</span>
                <a
                  href="tel:0127472950"
                  className="font-mono font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  0127472950
                </a>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

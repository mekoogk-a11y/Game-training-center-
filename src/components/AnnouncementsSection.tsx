import React from 'react';
import { Bell, Sparkles, Calendar, ArrowLeft, Megaphone } from 'lucide-react';
import { AnnouncementItem } from '../types';

interface AnnouncementsSectionProps {
  announcements: AnnouncementItem[];
  onOpenRegister: () => void;
}

export const AnnouncementsSection: React.FC<AnnouncementsSectionProps> = ({
  announcements,
  onOpenRegister,
}) => {
  return (
    <section id="announcements" className="py-16 sm:py-20 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12">
          <div className="space-y-2 text-center md:text-right">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold border border-red-200">
              <Megaphone className="w-3.5 h-3.5" />
              <span>الأخبار والإعلانات الرسمية</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-950 tracking-tight">
              أحدث إعلانات مركز قيم للتدريب
            </h2>
          </div>

          <button
            onClick={onOpenRegister}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors"
          >
            <span>حجز مقعد فوري</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Announcements Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              id={`announcement-${ann.id}`}
              className={`rounded-3xl p-6 space-y-4 flex flex-col justify-between transition-all duration-200 ${
                ann.isImportant
                  ? 'bg-neutral-950 text-white border-2 border-red-600 shadow-xl'
                  : 'bg-white text-neutral-900 border border-neutral-200 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-black px-3 py-0.5 rounded-full ${
                      ann.isImportant
                        ? 'bg-red-600 text-white'
                        : 'bg-neutral-100 text-neutral-800 border border-neutral-200'
                    }`}
                  >
                    {ann.badge}
                  </span>

                  <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{ann.date}</span>
                  </div>
                </div>

                <h3
                  className={`text-lg font-black leading-snug ${
                    ann.isImportant ? 'text-white' : 'text-neutral-950'
                  }`}
                >
                  {ann.title}
                </h3>

                {ann.subtitle && (
                  <p
                    className={`text-xs font-bold ${
                      ann.isImportant ? 'text-emerald-400' : 'text-red-600'
                    }`}
                  >
                    {ann.subtitle}
                  </p>
                )}

                <p
                  className={`text-xs leading-relaxed font-medium ${
                    ann.isImportant ? 'text-neutral-300' : 'text-neutral-600'
                  }`}
                >
                  {ann.content}
                </p>
              </div>

              <div className="pt-2 border-t border-neutral-200/20">
                <button
                  onClick={onOpenRegister}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-black transition-colors flex items-center justify-center gap-1.5 ${
                    ann.isImportant
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                  }`}
                >
                  <span>التسجيل في هذا الإعلان</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

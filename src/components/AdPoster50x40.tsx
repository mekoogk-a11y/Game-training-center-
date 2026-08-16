import React, { useRef } from 'react';
import {
  Printer,
  Download,
  Share2,
  Sparkles,
  Phone,
  MapPin,
  Calendar,
  Clock,
  GraduationCap,
  Scale,
  Award,
  CheckCircle2
} from 'lucide-react';
import { CenterInfo } from '../types';

interface AdPoster50x40Props {
  centerInfo: CenterInfo;
  onOpenRegister: () => void;
}

export const AdPoster50x40: React.FC<AdPoster50x40Props> = ({
  centerInfo,
  onOpenRegister,
}) => {
  const posterRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('تم نسخ رابط البوستر الإعلاني بنجاح.');
  };

  return (
    <section id="ad-poster" className="py-16 sm:py-24 bg-neutral-900 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title & Tools */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="space-y-2 text-center md:text-right">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>التصميم الإعلاني الرسمي المعتمد (مقاس 50 × 40)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              البوستر الإعلاني لمركز قيم
            </h2>
            <p className="text-sm text-neutral-400 font-medium">
              تصميم احترافي عالي الدقة وجاهز للطباعة والنشر بالألوان الرسمية (الأخضر + الأحمر + الأسود + الأبيض).
            </p>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              id="poster-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-neutral-100 text-neutral-950 font-black text-xs sm:text-sm shadow-md transition-all active:scale-95"
            >
              <Printer className="w-4 h-4 text-red-600" />
              <span>طباعة البوستر (Print)</span>
            </button>

            <button
              id="poster-share-btn"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-bold text-xs sm:text-sm border border-neutral-700 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>مشاركة الرابط</span>
            </button>

            <button
              id="poster-register-btn"
              onClick={onOpenRegister}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm shadow-md shadow-red-600/30 transition-all"
            >
              <span>سجل الآن</span>
            </button>
          </div>
        </div>

        {/* The 50x40 Ad Poster Container (Aspect Ratio: 5/4) */}
        <div className="flex justify-center">
          <div
            id="printable-poster"
            ref={posterRef}
            className="w-full max-w-4xl bg-white text-neutral-950 rounded-3xl p-6 sm:p-10 border-4 border-red-600 shadow-2xl relative overflow-hidden space-y-6 select-none"
            style={{
              boxShadow: '0 25px 50px -12px rgba(220, 38, 38, 0.25)',
            }}
          >
            {/* Top Accent Frame in Sudanese Colors */}
            <div className="h-3.5 w-full bg-gradient-to-r from-emerald-600 via-red-600 to-neutral-950 rounded-full mb-2" />

            {/* Poster Header */}
            <div className="text-center space-y-3 pb-2 border-b-2 border-neutral-100">
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-neutral-950 text-white flex items-center justify-center shadow-md">
                  <Scale className="w-7 h-7 text-red-500" />
                </div>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-neutral-950 tracking-tight">
                  مركز قيم للتدريب المتقدم
                </h1>
              </div>

              <div className="inline-block bg-red-600 text-white font-black text-sm sm:text-lg px-6 py-1.5 rounded-full shadow-md">
                نحو تأهيل قانوني احترافي
              </div>
            </div>

            {/* Big Announcement Subheading */}
            <div className="text-center space-y-2 bg-emerald-50 border-2 border-emerald-500/40 rounded-2xl p-4 sm:p-5">
              <div className="text-2xl sm:text-3xl font-black text-red-600 tracking-wide animate-pulse">
                بــــشــــرى ســـــارة
              </div>
              <div className="text-lg sm:text-2xl font-black text-neutral-900">
                للجالسين لامتحانات تنظيم مهنة القانون والمعادلة
              </div>
            </div>

            {/* Structured Course Cards in Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* 1. الكورس المكثف */}
              <div className="bg-red-50/80 border-2 border-red-600 rounded-2xl p-5 space-y-3 relative flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="bg-red-600 text-white font-black text-xs px-2.5 py-0.5 rounded-md inline-block">
                    الكورس المكثف
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-neutral-950">
                    كورس مكثف (أسبوعين)
                  </h3>
                  <div className="space-y-1.5 text-xs text-neutral-800 font-semibold">
                    <div className="flex items-center gap-1.5 text-red-700 font-bold">
                      <Calendar className="w-4 h-4" />
                      <span>20 أغسطس 2026 – 5 سبتمبر 2026</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-900 font-bold">
                      <Clock className="w-4 h-4 text-emerald-700" />
                      <span>8 صباحاً – 2 ظهراً</span>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-neutral-600 font-medium border-t border-red-200 pt-2">
                  تغطية شاملة وتلخيصات ذهبية وحل امتحانات سابقة.
                </p>
              </div>

              {/* 2. الكورس العادي */}
              <div className="bg-neutral-50 border-2 border-neutral-900 rounded-2xl p-5 space-y-3 relative flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="bg-neutral-900 text-white font-black text-xs px-2.5 py-0.5 rounded-md inline-block">
                    الكورس العادي
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-neutral-950">
                    الكورس العادي الشامل
                  </h3>
                  <div className="space-y-1.5 text-xs text-neutral-800 font-semibold">
                    <div className="flex items-center gap-1.5 text-neutral-900 font-bold">
                      <Calendar className="w-4 h-4 text-red-600" />
                      <span>25 أغسطس 2026 – 15 سبتمبر 2026</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-700">
                      <Clock className="w-4 h-4 text-neutral-500" />
                      <span>جلسات مسائية هادئة</span>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-neutral-600 font-medium border-t border-neutral-200 pt-2">
                  شرح متأنٍ لكافة القوانين والمناهج بالتفصيل.
                </p>
              </div>

              {/* 3. ورش العمل */}
              <div className="bg-emerald-50/80 border-2 border-emerald-600 rounded-2xl p-5 space-y-3 relative flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="bg-emerald-700 text-white font-black text-xs px-2.5 py-0.5 rounded-md inline-block">
                    ورش العمل
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-neutral-950">
                    ورش العمل التطبيقية
                  </h3>
                  <div className="space-y-1.5 text-xs text-neutral-800 font-semibold">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <Calendar className="w-4 h-4" />
                      <span>تبدأ 18 سبتمبر 2026</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-700">
                      <Clock className="w-4 h-4 text-neutral-500" />
                      <span>وتستمر حتى نهاية الامتحانات</span>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-neutral-600 font-medium border-t border-emerald-200 pt-2">
                  تطبيقات عملية، صياغة عرائض، ومحاكاة للامتحان.
                </p>
              </div>

            </div>

            {/* Professors Banner Line */}
            <div className="text-center bg-neutral-950 text-white py-3 px-4 rounded-xl font-black text-sm sm:text-base flex items-center justify-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>مع نخبة من الأساتذة المتخصصين في هذا المجال</span>
            </div>

            {/* Poster Footer: Location & Contact Numbers */}
            <div className="bg-neutral-100 rounded-2xl p-5 border border-neutral-300 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              
              {/* Location */}
              <div className="space-y-1 text-right">
                <div className="flex items-center gap-1.5 text-xs font-black text-red-600">
                  <MapPin className="w-4 h-4 text-red-600" />
                  <span>مــوقــعــنــا:</span>
                </div>
                <p className="text-xs sm:text-sm font-extrabold text-neutral-900 leading-snug">
                  {centerInfo.address.fullAddress}
                </p>
              </div>

              {/* Contacts */}
              <div className="space-y-1 text-right md:text-left">
                <div className="flex items-center md:justify-end gap-1.5 text-xs font-black text-emerald-700">
                  <Phone className="w-4 h-4 text-emerald-700" />
                  <span>للتواصل والحجز الفوري:</span>
                </div>
                <div className="flex flex-wrap md:justify-end items-center gap-3 font-mono font-black text-sm sm:text-base text-neutral-950">
                  {centerInfo.phones.map((phone, pIdx) => (
                    <span key={pIdx} className="bg-white px-2 py-0.5 rounded-md border border-neutral-300">
                      {phone}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Poster Rights and Designer Signature */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 px-2 text-xs font-bold text-neutral-700 border-t border-neutral-300">
              <span className="text-neutral-900 bg-neutral-200/80 px-2.5 py-1 rounded-md">
                تصميم كمال جعفر
              </span>
              <span className="text-neutral-800">
                جميع الحقوق محفوظة لمركز قيم إدارة أستاذ مصطفى © 2026
              </span>
            </div>

            {/* Bottom Color Bar */}
            <div className="h-2 w-full bg-gradient-to-r from-neutral-950 via-red-600 to-emerald-600 rounded-full" />

          </div>
        </div>

      </div>
    </section>
  );
};

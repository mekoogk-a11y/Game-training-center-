import React from 'react';
import {
  Scale,
  MapPin,
  Phone,
  Mail,
  Heart,
  ShieldCheck,
  Award,
  Lock,
  ArrowUp
} from 'lucide-react';
import { CenterInfo } from '../types';

interface FooterProps {
  centerInfo: CenterInfo;
  onOpenRegister: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  centerInfo,
  onOpenRegister,
  onOpenAdmin,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-800">
      {/* Top Banner Accent in Sudanese Red, Emerald, Black */}
      <div className="h-1.5 w-full bg-gradient-to-r from-red-600 via-emerald-600 to-red-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Col (5 cols) */}
          <div className="lg:col-span-5 space-y-5 text-right">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/30">
                <Scale className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-tight">
                  {centerInfo.name}
                </h3>
                <p className="text-xs text-red-500 font-bold">
                  {centerInfo.tagline}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-neutral-400 font-medium leading-relaxed max-w-md">
              الصرح التدريبي القانوني الرائد في السودان لإعداد وتأهيل خريجي كليات القانون لاجتياز امتحانات تنظيم مهنة القانون والمعادلة بنجاح وتفوق، بإشراف نخبة من كبار الأساتذة والمستشارين.
            </p>

            <div className="pt-1 flex items-center gap-3">
              <button
                onClick={onOpenRegister}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black transition-colors shadow-md shadow-red-600/20"
              >
                سجل مقعدك الآن
              </button>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4 text-right">
            <h4 className="text-sm font-black text-white border-r-2 border-red-600 pr-2">
              روابط سريعة
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-semibold">
              <li>
                <a href="#hero" className="hover:text-red-400 transition-colors">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-red-400 transition-colors">
                  البرامج والدورات التدريبية
                </a>
              </li>
              <li>
                <a href="#professors" className="hover:text-red-400 transition-colors">
                  الهيئة التدريسية والأكاديمية
                </a>
              </li>
              <li>
                <a href="#ad-poster" className="hover:text-red-400 transition-colors">
                  البوستر الإعلاني 50×40 (طباعة)
                </a>
              </li>
              <li>
                <a href="#voice-ad" className="hover:text-red-400 transition-colors">
                  الاستديو الصوتي الإعلاني
                </a>
              </li>
              <li>
                <a href="#location-contact" className="hover:text-red-400 transition-colors">
                  الموقع وأرقام التواصل
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-red-400 transition-colors">
                  الأسئلة الشائعة
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-4 text-right">
            <h4 className="text-sm font-black text-white border-r-2 border-emerald-500 pr-2">
              معلومات المقر والتواصل
            </h4>

            <div className="space-y-3 text-xs text-neutral-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {centerInfo.address.fullAddress}
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1 font-mono font-bold" dir="ltr">
                  {centerInfo.phones.map((p, idx) => (
                    <div key={idx}>{p}</div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono">{centerInfo.email}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Admin Trigger Bar */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-400 text-center md:text-right">
          <div className="space-y-1">
            <p className="font-bold text-white text-sm sm:text-base tracking-wide">
              تصميم كمال جعفر. جميع الحقوق محفوظة لمركز قيم إدارة أستاذ مصطفى
            </p>
            <p className="text-neutral-500 text-xs">
              © 2026 {centerInfo.name} • الخرطوم – عد حسين
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              id="footer-admin-login-btn"
              onClick={onOpenAdmin}
              className="hover:text-neutral-300 transition-colors flex items-center gap-1.5 text-xs bg-neutral-900 hover:bg-neutral-800 px-3.5 py-2 rounded-xl border border-neutral-800"
            >
              <Lock className="w-3.5 h-3.5 text-red-500" />
              <span>لوحة تحكم الإدارة</span>
            </button>

            <button
              id="btn-scroll-to-top"
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors border border-neutral-800"
              title="العودة لأعلى الصفحة"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

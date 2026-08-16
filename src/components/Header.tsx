import React, { useState } from 'react';
import {
  GraduationCap,
  Menu,
  X,
  Phone,
  Bot,
  Volume2,
  FileText,
  MapPin,
  HelpCircle,
  Users,
  Sparkles,
  ShieldCheck,
  LayoutDashboard
} from 'lucide-react';
import { CenterInfo } from '../types';

interface HeaderProps {
  centerInfo: CenterInfo;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenRegister: (programId?: string) => void;
  onOpenSmartAssistant: () => void;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  centerInfo,
  activeSection,
  onNavigate,
  onOpenRegister,
  onOpenSmartAssistant,
  onOpenAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'الرئيسية' },
    { id: 'programs', label: 'البرامج التدريبية', icon: GraduationCap },
    { id: 'professors', label: 'الأساتذة', icon: Users },
    { id: 'ad-poster', label: 'البوست الإعلاني', icon: FileText, badge: '50×40' },
    { id: 'voice-ad', label: 'الصوت الإعلاني', icon: Volume2, highlight: true },
    { id: 'about', label: 'من نحن', icon: ShieldCheck },
    { id: 'location-contact', label: 'الموقع والتواصل', icon: MapPin },
    { id: 'faq', label: 'الأسئلة الشائعة', icon: HelpCircle },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-neutral-900 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-red-600 text-white font-bold px-2 py-0.5 rounded-full text-[11px] animate-pulse">
              <Sparkles className="w-3 h-3" />
              بشرى سارة 2026
            </span>
            <span className="text-neutral-200 font-medium">
              فتح باب التسجيل للكورس المكثف والعادي لامتحانات المعادلة وتنظيم مهنة القانون
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-neutral-300">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              الخرطوم – عد حسين – محطة الصهريج
            </span>
            <a
              href="tel:0127472950"
              className="flex items-center gap-1 text-white hover:text-red-400 transition-colors font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-red-500" />
              0127472950
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <div
            id="brand-logo"
            onClick={() => handleLinkClick('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 via-red-700 to-neutral-950 flex items-center justify-center text-white shadow-md shadow-red-600/20 group-hover:scale-105 transition-transform border border-red-500/30">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black text-neutral-950 tracking-tight">
                  {centerInfo.name}
                </span>
                <span className="hidden sm:inline-block bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded-md border border-emerald-300">
                  معتمد
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-red-600 flex items-center gap-1">
                <span>{centerInfo.tagline}</span>
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`relative px-3 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 ${
                  activeSection === item.id
                    ? 'text-red-600 bg-red-50'
                    : 'text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100'
                } ${item.highlight ? 'text-emerald-700 bg-emerald-50/80 hover:bg-emerald-100' : ''}`}
              >
                {item.icon && <item.icon className="w-4 h-4 opacity-80" />}
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] bg-red-600 text-white font-mono px-1.5 py-0.2 rounded-full">
                    {item.badge}
                  </span>
                )}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-red-600 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Header Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Voice Ad Quick Pill */}
            <button
              id="header-voice-btn"
              onClick={() => handleLinkClick('voice-ad')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-neutral-800 bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 transition-colors"
              title="استمع للإعلان الصوتي الحماسي بالعامية السودانية"
            >
              <Volume2 className="w-4 h-4 text-red-600 animate-bounce" />
              <span>الصوت الإعلاني</span>
            </button>

            {/* Smart Assistant Button */}
            <button
              id="header-assistant-btn"
              onClick={onOpenSmartAssistant}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-neutral-900 hover:bg-neutral-800 transition-colors shadow-xs border border-neutral-700"
            >
              <Bot className="w-4 h-4 text-emerald-400" />
              <span>اسأل المساعد الذكي</span>
            </button>

            {/* Register CTA */}
            <button
              id="header-register-btn"
              onClick={() => onOpenRegister()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-red-600 hover:bg-red-700 transition-all shadow-md shadow-red-600/25 hover:shadow-lg hover:shadow-red-600/30 transform hover:-translate-y-0.5"
            >
              <span>التسجيل الآن</span>
            </button>

            {/* Admin Dashboard Entry */}
            <button
              id="header-admin-btn"
              onClick={onOpenAdmin}
              className="p-2.5 rounded-xl text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors border border-neutral-200"
              title="لوحة تحكم الإدارة"
            >
              <LayoutDashboard className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu hamburger button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              id="mobile-register-mini-btn"
              onClick={() => onOpenRegister()}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-red-600"
            >
              سجل الآن
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-neutral-200 px-4 pt-2 pb-6 space-y-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => handleLinkClick(item.id)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-bold text-right ${
                  activeSection === item.id
                    ? 'bg-red-50 text-red-600 font-extrabold'
                    : 'text-neutral-700 bg-neutral-50 hover:bg-neutral-100'
                }`}
              >
                {item.icon && <item.icon className="w-4 h-4 text-neutral-500" />}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-neutral-100 flex flex-col gap-2">
            <button
              id="mobile-assistant-trigger"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSmartAssistant();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm bg-neutral-900 text-white"
            >
              <Bot className="w-4 h-4 text-emerald-400" />
              <span>مساعد قيم الذكي (استفسارات فورية)</span>
            </button>

            <button
              id="mobile-admin-trigger"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl font-semibold text-xs bg-neutral-100 text-neutral-800"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>دخول لوحة تحكم الإدارة</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

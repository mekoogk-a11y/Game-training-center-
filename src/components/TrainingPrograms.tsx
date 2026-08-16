import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  BookOpen,
  ArrowLeft,
  Flame,
  Award,
  FileCheck2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { TrainingProgram } from '../types';

interface TrainingProgramsProps {
  programs: TrainingProgram[];
  onOpenRegister: (programId: string) => void;
}

export const TrainingPrograms: React.FC<TrainingProgramsProps> = ({
  programs,
  onOpenRegister,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [expandedSyllabus, setExpandedSyllabus] = useState<Record<string, boolean>>({});

  const filterTabs = [
    { id: 'all', label: 'جميع البرامج' },
    { id: 'intensive', label: 'الكورس المكثف' },
    { id: 'regular', label: 'الكورس العادي' },
    { id: 'workshop', label: 'ورش العمل' },
    { id: 'advanced', label: 'التدريب المتقدم' },
    { id: 'revision', label: 'المراجعة والاستعداد' },
  ];

  const filteredPrograms =
    selectedFilter === 'all'
      ? programs
      : programs.filter((p) => p.category === selectedFilter);

  const toggleSyllabus = (id: string) => {
    setExpandedSyllabus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="programs" className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 border border-red-200 text-red-700 text-xs font-bold">
            <Flame className="w-3.5 h-3.5 text-red-600" />
            <span>برامجنا التدريبية المتخصصة لعام 2026</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight">
            برامج تدريبية وتأهيلية رائدة
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-medium">
            صُممت بعناية فائقة لتغطي كافة متطلبات امتحانات تنظيم مهنة القانون والمعادلة، مع خيارات مرنة في التوقيت والمنهجية.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                id={`filter-${tab.id}`}
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  selectedFilter === tab.id
                    ? 'bg-neutral-950 text-white shadow-md'
                    : 'bg-white text-neutral-700 hover:bg-neutral-200 border border-neutral-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {filteredPrograms.map((program) => {
            const isFeatured = program.isFeatured;
            const isExpanded = Boolean(expandedSyllabus[program.id]);

            return (
              <div
                key={program.id}
                id={`program-card-${program.id}`}
                className={`bg-white rounded-3xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${
                  isFeatured
                    ? 'border-2 border-red-600 shadow-xl ring-4 ring-red-600/10'
                    : 'border border-neutral-200 hover:border-neutral-400 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Highlight Badge */}
                {program.badge && (
                  <div className="absolute top-4 left-4 z-10">
                    <span
                      className={`text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                        program.badgeColor === 'red'
                          ? 'bg-red-600 text-white shadow-sm'
                          : program.badgeColor === 'green'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-neutral-900 text-white'
                      }`}
                    >
                      {program.badge}
                    </span>
                  </div>
                )}

                {/* Card Header & Content */}
                <div className="p-6 sm:p-8 space-y-5">
                  <div className="space-y-2">
                    <span className="text-xs font-black text-red-600 uppercase tracking-widest block">
                      {program.categoryLabel}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-neutral-950 leading-snug">
                      {program.title}
                    </h3>
                  </div>

                  <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                    {program.description}
                  </p>

                  {/* Program Schedule Details Box */}
                  <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-200/80 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-neutral-600 font-bold">
                        <Calendar className="w-4 h-4 text-red-600" />
                        التاريخ:
                      </span>
                      <span className="font-extrabold text-neutral-950 font-mono">
                        {program.startDate} {program.endDate ? `– ${program.endDate}` : ''}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-neutral-600 font-bold">
                        <Clock className="w-4 h-4 text-emerald-600" />
                        المواعيد:
                      </span>
                      <span className="font-extrabold text-neutral-950 font-mono">
                        {program.timing}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-neutral-600 font-bold">
                        <Award className="w-4 h-4 text-neutral-700" />
                        المدة:
                      </span>
                      <span className="font-extrabold text-neutral-950">
                        {program.duration}
                      </span>
                    </div>
                  </div>

                  {/* Program Features List */}
                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-bold text-neutral-900">أبرز مميزات البرنامج:</div>
                    <ul className="space-y-2 text-xs text-neutral-700">
                      {program.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Collapsible Syllabus View */}
                  {program.syllabus && program.syllabus.length > 0 && (
                    <div className="pt-2 border-t border-neutral-100">
                      <button
                        type="button"
                        onClick={() => toggleSyllabus(program.id)}
                        className="w-full flex items-center justify-between text-xs font-bold text-neutral-800 hover:text-red-600 transition-colors py-1.5"
                      >
                        <span className="flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-red-600" />
                          {isExpanded ? 'إخفاء محاور المنهج' : 'عرض محاور المنهج والمواد'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="mt-2 bg-neutral-100/70 rounded-xl p-3 space-y-1.5 text-xs text-neutral-700 animate-fadeIn">
                          {program.syllabus.map((item, sIdx) => (
                            <div key={sIdx} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Footer / Action */}
                <div className="p-6 sm:p-8 pt-0">
                  <button
                    id={`btn-register-${program.id}`}
                    onClick={() => onOpenRegister(program.id)}
                    className={`w-full py-3.5 px-6 rounded-2xl text-sm font-extrabold transition-all flex items-center justify-center gap-2 active:scale-98 ${
                      isFeatured
                        ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 hover:shadow-red-600/50'
                        : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                    }`}
                  >
                    <span>سجل الآن في هذا البرنامج</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-16 bg-neutral-900 text-white rounded-3xl p-8 sm:p-10 border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-right">
            <div className="inline-flex items-center gap-2 text-emerald-400 font-bold text-xs">
              <FileCheck2 className="w-4 h-4" />
              <span>المقاعد محدودة لضمان التركيز والمتابعة الفردية</span>
            </div>
            <h3 className="text-2xl font-black text-white">
              جاهز للتفوق في امتحانات تنظيم مهنة القانون والمعادلة؟
            </h3>
            <p className="text-sm text-neutral-300 max-w-xl">
              احجز مقعدك الآن واستفد من الخصم التشجيعي واستلم حقيبتك التدريبية فور اكتمال التسجيل.
            </p>
          </div>

          <button
            id="programs-bottom-cta"
            onClick={() => onOpenRegister('intensive-course')}
            className="shrink-0 px-8 py-4 rounded-2xl font-black text-base bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 transition-all transform hover:-translate-y-0.5"
          >
            سجل مقعدك الآن
          </button>
        </div>

      </div>
    </section>
  );
};

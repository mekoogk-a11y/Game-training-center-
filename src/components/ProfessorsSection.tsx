import React from 'react';
import {
  Scale,
  Gavel,
  BookOpen,
  Award,
  ShieldCheck,
  Briefcase,
  Users,
  GraduationCap,
  Sparkles
} from 'lucide-react';
import { Professor } from '../types';

interface ProfessorsSectionProps {
  professors: Professor[];
  onOpenRegister: () => void;
}

export const ProfessorsSection: React.FC<ProfessorsSectionProps> = ({
  professors,
  onOpenRegister,
}) => {
  const getAvatarIcon = (iconName: string) => {
    switch (iconName) {
      case 'gavel':
        return <Gavel className="w-8 h-8 text-red-600" />;
      case 'scale':
        return <Scale className="w-8 h-8 text-emerald-600" />;
      case 'book':
        return <BookOpen className="w-8 h-8 text-neutral-800" />;
      case 'briefcase':
        return <Briefcase className="w-8 h-8 text-amber-600" />;
      case 'award':
        return <Award className="w-8 h-8 text-red-600" />;
      case 'shield':
        return <ShieldCheck className="w-8 h-8 text-emerald-600" />;
      default:
        return <GraduationCap className="w-8 h-8 text-red-600" />;
    }
  };

  return (
    <section id="professors" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-neutral-900 text-white text-xs font-bold">
            <Users className="w-3.5 h-3.5 text-emerald-400" />
            <span>الهيئة التدريسية والأكاديمية</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight">
            نخبة من الأساتذة المتخصصين
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-medium">
            يضم مركز قيم كبار أساتذة القانون والمستشارين والمحامين الممارسين في السودان، ممن يمتلكون خبرة طويلة في تدريب وتأهيل الجالسين لامتحانات المعادلة.
          </p>
        </div>

        {/* Professors Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {professors.map((prof) => (
            <div
              key={prof.id}
              id={`professor-card-${prof.id}`}
              className="bg-neutral-50 rounded-3xl border border-neutral-200 hover:border-neutral-400 p-6 sm:p-7 space-y-5 transition-all duration-300 hover:shadow-lg flex flex-col justify-between group"
            >
              {/* Professor Header Info */}
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  {/* Dignified Male Scholar Icon Badge */}
                  <div className="w-16 h-16 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                    {getAvatarIcon(prof.avatarIcon)}
                  </div>
                  <span className="text-[11px] font-extrabold bg-red-100 text-red-800 px-3 py-1 rounded-full border border-red-200">
                    أستاذ متخصص
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-black text-neutral-950 group-hover:text-red-600 transition-colors">
                    {prof.name}
                  </h3>
                  <p className="text-xs font-bold text-neutral-500 mt-0.5">
                    {prof.title}
                  </p>
                </div>

                {/* Specialization Badge */}
                <div className="bg-white rounded-xl p-3 border border-neutral-200 space-y-1">
                  <div className="text-[11px] font-bold text-neutral-400">التخصص الدقيق:</div>
                  <div className="text-xs font-black text-emerald-800">
                    {prof.specialization}
                  </div>
                </div>

                {/* Bio & Experience */}
                <p className="text-xs text-neutral-600 leading-relaxed font-medium">
                  {prof.bio}
                </p>

                {/* Subjects List */}
                <div className="space-y-2 pt-2 border-t border-neutral-200/80">
                  <div className="text-[11px] font-bold text-neutral-800 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    المواد المقررة والمشرف عليها:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {prof.subjects.map((sub, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[11px] font-semibold bg-white border border-neutral-300 text-neutral-800 px-2.5 py-1 rounded-lg"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Experience Footer */}
              <div className="pt-4 border-t border-neutral-200 flex items-center justify-between text-xs">
                <span className="text-neutral-500 font-medium">الخبرة العملية:</span>
                <span className="font-bold text-neutral-900 font-mono">{prof.experience}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA to Enroll */}
        <div className="mt-12 text-center">
          <button
            id="professors-join-btn"
            onClick={onOpenRegister}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-black text-sm text-white bg-neutral-950 hover:bg-neutral-800 shadow-md transition-all active:scale-95"
          >
            <span>انضم الآن وتعلّم على يد نخبة الأساتذة</span>
          </button>
        </div>

      </div>
    </section>
  );
};

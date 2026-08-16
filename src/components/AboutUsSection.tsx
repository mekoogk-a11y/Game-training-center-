import React from 'react';
import {
  ShieldCheck,
  Target,
  Eye,
  Award,
  BookOpen,
  Scale,
  GraduationCap,
  CheckCircle2
} from 'lucide-react';
import { CenterInfo } from '../types';

interface AboutUsSectionProps {
  centerInfo: CenterInfo;
  onOpenRegister: () => void;
}

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({
  centerInfo,
  onOpenRegister,
}) => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold border border-red-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>عن مركز قيم للتدريب المتقدم</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight">
            من نحن
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-medium">
            صرح تعليمي وتدريبي رائد متخصص في التدريب والتأهيل القانوني وإعداد الكوادر لاجتياز امتحانات تنظيم مهنة القانون والمعادلة بالسودان.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Text Story (Right in RTL) */}
          <div className="lg:col-span-7 space-y-6 text-right">
            <div className="bg-neutral-50 rounded-3xl p-6 sm:p-8 border border-neutral-200 space-y-4">
              <h3 className="text-xl sm:text-2xl font-black text-neutral-950">
                رسالتنا في إعداد جيل قانوني متميز
              </h3>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-medium">
                {centerInfo.aboutStory}
              </p>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-medium">
                يركز المركز على المزج الدقيق بين الفهم النظري لمواد القانون والتطبيقات العملية والتدريب المكثف على صياغة اللوائح والعرائض، وحل قضايا امتحانات المعادلة السابقة لضمان تفوق الدارسين من أول محاولة.
              </p>
            </div>

            {/* Mission and Vision Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 font-black text-sm">
                  <Target className="w-5 h-5 text-emerald-700" />
                  <span>الرسالة</span>
                </div>
                <p className="text-xs text-neutral-700 leading-relaxed font-medium">
                  {centerInfo.mission}
                </p>
              </div>

              <div className="bg-red-50/70 border border-red-200 rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-red-800 font-black text-sm">
                  <Eye className="w-5 h-5 text-red-600" />
                  <span>الرؤية</span>
                </div>
                <p className="text-xs text-neutral-700 leading-relaxed font-medium">
                  {centerInfo.vision}
                </p>
              </div>
            </div>

          </div>

          {/* Strategic Goals List (Left in RTL) */}
          <div className="lg:col-span-5 bg-neutral-950 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 space-y-6 shadow-xl">
            <div className="flex items-center gap-3 border-b border-neutral-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base font-black text-white">أهداف المركز الاستراتيجية</h4>
                <p className="text-xs text-neutral-400">معايير التميز والاحترافية</p>
              </div>
            </div>

            <div className="space-y-3.5">
              {centerInfo.goals.map((goal, gIdx) => (
                <div key={gIdx} className="flex items-start gap-3 bg-neutral-900 p-3 rounded-xl border border-neutral-800/80">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-neutral-200 font-medium leading-relaxed">
                    {goal}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                id="btn-about-register"
                onClick={onOpenRegister}
                className="w-full py-3.5 px-4 rounded-xl font-black text-sm bg-red-600 hover:bg-red-700 text-white transition-colors"
              >
                انضم إلى نخبة دارسي مركز قيم
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

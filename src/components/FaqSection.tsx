import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Search,
  Bot,
  Sparkles
} from 'lucide-react';
import { FaqItem } from '../types';

interface FaqSectionProps {
  faqs: FaqItem[];
  onOpenSmartAssistant: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  faqs,
  onOpenSmartAssistant,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'جميع الأسئلة' },
    { id: 'dates', label: 'المواعيد والتوقيت' },
    { id: 'registration', label: 'التسجيل والرسوم' },
    { id: 'professors', label: 'الأساتذة والمناهج' },
    { id: 'location', label: 'الموقع والمقر' },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCat = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-neutral-900 text-white text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-red-500" />
            <span>الأسئلة الشائعة وإجاباتها</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight">
            كل ما تود معرفته عن دوراتنا
          </h2>
          <p className="text-base text-neutral-600 font-medium">
            إجابات واضحة ودقيقة لأبرز الاستفسارات المتكررة حول الكورسات ومواعيدها والتسجيل.
          </p>

          {/* Search Input */}
          <div className="relative max-w-xl mx-auto pt-2">
            <Search className="w-5 h-5 text-neutral-400 absolute right-4 top-5" />
            <input
              id="faq-search-input"
              type="text"
              placeholder="ابحث في الأسئلة الشائعة (مثال: متى يبدأ الكورس المكثف؟)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-12 pl-4 py-3 rounded-2xl bg-white border border-neutral-300 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-xs sm:text-sm font-semibold outline-none shadow-xs"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'bg-white text-neutral-700 hover:bg-neutral-200 border border-neutral-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-neutral-200 space-y-3">
              <p className="text-sm font-bold text-neutral-600">
                لم نجد إجابة تطابق بحثك في الأسئلة الشائعة.
              </p>
              <button
                onClick={onOpenSmartAssistant}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-950 text-white text-xs font-bold"
              >
                <Bot className="w-4 h-4 text-emerald-400" />
                <span>اسأل مساعد قيم الذكي مباشرة</span>
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.id}
                  id={`faq-item-${faq.id}`}
                  className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(idx)}
                    className="w-full p-5 sm:p-6 text-right flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-neutral-950 hover:text-red-600 transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-neutral-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-neutral-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-neutral-700 leading-relaxed font-medium border-t border-neutral-100 pt-4 bg-neutral-50/60 whitespace-pre-line">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Still have questions banner */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right shadow-sm">
          <div className="space-y-1">
            <h4 className="text-base font-black text-neutral-950">
              هل لديك سؤال أو استفسار غير موجود هنا؟
            </h4>
            <p className="text-xs text-neutral-500 font-semibold">
              مساعد قيم الذكي متصل الآن ومستعد للإجابة الفورية.
            </p>
          </div>

          <button
            id="btn-faq-ask-bot"
            onClick={onOpenSmartAssistant}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
          >
            <Bot className="w-4 h-4 text-emerald-400" />
            <span>اسأل مساعد قيم الذكي</span>
          </button>
        </div>

      </div>
    </section>
  );
};

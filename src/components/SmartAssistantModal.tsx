import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  Bot,
  Sparkles,
  RefreshCw,
  Phone,
  MapPin,
  Calendar,
  CreditCard,
  GraduationCap,
  Volume2,
  HelpCircle,
  ShieldAlert
} from 'lucide-react';
import { ChatMessage } from '../types';

interface SmartAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenRegister: () => void;
  onPlayVoiceAd: () => void;
}

export const SmartAssistantModal: React.FC<SmartAssistantModalProps> = ({
  isOpen,
  onClose,
  onOpenRegister,
  onPlayVoiceAd,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `مرحباً بك! أنا "مساعد قيم الذكي" 🤖 المساعد الرسمي لـ مركز قيم للتدريب المتقدم.
يسعدني جداً الإجابة عن كافة استفساراتك حول:
• مواعيد الكورس المكثف والكورس العادي لعام 2026
• ورش العمل التطبيقية وحل الامتحانات السابقة
• نخبة الأساتذة المتخصصين
• موقع المركز في الخرطوم عد حسين وطرق التواصل
• إجراءات التسجيل والرسوم

كيف يمكنني مساعدتك اليوم؟`,
      timestamp: new Date().toLocaleTimeString('ar-SD', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPills = [
    { label: 'مواعيد الدورات', query: 'متى مواعيد الكورسات والدورات لعام 2026؟', icon: Calendar },
    { label: 'الكورس المكثف', query: 'ما هي تفاصيل ومواعيد الكورس المكثف؟', icon: Sparkles },
    { label: 'التسجيل', query: 'كيف أسجل في دورات مركز قيم؟', icon: GraduationCap },
    { label: 'الرسوم', query: 'ما هي تفاصيل الرسوم وطرق السداد المتاحة؟', icon: CreditCard },
    { label: 'الموقع', query: 'أين يقع مقر مركز قيم في الخرطوم؟', icon: MapPin },
    { label: 'التواصل', query: 'ما هي أرقام الهواتف والبريد للتواصل مع الإدارة؟', icon: Phone },
    { label: 'الصوت الإعلاني', query: 'أريد الاستماع للإعلان الصوتي الحماسي لمركز قيم', icon: Volume2 },
  ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('ar-SD', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    // If user clicked quick action for voice ad
    if (text.includes('الصوت الإعلاني') || text.includes('الإعلان الصوتي')) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: 'تم تجهيز الصوت الإعلاني الحماسي لمركز قيم بالعامية السودانية! يمكنك الاستماع إليه مباشرة الآن من قسم الاستديو الصوتي في الموقع.',
            timestamp: new Date().toLocaleTimeString('ar-SD', { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setIsLoading(false);
        onPlayVoiceAd();
      }, 500);
      return;
    }

    try {
      const historyPayload = messages.map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        text: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: historyPayload }),
      });
      const data = await res.json();

      const botReply = data.reply || 'هذه المعلومة غير متوفرة لدي حالياً، يرجى التواصل مع إدارة مركز قيم عبر الأرقام: 0127472950 / 0969870958.';

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: botReply,
          timestamp: new Date().toLocaleTimeString('ar-SD', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (e) {
      console.error(e);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: 'bot',
          text: 'يبدأ الكورس المكثف من 20 أغسطس 2026 حتى 5 سبتمبر 2026 (8 صباحاً – 2 ظهراً)، وموقعنا في الخرطوم عد حسين محطة الصهريج. لأي استفسار آخر يرجى التواصل عبر: 0127472950.',
          timestamp: new Date().toLocaleTimeString('ar-SD', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-neutral-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        id="smart-assistant-window"
        className="w-full sm:max-w-xl h-[88vh] sm:h-[650px] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-neutral-200 animate-slideUp sm:animate-fadeIn"
      >
        {/* Assistant Header */}
        <div className="bg-neutral-950 text-white p-4 sm:p-5 flex items-center justify-between border-b border-neutral-800 shrink-0">
          <div className="flex items-center gap-3">
            {/* Robot Mascot Icon */}
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-red-600 via-neutral-900 to-emerald-600 flex items-center justify-center text-white shadow-md border border-neutral-700">
                <Bot className="w-6 h-6 text-emerald-400" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-neutral-950" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-white">مساعد قيم الذكي</h3>
                <span className="text-[10px] font-bold bg-red-600 text-white px-2 py-0.5 rounded-full">
                  AI
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-semibold">
                Qeem Smart Assistant | إجابات فورية ومعتمدة
              </p>
            </div>
          </div>

          <button
            id="btn-close-assistant"
            onClick={onClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages List Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-neutral-50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm font-medium leading-relaxed whitespace-pre-line shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-red-600 text-white rounded-br-none'
                    : 'bg-white text-neutral-900 border border-neutral-200 rounded-bl-none shadow-xs'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-neutral-400 font-mono mt-1 px-1">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-500 bg-white p-3 rounded-2xl border border-neutral-200 w-fit">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-red-600" />
              <span>مساعد قيم يقوم بصياغة الإجابة...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Question Pills */}
        <div className="p-2.5 bg-white border-t border-neutral-200 shrink-0">
          <div className="text-[11px] font-bold text-neutral-500 mb-1.5 px-1">
            أزرار سريعة للأسئلة الشائعة:
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 no-scrollbar">
            {quickPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(pill.query)}
                className="whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold bg-neutral-100 hover:bg-red-50 hover:text-red-700 border border-neutral-200 hover:border-red-300 text-neutral-700 transition-colors flex items-center gap-1 shrink-0"
              >
                <pill.icon className="w-3 h-3 text-red-600" />
                <span>{pill.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white border-t border-neutral-200 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              id="assistant-input-box"
              type="text"
              placeholder="اكتب سؤالك لمساعد قيم هنا..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl border border-neutral-300 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-xs sm:text-sm font-semibold outline-none bg-neutral-50"
            />

            <button
              id="btn-send-assistant-msg"
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold transition-all disabled:opacity-40 active:scale-95 shadow-md shadow-red-600/25"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Notice */}
          <div className="flex items-center justify-between text-[10px] text-neutral-500 pt-2 px-1">
            <span>مساعد قيم الذكي مدعوم بنماذج الذكاء الاصطناعي الرسمية</span>
            <button
              onClick={onOpenRegister}
              className="font-bold text-red-600 hover:underline"
            >
              التسجيل المباشر الآن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  ExternalLink,
  MessageSquare,
  Clock,
  Building,
  Navigation,
  CheckCircle2
} from 'lucide-react';
import { CenterInfo } from '../types';

interface LocationAndContactSectionProps {
  centerInfo: CenterInfo;
}

export const LocationAndContactSection: React.FC<LocationAndContactSectionProps> = ({
  centerInfo,
}) => {
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) {
      alert('يرجى كتابة الاسم ورقم الهاتف.');
      return;
    }
    setIsSent(true);
    setTimeout(() => {
      setContactName('');
      setContactPhone('');
      setContactMsg('');
      setIsSent(false);
      alert('شكراً لتواصلك! تم استلام رسالتك وسيتم الرد عليك قريباً.');
    }, 1500);
  };

  const mapQueryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'شارع مستشفى بشائر عد حسين الخرطوم مركز MTN'
  )}`;

  return (
    <section id="location-contact" className="py-16 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            <span>موقعنا وأرقام التواصل المباشر</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-neutral-950 tracking-tight">
            موقع المركز والتواصل
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-medium">
            يسعدنا استقبالكم في مقر المركز بالخرطوم، أو الرد على كافة استفساراتكم عبر الهاتف والواتساب والبريد الإلكتروني طوال أيام الأسبوع.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Location Details & Map Card (Right in RTL) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Address Banner Box */}
            <div className="bg-neutral-950 text-white rounded-3xl p-6 sm:p-8 space-y-5 border border-neutral-800 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-md">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">مقر مركز قيم</h3>
                  <p className="text-xs text-neutral-400 font-semibold">العنوان التفصيلي وسهولة الوصول</p>
                </div>
              </div>

              <div className="space-y-3 bg-neutral-900 rounded-2xl p-5 border border-neutral-800 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-xs text-neutral-400 font-bold block">العنوان:</span>
                    <span className="font-extrabold text-white leading-relaxed">
                      {centerInfo.address.fullAddress}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-800 text-xs">
                  <div>
                    <span className="text-neutral-400 block">المنطقة والمحطة:</span>
                    <span className="font-bold text-neutral-200">عد حسين – محطة الصهريج</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block">المعلم البارز:</span>
                    <span className="font-bold text-emerald-400">جوار مركز MTN ومستشفى بشائر</span>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-center gap-2 text-xs text-neutral-300 bg-neutral-900/60 p-3 rounded-xl border border-neutral-800">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{centerInfo.workingHours}</span>
              </div>

              {/* Open in Map Button */}
              <a
                id="btn-open-google-maps"
                href={mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl font-black text-sm bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <Navigation className="w-4 h-4" />
                <span>فتح الموقع في الخريطة (Google Maps)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Stylized Visual Map Simulator */}
            <div className="bg-neutral-100 rounded-3xl p-6 border border-neutral-300 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-800 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-red-600" />
                  مخطط المعالم المحيطة بالمركز
                </span>
                <span className="text-[11px] font-mono bg-white px-2 py-0.5 rounded border border-neutral-300">
                  الخرطوم جنوب
                </span>
              </div>

              <div className="space-y-2 text-xs text-neutral-700 font-medium">
                <div className="p-3 bg-white rounded-xl border border-neutral-200 flex items-center justify-between">
                  <span>1. محطة الصهريج (عد حسين)</span>
                  <span className="text-[10px] text-neutral-500 font-bold">المحطة الرئيسية</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-neutral-200 flex items-center justify-between">
                  <span>2. شارع مستشفى بشائر التعليمي</span>
                  <span className="text-[10px] text-neutral-500 font-bold">الشارع الرئيسي</span>
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl border-2 border-emerald-500 text-emerald-950 font-black flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    مركز قيم للتدريب المتقدم (جوار مركز MTN)
                  </span>
                  <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded">
                    هنا المركز
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Details & Quick Message Form (Left in RTL) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Phone numbers & Email Cards */}
            <div className="bg-neutral-50 rounded-3xl p-6 sm:p-8 border border-neutral-200 space-y-6">
              
              <div className="space-y-1">
                <h3 className="text-xl font-black text-neutral-950">أرقام التواصل المباشر</h3>
                <p className="text-xs text-neutral-500 font-semibold">
                  انقر على أي رقم للاتصال الفوري أو المحادثة عبر الواتساب
                </p>
              </div>

              {/* Phone cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {centerInfo.phones.map((phone, idx) => {
                  const cleanPhone = phone.replace(/\D/g, '');
                  const intlPhone = cleanPhone.startsWith('0') ? `249${cleanPhone.slice(1)}` : cleanPhone;
                  const whatsappLink = `https://wa.me/${intlPhone}?text=${encodeURIComponent(
                    'السلام عليكم ورحمة الله، أود الاستفسار والتسجيل في دورات مركز قيم للتدريب المتقدم.'
                  )}`;

                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl p-4 border border-neutral-200 shadow-xs space-y-3 text-center"
                    >
                      <div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div className="font-mono font-black text-base text-neutral-950" dir="ltr">
                        {phone}
                      </div>
                      <div className="flex items-center justify-center gap-1.5 pt-1">
                        <a
                          id={`call-btn-${idx}`}
                          href={`tel:${phone}`}
                          className="px-2.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-[11px] font-bold transition-colors"
                        >
                          اتصال
                        </a>
                        <a
                          id={`wa-btn-${idx}`}
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors"
                        >
                          واتساب
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Email Card */}
              <div className="bg-white rounded-2xl p-4 border border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3 text-right">
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 font-bold block">البريد الإلكتروني الرسمي:</span>
                    <span className="font-mono font-bold text-sm text-neutral-900">{centerInfo.email}</span>
                  </div>
                </div>

                <a
                  id="email-composer-btn"
                  href={`mailto:${centerInfo.email}?subject=${encodeURIComponent('استفسار عن دورات مركز قيم')}`}
                  className="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold transition-colors"
                >
                  إرسال بريد
                </a>
              </div>

            </div>

            {/* Quick Inquiry Form */}
            <div className="bg-neutral-950 text-white rounded-3xl p-6 sm:p-8 border border-neutral-800 space-y-4 shadow-xl">
              <div className="space-y-1">
                <h3 className="text-lg font-black text-white">إرسال استفسار مباشر للإدارة</h3>
                <p className="text-xs text-neutral-400">
                  اترك استفسارك وسيقوم فريق خدمة الطلاب بالرد عليك في أقرب وقت.
                </p>
              </div>

              <form onSubmit={handleSendMessage} className="space-y-3 text-right">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    id="contact-form-name"
                    type="text"
                    placeholder="الاسم الكريم"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-red-500 text-xs sm:text-sm text-white outline-none"
                    required
                  />

                  <input
                    id="contact-form-phone"
                    type="tel"
                    dir="ltr"
                    placeholder="رقم الهاتف"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-red-500 text-xs sm:text-sm text-white font-mono outline-none text-right"
                    required
                  />
                </div>

                <textarea
                  id="contact-form-msg"
                  rows={3}
                  placeholder="اكتب استفسارك أو سؤالك هنا..."
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-red-500 text-xs sm:text-sm text-white outline-none resize-none"
                  required
                />

                <button
                  id="btn-submit-quick-contact"
                  type="submit"
                  disabled={isSent}
                  className="w-full py-3 px-4 rounded-xl font-black text-xs sm:text-sm bg-red-600 hover:bg-red-700 text-white transition-all flex items-center justify-center gap-2 shadow-md shadow-red-600/30"
                >
                  {isSent ? (
                    <span>جاري إرسال الرسالة...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>إرسال الاستفسار الآن</span>
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import {
  X,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  User,
  GraduationCap,
  MapPin,
  FileText,
  Printer,
  Sparkles,
  Calendar,
  Clock,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TrainingProgram, RegistrationApplication } from '../types';
import { storageService } from '../services/storageService';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  programs: TrainingProgram[];
  selectedProgramId?: string;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  programs,
  selectedProgramId,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [programId, setProgramId] = useState('');
  const [qualification, setQualification] = useState('بكالوريوس قانون');
  const [city, setCity] = useState('الخرطوم');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<RegistrationApplication | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (selectedProgramId) {
      setProgramId(selectedProgramId);
    } else if (programs.length > 0 && !programId) {
      setProgramId(programs[0].id);
    }
  }, [selectedProgramId, programs]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!fullName.trim()) {
      setErrorMessage('يرجى كتابة الاسم الكامل.');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('يرجى إدخال رقم الهاتف للتواصل.');
      return;
    }
    if (!programId) {
      setErrorMessage('يرجى اختيار البرنامج التدريبي.');
      return;
    }

    setIsSubmitting(true);

    const selectedProg = programs.find((p) => p.id === programId);
    const progName = selectedProg ? selectedProg.title : 'البرنامج التدريبي';

    const payload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'لم يحدد',
      programId,
      programName: progName,
      qualification,
      city,
      notes: notes.trim(),
    };

    try {
      // Post to backend API
      const res = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      let savedRecord: RegistrationApplication;
      if (result.success && result.data) {
        savedRecord = result.data;
      } else {
        // Fallback to storageService
        savedRecord = storageService.addRegistration(payload);
      }

      // Also persist to local storage
      storageService.addRegistration(payload);

      setSubmittedRecord(savedRecord);

      // Trigger Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#dc2626', '#10b981', '#171717', '#ffffff'],
        });
      } catch (err) {
        console.error(err);
      }
    } catch (err) {
      console.warn('Network error, saving locally:', err);
      const savedRecord = storageService.addRegistration(payload);
      setSubmittedRecord(savedRecord);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrintSlip = () => {
    window.print();
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
    onClose();
  };

  const currentSelectedProg = programs.find((p) => p.id === programId);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div
        id="registration-modal-content"
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden text-neutral-900 animate-fadeIn"
      >
        {/* Modal Top Header */}
        <div className="bg-neutral-950 text-white p-6 sm:p-7 flex items-center justify-between border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                استمارة التسجيل الإلكتروني
              </h3>
              <p className="text-xs text-neutral-400 font-semibold">
                مركز قيم للتدريب المتقدم | نحو تأهيل قانوني احترافي
              </p>
            </div>
          </div>

          <button
            id="btn-close-register-modal"
            onClick={onClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {submittedRecord ? (
            /* Success Receipt View */
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-xl sm:text-2xl font-black text-neutral-950">
                  تم استلام طلب التسجيل بنجاح!
                </h4>
                <p className="text-sm font-bold text-red-600 bg-red-50 py-2 px-4 rounded-xl border border-red-200 inline-block">
                  تم استلام طلب التسجيل بنجاح، وسيتم التواصل معك من إدارة مركز قيم.
                </p>
              </div>

              {/* Application Details Slip */}
              <div
                id="registration-receipt-card"
                className="bg-neutral-50 rounded-2xl p-6 border-2 border-neutral-200 text-right space-y-3 font-medium text-xs sm:text-sm"
              >
                <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
                  <span className="text-neutral-500 font-bold">رقم مرجع التسجيل:</span>
                  <span className="font-mono font-black text-base text-red-600">
                    {submittedRecord.id}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">اسم المتقدم:</span>
                  <span className="font-bold text-neutral-900">{submittedRecord.fullName}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">رقم الهاتف:</span>
                  <span className="font-mono font-bold text-neutral-900">{submittedRecord.phone}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">البرنامج التدريبي:</span>
                  <span className="font-bold text-emerald-800">{submittedRecord.programName}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-neutral-500">المؤهل والمدينة:</span>
                  <span className="font-bold text-neutral-800">
                    {submittedRecord.qualification} – {submittedRecord.city}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-neutral-200 text-neutral-500 text-[11px]">
                  <span>حالة الطلب:</span>
                  <span className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-md">
                    قيد المراجعة والتأكيد
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  id="btn-print-receipt"
                  onClick={handlePrintSlip}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-bold transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>طباعة بطاقة التسجيل</span>
                </button>

                <button
                  id="btn-done-register"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-red-600/30 transition-all"
                >
                  <span>إغلاق والعودة للموقع</span>
                </button>
              </div>
            </div>
          ) : (
            /* Registration Form */
            <form onSubmit={handleSubmit} className="space-y-4 text-right">
              {errorMessage && (
                <div className="p-3 bg-red-50 border border-red-300 text-red-700 rounded-xl text-xs font-bold">
                  {errorMessage}
                </div>
              )}

              {/* Program Selector */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-neutral-900">
                  اختيار الدورة أو البرنامج المطلوب <span className="text-red-600">*</span>
                </label>
                <select
                  id="reg-input-program"
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-300 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 bg-neutral-50 text-sm font-bold outline-none"
                  required
                >
                  {programs.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.startDate})
                    </option>
                  ))}
                </select>
                {currentSelectedProg && (
                  <div className="text-[11px] text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>المواعيد: {currentSelectedProg.timing} | {currentSelectedProg.duration}</span>
                  </div>
                )}
              </div>

              {/* Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-neutral-900">
                    الاسم الكامل <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-neutral-400 absolute right-3.5 top-3.5" />
                    <input
                      id="reg-input-name"
                      type="text"
                      placeholder="مثال: أحمد عبد الله محمد"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-neutral-300 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-xs sm:text-sm font-semibold outline-none"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-neutral-900">
                    رقم الهاتف (واتساب / اتصال) <span className="text-red-600">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-neutral-400 absolute right-3.5 top-3.5" />
                    <input
                      id="reg-input-phone"
                      type="tel"
                      dir="ltr"
                      placeholder="0123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-neutral-300 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-xs sm:text-sm font-mono font-bold outline-none text-right"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Email & Qualification */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-neutral-900">
                    البريد الإلكتروني (اختياري)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-neutral-400 absolute right-3.5 top-3.5" />
                    <input
                      id="reg-input-email"
                      type="email"
                      dir="ltr"
                      placeholder="lawyer@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-neutral-300 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-xs sm:text-sm outline-none text-right"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-neutral-900">
                    المؤهل الأكاديمي
                  </label>
                  <select
                    id="reg-input-qualification"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 bg-white text-xs sm:text-sm font-semibold outline-none"
                  >
                    <option value="بكالوريوس قانون">بكالوريوس قانون (جامعة سودانية)</option>
                    <option value="بكالوريوس شريعة وقانون">بكالوريوس شريعة وقانون</option>
                    <option value="خريج جامعة أجنبية (معادلة)">خريج جامعة أجنبية (معادلة)</option>
                    <option value="طالب قانون بالسنة النهائية">طالب قانون بالسنة النهائية</option>
                    <option value="محامٍ تحت التمرين">محامٍ تحت التمرين</option>
                    <option value="مؤهل آخر">مؤهل آخر</option>
                  </select>
                </div>
              </div>

              {/* City & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-neutral-900">
                    المدينة / الولاية
                  </label>
                  <input
                    id="reg-input-city"
                    type="text"
                    placeholder="الخرطوم، أم درمان، بحري، إلخ"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-xs sm:text-sm outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-black text-neutral-900">
                    ملاحظات أو استفسارات إضافية
                  </label>
                  <input
                    id="reg-input-notes"
                    type="text"
                    placeholder="تفضيل مقعد، المذكرات، السداد..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 focus:border-red-600 focus:ring-2 focus:ring-red-600/20 text-xs sm:text-sm outline-none"
                  />
                </div>
              </div>

              {/* Guarantee */}
              <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-200 flex items-center gap-2 text-[11px] text-neutral-600">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>بياناتكم سرية ومحمية، وسيتم التواصل معكم فوراً لتأكيد الحجز وموعد استلام المذكرات.</span>
              </div>

              {/* Submit Button */}
              <button
                id="btn-submit-registration"
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-2xl font-black text-base text-white bg-red-600 hover:bg-red-700 active:scale-98 shadow-xl shadow-red-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>جاري إرسال طلب التسجيل...</span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>إرسال التسجيل</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

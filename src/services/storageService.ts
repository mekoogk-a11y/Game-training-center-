import { TrainingProgram, Professor, CenterInfo, AnnouncementItem, FaqItem, RegistrationApplication } from '../types';
import { initialCenterInfo, initialPrograms, initialProfessors, initialAnnouncements, initialFaqs } from '../data/initialData';

const KEYS = {
  CENTER_INFO: 'qeem_center_info_v1',
  PROGRAMS: 'qeem_programs_v1',
  PROFESSORS: 'qeem_professors_v1',
  ANNOUNCEMENTS: 'qeem_announcements_v1',
  FAQS: 'qeem_faqs_v1',
  REGISTRATIONS: 'qeem_registrations_v1',
};

export const storageService = {
  // Center Info
  getCenterInfo: (): CenterInfo => {
    try {
      const data = localStorage.getItem(KEYS.CENTER_INFO);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return initialCenterInfo;
  },
  saveCenterInfo: (info: CenterInfo): void => {
    localStorage.setItem(KEYS.CENTER_INFO, JSON.stringify(info));
    window.dispatchEvent(new Event('qeem_data_updated'));
  },

  // Programs
  getPrograms: (): TrainingProgram[] => {
    try {
      const data = localStorage.getItem(KEYS.PROGRAMS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return initialPrograms;
  },
  savePrograms: (programs: TrainingProgram[]): void => {
    localStorage.setItem(KEYS.PROGRAMS, JSON.stringify(programs));
    window.dispatchEvent(new Event('qeem_data_updated'));
  },

  // Professors
  getProfessors: (): Professor[] => {
    try {
      const data = localStorage.getItem(KEYS.PROFESSORS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return initialProfessors;
  },
  saveProfessors: (professors: Professor[]): void => {
    localStorage.setItem(KEYS.PROFESSORS, JSON.stringify(professors));
    window.dispatchEvent(new Event('qeem_data_updated'));
  },

  // Announcements
  getAnnouncements: (): AnnouncementItem[] => {
    try {
      const data = localStorage.getItem(KEYS.ANNOUNCEMENTS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return initialAnnouncements;
  },
  saveAnnouncements: (announcements: AnnouncementItem[]): void => {
    localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(announcements));
    window.dispatchEvent(new Event('qeem_data_updated'));
  },

  // FAQs
  getFaqs: (): FaqItem[] => {
    try {
      const data = localStorage.getItem(KEYS.FAQS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return initialFaqs;
  },
  saveFaqs: (faqs: FaqItem[]): void => {
    localStorage.setItem(KEYS.FAQS, JSON.stringify(faqs));
    window.dispatchEvent(new Event('qeem_data_updated'));
  },

  // Registrations
  getRegistrations: (): RegistrationApplication[] => {
    try {
      const data = localStorage.getItem(KEYS.REGISTRATIONS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'QEEM-2026-8492',
        fullName: 'أحمد السر البشير عبد القادر',
        phone: '0123456789',
        email: 'ahmed.law@gmail.com',
        programId: 'intensive-course',
        programName: 'الكورس المكثف لامتحانات تنظيم مهنة القانون والمعادلة',
        qualification: 'بكالوريوس قانون - جامعة الخرطوم',
        city: 'الخرطوم',
        notes: 'حجز مقعد في القاعة الأولى الصباحية واستلام المذكرات.',
        status: 'confirmed',
        createdAt: '2026-08-14T09:30:00.000Z',
      },
      {
        id: 'QEEM-2026-4821',
        fullName: 'عمر الطيب عبد الله علي',
        phone: '0912345678',
        email: 'omer.lawyer@yahoo.com',
        programId: 'regular-course',
        programName: 'الكورس العادي الشامل للتأهيل القانوني',
        qualification: 'بكالوريوس قانون - جامعة النيلين',
        city: 'أم درمان',
        notes: 'الجالس لامتحانات المعادلة للمرة الأولى.',
        status: 'pending',
        createdAt: '2026-08-15T11:15:00.000Z',
      },
      {
        id: 'QEEM-2026-3190',
        fullName: 'ياسر محمد حسن إبراهيم',
        phone: '0901234567',
        email: 'yasser.legal@outlook.com',
        programId: 'workshops-practice',
        programName: 'ورش العمل التطبيقية وحل الامتحانات السابقة',
        qualification: 'خريج قانون - جامعة الزعيم الأزهري',
        city: 'بحري',
        notes: 'التركيز على ورش الصياغة والمواريث.',
        status: 'confirmed',
        createdAt: '2026-08-15T16:45:00.000Z',
      },
    ];
  },
  addRegistration: (reg: Omit<RegistrationApplication, 'id' | 'createdAt' | 'status'>): RegistrationApplication => {
    const list = storageService.getRegistrations();
    const newRecord: RegistrationApplication = {
      ...reg,
      id: `QEEM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    const updated = [newRecord, ...list];
    localStorage.setItem(KEYS.REGISTRATIONS, JSON.stringify(updated));
    window.dispatchEvent(new Event('qeem_data_updated'));
    return newRecord;
  },
  updateRegistrationStatus: (id: string, status: 'pending' | 'confirmed' | 'cancelled'): void => {
    const list = storageService.getRegistrations();
    const updated = list.map((r) => (r.id === id ? { ...r, status } : r));
    localStorage.setItem(KEYS.REGISTRATIONS, JSON.stringify(updated));
    window.dispatchEvent(new Event('qeem_data_updated'));
  },
  deleteRegistration: (id: string): void => {
    const list = storageService.getRegistrations();
    const updated = list.filter((r) => r.id !== id);
    localStorage.setItem(KEYS.REGISTRATIONS, JSON.stringify(updated));
    window.dispatchEvent(new Event('qeem_data_updated'));
  },

  // Reset to Defaults
  resetAllDefaults: (): void => {
    localStorage.removeItem(KEYS.CENTER_INFO);
    localStorage.removeItem(KEYS.PROGRAMS);
    localStorage.removeItem(KEYS.PROFESSORS);
    localStorage.removeItem(KEYS.ANNOUNCEMENTS);
    localStorage.removeItem(KEYS.FAQS);
    localStorage.removeItem(KEYS.REGISTRATIONS);
    window.dispatchEvent(new Event('qeem_data_updated'));
  },
};

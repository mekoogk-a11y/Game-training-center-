import React, { useState } from 'react';
import {
  X,
  LayoutDashboard,
  Users,
  GraduationCap,
  Megaphone,
  HelpCircle,
  Phone,
  Building,
  Check,
  Plus,
  Trash2,
  Edit2,
  Download,
  Printer,
  RotateCcw,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import {
  TrainingProgram,
  Professor,
  RegistrationApplication,
  AnnouncementItem,
  FaqItem,
  CenterInfo
} from '../types';
import { storageService } from '../services/storageService';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  centerInfo: CenterInfo;
  programs: TrainingProgram[];
  professors: Professor[];
  announcements: AnnouncementItem[];
  faqs: FaqItem[];
  onDataChanged: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  centerInfo,
  programs,
  professors,
  announcements,
  faqs,
  onDataChanged,
}) => {
  const [activeTab, setActiveTab] = useState<'registrations' | 'programs' | 'professors' | 'announcements' | 'faqs' | 'center'>('registrations');
  const [registrations, setRegistrations] = useState<RegistrationApplication[]>(storageService.getRegistrations());
  const [searchFilter, setSearchFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Edit / Add state for Programs
  const [editingProgram, setEditingProgram] = useState<TrainingProgram | null>(null);
  const [isAddingProgram, setIsAddingProgram] = useState(false);

  // Edit / Add state for Professors
  const [editingProfessor, setEditingProfessor] = useState<Professor | null>(null);
  const [isAddingProfessor, setIsAddingProfessor] = useState(false);

  // Edit / Add state for Announcements
  const [editingAnnouncement, setEditingAnnouncement] = useState<AnnouncementItem | null>(null);
  const [isAddingAnnouncement, setIsAddingAnnouncement] = useState(false);

  // Center Info Edit state
  const [tempCenterInfo, setTempCenterInfo] = useState<CenterInfo>(centerInfo);
  const [savedSuccessMsg, setSavedSuccessMsg] = useState('');

  if (!isOpen) return null;

  const showNotification = (msg: string) => {
    setSavedSuccessMsg(msg);
    setTimeout(() => setSavedSuccessMsg(''), 3000);
  };

  // --- Registration Handlers ---
  const handleUpdateStatus = (id: string, status: 'pending' | 'confirmed' | 'cancelled') => {
    storageService.updateRegistrationStatus(id, status);
    setRegistrations(storageService.getRegistrations());
    onDataChanged();
    showNotification('تم تحديث حالة طلب التسجيل بنجاح.');
  };

  const handleDeleteRegistration = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
      storageService.deleteRegistration(id);
      setRegistrations(storageService.getRegistrations());
      onDataChanged();
      showNotification('تم حذف الطلب بنجاح.');
    }
  };

  const handleExportCSV = () => {
    const headers = ['رقم المرجع', 'الاسم الكامل', 'الهاتف', 'البريد', 'البرنامج', 'المؤهل', 'المدينة', 'الحالة', 'تاريخ التسجيل'];
    const rows = registrations.map((r) => [
      r.id,
      r.fullName,
      r.phone,
      r.email,
      r.programName,
      r.qualification,
      r.city,
      r.status,
      r.createdAt,
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `كشف_مسجلي_مركز_قيم_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- Program Save Handler ---
  const handleSaveProgram = (prog: TrainingProgram) => {
    let updated: TrainingProgram[];
    if (isAddingProgram) {
      updated = [...programs, prog];
    } else {
      updated = programs.map((p) => (p.id === prog.id ? prog : p));
    }
    storageService.savePrograms(updated);
    onDataChanged();
    setEditingProgram(null);
    setIsAddingProgram(false);
    showNotification('تم حفظ بيانات البرنامج التدريبي بنجاح.');
  };

  const handleDeleteProgram = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا البرنامج؟')) {
      const updated = programs.filter((p) => p.id !== id);
      storageService.savePrograms(updated);
      onDataChanged();
      showNotification('تم حذف البرنامج بنجاح.');
    }
  };

  // --- Professor Save Handler ---
  const handleSaveProfessor = (prof: Professor) => {
    let updated: Professor[];
    if (isAddingProfessor) {
      updated = [...professors, prof];
    } else {
      updated = professors.map((p) => (p.id === prof.id ? prof : p));
    }
    storageService.saveProfessors(updated);
    onDataChanged();
    setEditingProfessor(null);
    setIsAddingProfessor(false);
    showNotification('تم حفظ بيانات الأستاذ بنجاح.');
  };

  const handleDeleteProfessor = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الأستاذ؟')) {
      const updated = professors.filter((p) => p.id !== id);
      storageService.saveProfessors(updated);
      onDataChanged();
      showNotification('تم حذف الأستاذ بنجاح.');
    }
  };

  // --- Announcement Save Handler ---
  const handleSaveAnnouncement = (ann: AnnouncementItem) => {
    let updated: AnnouncementItem[];
    if (isAddingAnnouncement) {
      updated = [ann, ...announcements];
    } else {
      updated = announcements.map((a) => (a.id === ann.id ? ann : a));
    }
    storageService.saveAnnouncements(updated);
    onDataChanged();
    setEditingAnnouncement(null);
    setIsAddingAnnouncement(false);
    showNotification('تم حفظ الإعلان بنجاح.');
  };

  const handleDeleteAnnouncement = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الإعلان؟')) {
      const updated = announcements.filter((a) => a.id !== id);
      storageService.saveAnnouncements(updated);
      onDataChanged();
      showNotification('تم حذف الإعلان بنجاح.');
    }
  };

  // --- Center Info Save Handler ---
  const handleSaveCenterInfo = (e: React.FormEvent) => {
    e.preventDefault();
    storageService.saveCenterInfo(tempCenterInfo);
    onDataChanged();
    showNotification('تم حفظ بيانات المركز ومعلومات التواصل بنجاح!');
  };

  // Filtered registrations
  const filteredRegistrations = registrations.filter((r) => {
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    const matchesSearch =
      r.fullName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      r.phone.includes(searchFilter) ||
      r.id.toLowerCase().includes(searchFilter.toLowerCase()) ||
      r.programName.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-6">
      <div
        id="admin-dashboard-modal"
        className="w-full max-w-6xl h-[90vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden text-neutral-900 border border-neutral-300"
      >
        {/* Dashboard Header */}
        <div className="bg-neutral-950 text-white p-5 sm:p-6 flex items-center justify-between border-b border-neutral-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-600 flex items-center justify-center text-white shadow-md">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-white">لوحة تحكم الإدارة</h2>
                <span className="bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                  لوحة تفاعلية
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-semibold">
                إدارة الطلاب، الدورات، الأساتذة، الإعلانات، وبيانات التواصل
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {savedSuccessMsg && (
              <span className="hidden sm:inline-block text-xs font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-lg border border-emerald-500/40 animate-fadeIn">
                {savedSuccessMsg}
              </span>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="bg-neutral-100 border-b border-neutral-200 px-4 flex items-center gap-2 overflow-x-auto shrink-0 no-scrollbar">
          {[
            { id: 'registrations', label: `طلبات التسجيل (${registrations.length})`, icon: Users },
            { id: 'programs', label: `الدورات والبرامج (${programs.length})`, icon: GraduationCap },
            { id: 'professors', label: `الأساتذة (${professors.length})`, icon: Users },
            { id: 'announcements', label: `الإعلانات (${announcements.length})`, icon: Megaphone },
            { id: 'center', label: 'بيانات المركز والتواصل', icon: Building },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3.5 px-4 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'border-red-600 text-red-600 bg-white'
                  : 'border-transparent text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Dashboard Content Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-neutral-50">
          
          {/* TAB 1: REGISTRATIONS */}
          {activeTab === 'registrations' && (
            <div className="space-y-4">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-neutral-200">
                <div className="flex items-center gap-2 flex-1 max-w-md">
                  <Search className="w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="بحث بالاسم، الهاتف، رقم المرجع، أو الكورس..."
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="w-full text-xs sm:text-sm font-semibold outline-none bg-transparent"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="text-xs font-bold px-3 py-2 rounded-xl border border-neutral-300 bg-neutral-50"
                  >
                    <option value="all">جميع الحالات</option>
                    <option value="pending">قيد الانتظار</option>
                    <option value="confirmed">تم التأكيد</option>
                    <option value="cancelled">ملغي</option>
                  </select>

                  <button
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>تصدير Excel / CSV</span>
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-neutral-100 border-b border-neutral-200 text-neutral-700 font-extrabold">
                      <tr>
                        <th className="p-3.5">المرجع</th>
                        <th className="p-3.5">اسم المتقدم</th>
                        <th className="p-3.5">الهاتف</th>
                        <th className="p-3.5">البرنامج المطلوب</th>
                        <th className="p-3.5">المؤهل والمدينة</th>
                        <th className="p-3.5">الحالة</th>
                        <th className="p-3.5">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {filteredRegistrations.map((reg) => (
                        <tr key={reg.id} className="hover:bg-neutral-50 transition-colors">
                          <td className="p-3.5 font-mono font-black text-red-600">{reg.id}</td>
                          <td className="p-3.5 font-bold text-neutral-900">{reg.fullName}</td>
                          <td className="p-3.5 font-mono font-bold text-neutral-800" dir="ltr">{reg.phone}</td>
                          <td className="p-3.5 font-medium text-emerald-900">{reg.programName}</td>
                          <td className="p-3.5 text-neutral-600">{reg.qualification} – {reg.city}</td>
                          <td className="p-3.5">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                reg.status === 'confirmed'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : reg.status === 'cancelled'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {reg.status === 'confirmed'
                                ? 'مؤكد'
                                : reg.status === 'cancelled'
                                ? 'ملغي'
                                : 'قيد الانتظار'}
                            </span>
                          </td>
                          <td className="p-3.5">
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => handleUpdateStatus(reg.id, 'confirmed')}
                                className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold"
                                title="تأكيد الطلب"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(reg.id, 'cancelled')}
                                className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold"
                                title="إلغاء الطلب"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteRegistration(reg.id)}
                                className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-bold"
                                title="حذف"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROGRAMS */}
          {activeTab === 'programs' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-neutral-900">إدارة البرامج والكورسات</h3>
                <button
                  onClick={() => {
                    setIsAddingProgram(true);
                    setEditingProgram({
                      id: `prog-${Date.now()}`,
                      title: '',
                      category: 'intensive',
                      categoryLabel: 'كورس تدريبي',
                      startDate: '',
                      endDate: '',
                      timing: '8:00 صباحاً – 2:00 ظهراً',
                      duration: 'أسبوعين',
                      badge: 'جديد',
                      badgeColor: 'red',
                      description: '',
                      features: ['مذكرات وتلخيصات شاملة مجاناً', 'حل نماذج الامتحانات السابقة'],
                      syllabus: ['القانون الجنائي', 'القانون المدني', 'قانون الإجراءات'],
                    });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة دورة جديدة</span>
                </button>
              </div>

              {/* Programs List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {programs.map((prog) => (
                  <div key={prog.id} className="bg-white rounded-2xl p-5 border border-neutral-200 space-y-3 shadow-xs">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[11px] font-black text-red-600">{prog.categoryLabel}</span>
                        <h4 className="text-base font-black text-neutral-950">{prog.title}</h4>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setIsAddingProgram(false);
                            setEditingProgram(prog);
                          }}
                          className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProgram(prog.id)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-xs text-neutral-600 space-y-1 bg-neutral-50 p-3 rounded-xl">
                      <div><strong>التاريخ:</strong> {prog.startDate} – {prog.endDate}</div>
                      <div><strong>المواعيد:</strong> {prog.timing} ({prog.duration})</div>
                    </div>
                    <p className="text-xs text-neutral-600 line-clamp-2">{prog.description}</p>
                  </div>
                ))}
              </div>

              {/* Edit / Add Modal */}
              {editingProgram && (
                <div className="fixed inset-0 z-50 bg-neutral-950/70 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl p-6 w-full max-w-2xl max-h-[85vh] overflow-y-auto space-y-4 text-right">
                    <div className="flex items-center justify-between border-b pb-3">
                      <h3 className="font-black text-lg text-neutral-900">
                        {isAddingProgram ? 'إضافة دورة جديدة' : 'تعديل بيانات الدورة'}
                      </h3>
                      <button onClick={() => setEditingProgram(null)} className="p-1 text-neutral-400">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="block font-bold mb-1">اسم البرنامج / الدورة</label>
                        <input
                          type="text"
                          value={editingProgram.title}
                          onChange={(e) => setEditingProgram({ ...editingProgram, title: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-neutral-300 font-bold"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-bold mb-1">تاريخ البدء</label>
                          <input
                            type="text"
                            value={editingProgram.startDate}
                            onChange={(e) => setEditingProgram({ ...editingProgram, startDate: e.target.value })}
                            className="w-full p-2.5 rounded-xl border border-neutral-300"
                          />
                        </div>
                        <div>
                          <label className="block font-bold mb-1">تاريخ الانتهاء</label>
                          <input
                            type="text"
                            value={editingProgram.endDate}
                            onChange={(e) => setEditingProgram({ ...editingProgram, endDate: e.target.value })}
                            className="w-full p-2.5 rounded-xl border border-neutral-300"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-bold mb-1">المواعيد</label>
                          <input
                            type="text"
                            value={editingProgram.timing}
                            onChange={(e) => setEditingProgram({ ...editingProgram, timing: e.target.value })}
                            className="w-full p-2.5 rounded-xl border border-neutral-300"
                          />
                        </div>
                        <div>
                          <label className="block font-bold mb-1">المدة</label>
                          <input
                            type="text"
                            value={editingProgram.duration}
                            onChange={(e) => setEditingProgram({ ...editingProgram, duration: e.target.value })}
                            className="w-full p-2.5 rounded-xl border border-neutral-300"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold mb-1">الوصف</label>
                        <textarea
                          rows={2}
                          value={editingProgram.description}
                          onChange={(e) => setEditingProgram({ ...editingProgram, description: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-neutral-300"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2 border-t">
                      <button
                        onClick={() => setEditingProgram(null)}
                        className="px-4 py-2 rounded-xl bg-neutral-200 text-xs font-bold"
                      >
                        إلغاء
                      </button>
                      <button
                        onClick={() => handleSaveProgram(editingProgram)}
                        className="px-5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold"
                      >
                        حفظ التعديلات
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PROFESSORS */}
          {activeTab === 'professors' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-neutral-900">إدارة الأساتذة والمحاضرين</h3>
                <button
                  onClick={() => {
                    setIsAddingProfessor(true);
                    setEditingProfessor({
                      id: `prof-${Date.now()}`,
                      name: '',
                      title: 'أستاذ ومستشار قانوني',
                      specialization: 'القانون الجنائي والمدني',
                      experience: 'أكثر من 15 عاماً',
                      subjects: ['القانون الجنائي', 'المعاملات المدنية'],
                      bio: 'خبير قانوني ومحاضر بارز في دورات المعادلة وتنظيم المهنة.',
                      avatarIcon: 'gavel',
                    });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة أستاذ جديد</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {professors.map((prof) => (
                  <div key={prof.id} className="bg-white rounded-2xl p-5 border border-neutral-200 space-y-2 shadow-xs">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-base font-black text-neutral-950">{prof.name}</h4>
                        <span className="text-xs text-red-600 font-bold">{prof.specialization}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setIsAddingProfessor(false);
                            setEditingProfessor(prof);
                          }}
                          className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProfessor(prof.id)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-600">{prof.title}</p>
                    <p className="text-xs text-neutral-500 font-mono font-semibold">{prof.experience}</p>
                  </div>
                ))}
              </div>

              {/* Edit / Add Professor Modal */}
              {editingProfessor && (
                <div className="fixed inset-0 z-50 bg-neutral-950/70 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl p-6 w-full max-w-xl max-h-[85vh] overflow-y-auto space-y-4 text-right">
                    <div className="flex items-center justify-between border-b pb-3">
                      <h3 className="font-black text-lg text-neutral-900">
                        {isAddingProfessor ? 'إضافة أستاذ جديد' : 'تعديل بيانات الأستاذ'}
                      </h3>
                      <button onClick={() => setEditingProfessor(null)} className="p-1 text-neutral-400">
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="block font-bold mb-1">اسم الأستاذ</label>
                        <input
                          type="text"
                          value={editingProfessor.name}
                          onChange={(e) => setEditingProfessor({ ...editingProfessor, name: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-neutral-300 font-bold"
                        />
                      </div>

                      <div>
                        <label className="block font-bold mb-1">اللقب / الصفة المهنية</label>
                        <input
                          type="text"
                          value={editingProfessor.title}
                          onChange={(e) => setEditingProfessor({ ...editingProfessor, title: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-neutral-300"
                        />
                      </div>

                      <div>
                        <label className="block font-bold mb-1">التخصص الدقيق</label>
                        <input
                          type="text"
                          value={editingProfessor.specialization}
                          onChange={(e) => setEditingProfessor({ ...editingProfessor, specialization: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-neutral-300"
                        />
                      </div>

                      <div>
                        <label className="block font-bold mb-1">الخبرة</label>
                        <input
                          type="text"
                          value={editingProfessor.experience}
                          onChange={(e) => setEditingProfessor({ ...editingProfessor, experience: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-neutral-300"
                        />
                      </div>

                      <div>
                        <label className="block font-bold mb-1">نبذة تعريفية</label>
                        <textarea
                          rows={2}
                          value={editingProfessor.bio}
                          onChange={(e) => setEditingProfessor({ ...editingProfessor, bio: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-neutral-300"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2 border-t">
                      <button
                        onClick={() => setEditingProfessor(null)}
                        className="px-4 py-2 rounded-xl bg-neutral-200 text-xs font-bold"
                      >
                        إلغاء
                      </button>
                      <button
                        onClick={() => handleSaveProfessor(editingProfessor)}
                        className="px-5 py-2 rounded-xl bg-red-600 text-white text-xs font-bold"
                      >
                        حفظ التعديلات
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: ANNOUNCEMENTS */}
          {activeTab === 'announcements' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-neutral-900">إدارة الإعلانات والأخبار</h3>
                <button
                  onClick={() => {
                    setIsAddingAnnouncement(true);
                    setEditingAnnouncement({
                      id: `ann-${Date.now()}`,
                      title: '',
                      subtitle: '',
                      date: new Date().toLocaleDateString('ar-SD'),
                      content: '',
                      badge: 'إعلان جديد',
                      isImportant: true,
                    });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة إعلان جديد</span>
                </button>
              </div>

              <div className="space-y-3">
                {announcements.map((ann) => (
                  <div key={ann.id} className="bg-white rounded-2xl p-5 border border-neutral-200 space-y-2 shadow-xs">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[11px] font-bold bg-neutral-100 px-2 py-0.5 rounded">{ann.badge}</span>
                        <h4 className="text-base font-black text-neutral-950 mt-1">{ann.title}</h4>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setIsAddingAnnouncement(false);
                            setEditingAnnouncement(ann);
                          }}
                          className="p-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteAnnouncement(ann.id)}
                          className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-600">{ann.content}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: CENTER INFO & CONTACT */}
          {activeTab === 'center' && (
            <form onSubmit={handleSaveCenterInfo} className="bg-white rounded-2xl p-6 border border-neutral-200 space-y-5 text-right">
              <h3 className="text-base font-black text-neutral-950 border-b pb-3">
                تعديل بيانات المركز وأرقام التواصل
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold mb-1">اسم المركز</label>
                  <input
                    type="text"
                    value={tempCenterInfo.name}
                    onChange={(e) => setTempCenterInfo({ ...tempCenterInfo, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-neutral-300 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">الشعار اللفظي</label>
                  <input
                    type="text"
                    value={tempCenterInfo.tagline}
                    onChange={(e) => setTempCenterInfo({ ...tempCenterInfo, tagline: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-neutral-300 font-bold text-red-600"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">العنوان الكامل للمركز</label>
                  <input
                    type="text"
                    value={tempCenterInfo.address.fullAddress}
                    onChange={(e) =>
                      setTempCenterInfo({
                        ...tempCenterInfo,
                        address: { ...tempCenterInfo.address, fullAddress: e.target.value },
                      })
                    }
                    className="w-full p-2.5 rounded-xl border border-neutral-300"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-1">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={tempCenterInfo.email}
                    onChange={(e) => setTempCenterInfo({ ...tempCenterInfo, email: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-neutral-300 font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">أرقام هواتف التواصل (مفصولة بفاصلة)</label>
                  <input
                    type="text"
                    value={tempCenterInfo.phones.join(', ')}
                    onChange={(e) =>
                      setTempCenterInfo({
                        ...tempCenterInfo,
                        phones: e.target.value.split(',').map((s) => s.trim()),
                      })
                    }
                    className="w-full p-2.5 rounded-xl border border-neutral-300 font-mono font-bold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">مواعيد وساعات العمل</label>
                  <input
                    type="text"
                    value={tempCenterInfo.workingHours}
                    onChange={(e) => setTempCenterInfo({ ...tempCenterInfo, workingHours: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-neutral-300"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-md"
                >
                  حفظ كافة التعديلات
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};

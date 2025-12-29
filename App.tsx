
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Student, Subject, GradesData, ExtrasData, Settings, Tab, 
  Grade, StudentExtra 
} from './types';
import Dashboard from './components/Dashboard';
import StudentManager from './components/StudentManager';
import SubjectManager from './components/SubjectManager';
import GradingSheet from './components/GradingSheet';
import ExtraManager from './components/ExtraManager';
import ReportCard from './components/ReportCard';
import SettingsPanel from './components/SettingsPanel';
import ToolsPanel from './components/ToolsPanel';
import { 
  LayoutDashboard, Users, BookOpen, GraduationCap, 
  Heart, CalendarCheck, FileText, Settings as SettingsIcon, 
  LogOut, Wrench, ChevronDown, Menu, X, Sparkles
} from 'lucide-react';

const App: React.FC = () => {
  // --- Auth State ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');

  // --- Global Data State ---
  const [students, setStudents] = useState<Student[]>(() => JSON.parse(localStorage.getItem('rdm_v2_students') || '[]'));
  const [subjects, setSubjects] = useState<Subject[]>(() => JSON.parse(localStorage.getItem('rdm_v2_subjects') || '[]'));
  const [grades, setGrades] = useState<GradesData>(() => JSON.parse(localStorage.getItem('rdm_v2_grades') || '{}'));
  const [extras, setExtras] = useState<ExtrasData>(() => JSON.parse(localStorage.getItem('rdm_v2_extras') || '{}'));
  const [settings, setSettings] = useState<Settings>(() => JSON.parse(localStorage.getItem('rdm_v2_settings') || JSON.stringify({
    madrasah: "Madrasah Al-Uswah",
    alamat: "Jl. Pendidikan No. 01, Banjarnegara",
    kepala: "Drs. H. Ahmad Fauzi",
    nipKepala: "1975000000000001",
    wali: "Ustadzah Khadijah",
    nipWali: "1988000000000002",
    tanggal: "21 Desember 2024",
    kota: "Banjarnegara",
    logoLeft: "",
    logoRight: ""
  })));

  // --- UI State ---
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubjectId, setActiveSubjectId] = useState<string | null>(null);

  // --- Persistence ---
  useEffect(() => {
    localStorage.setItem('rdm_v2_students', JSON.stringify(students));
    localStorage.setItem('rdm_v2_subjects', JSON.stringify(subjects));
    localStorage.setItem('rdm_v2_grades', JSON.stringify(grades));
    localStorage.setItem('rdm_v2_extras', JSON.stringify(extras));
    localStorage.setItem('rdm_v2_settings', JSON.stringify(settings));
  }, [students, subjects, grades, extras, settings]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setIsLoggedIn(true);
    } else {
      alert("Kredensial salah!");
    }
  };

  const logout = () => {
    if(confirm("Keluar dari aplikasi?")) setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-emerald-950 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 text-center">
          <div className="w-20 h-20 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
            <GraduationCap className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase mb-2">
            RDM <span className="text-emerald-600">PRO</span>
          </h1>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
            Sistem Manajemen Madrasah v2.0
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold outline-none focus:border-emerald-500" 
              placeholder="Username" 
            />
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-xl font-bold outline-none focus:border-emerald-500" 
              placeholder="Password" 
            />
            <button 
              type="submit"
              className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold shadow-lg uppercase tracking-widest mt-4 hover:bg-emerald-700 transition"
            >
              Masuk
            </button>
          </form>
        </div>
      </div>
    );
  }

  const NavItem: React.FC<{ tab: Tab; icon: React.ReactNode; label: string; sub?: boolean }> = ({ tab, icon, label, sub }) => {
    const isActive = activeTab === tab;
    return (
      <button
        onClick={() => {
          setActiveTab(tab);
          setMobileMenuOpen(false);
        }}
        className={`w-full flex items-center gap-3 p-3 rounded-xl font-bold text-sm transition-all ${
          isActive 
            ? 'bg-emerald-600 text-white shadow-lg' 
            : sub ? 'text-emerald-100/60 hover:text-white hover:bg-white/5 ml-4' : 'text-emerald-100/70 hover:bg-white/5'
        }`}
      >
        {icon}
        <span className="truncate">{label}</span>
      </button>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Desktop */}
      <aside className={`no-print hidden lg:flex flex-col bg-emerald-900 transition-all duration-300 ${sidebarOpen ? 'w-72' : 'w-20'} p-6`}>
        <div className="flex items-center gap-3 mb-10 overflow-hidden">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shrink-0">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          {sidebarOpen && <span className="font-black text-white text-2xl tracking-tighter">RDM<span className="text-emerald-400 font-light">PRO</span></span>}
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto pr-1">
          <NavItem tab="dashboard" icon={<LayoutDashboard size={20}/>} label="Dashboard" />
          
          <div className={`pt-4 pb-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest ${sidebarOpen ? 'ml-2' : 'hidden'}`}>
            Data Master
          </div>
          <NavItem tab="santri" icon={<Users size={20}/>} label="Data Santri" />
          <NavItem tab="mapel" icon={<BookOpen size={20}/>} label="Atur Mapel" />
          <NavItem tab="tools" icon={<Wrench size={20}/>} label="Tools Data" />

          <div className={`pt-4 pb-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest ${sidebarOpen ? 'ml-2' : 'hidden'}`}>
            Input Nilai
          </div>
          <NavItem tab="grading" icon={<GraduationCap size={20}/>} label="Penilaian" />
          <NavItem tab="behavior" icon={<Heart size={20}/>} label="Sikap" />
          <NavItem tab="attendance" icon={<CalendarCheck size={20}/>} label="Presensi" />
          <NavItem tab="notes" icon={<FileText size={20}/>} label="Catatan" />

          <div className={`pt-4 pb-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest ${sidebarOpen ? 'ml-2' : 'hidden'}`}>
            Laporan
          </div>
          <NavItem tab="rapor" icon={<FileText size={20}/>} label="Cetak Rapor" />
          <NavItem tab="settings" icon={<SettingsIcon size={20}/>} label="Pengaturan" />
        </div>

        <button 
          onClick={logout}
          className="mt-6 flex items-center gap-3 p-3 rounded-xl font-bold text-sm text-rose-400 hover:bg-rose-500/10 transition-all w-full"
        >
          <LogOut size={20} />
          {sidebarOpen && <span>Keluar Sesi</span>}
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="no-print h-20 bg-white border-b flex items-center justify-between px-6 lg:px-10 shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-2 text-slate-600">
              <Menu size={24} />
            </button>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hidden lg:block p-2 text-slate-400 hover:text-emerald-600 transition">
              <Menu size={24} />
            </button>
            <h2 className="font-black text-slate-800 uppercase tracking-widest text-sm hidden md:block">
              {activeTab}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-black text-slate-800">{settings.wali}</p>
              <p className="text-[10px] font-bold text-emerald-600 uppercase">Wali Kelas Aktif</p>
            </div>
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center border-2 border-emerald-500 shadow-sm">
               <Users className="text-emerald-600 w-5 h-5" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {activeTab === 'dashboard' && (
            <Dashboard 
              students={students} 
              subjects={subjects} 
              grades={grades} 
              onSwitchTab={setActiveTab}
            />
          )}
          {activeTab === 'santri' && (
            <StudentManager 
              students={students} 
              setStudents={setStudents} 
            />
          )}
          {activeTab === 'mapel' && (
            <SubjectManager 
              subjects={subjects} 
              setSubjects={setSubjects} 
            />
          )}
          {activeTab === 'grading' && (
            <GradingSheet 
              students={students} 
              subjects={subjects} 
              grades={grades} 
              setGrades={setGrades} 
            />
          )}
          {activeTab === 'behavior' && (
            <ExtraManager 
              type="behavior" 
              students={students} 
              extras={extras} 
              setExtras={setExtras} 
            />
          )}
          {activeTab === 'attendance' && (
            <ExtraManager 
              type="attendance" 
              students={students} 
              extras={extras} 
              setExtras={setExtras} 
            />
          )}
          {activeTab === 'notes' && (
            <ExtraManager 
              type="notes" 
              students={students} 
              extras={extras} 
              setExtras={setExtras}
              subjects={subjects}
              grades={grades}
            />
          )}
          {activeTab === 'rapor' && (
            <ReportCard 
              students={students} 
              subjects={subjects} 
              grades={grades} 
              extras={extras} 
              settings={settings} 
            />
          )}
          {activeTab === 'settings' && (
            <SettingsPanel 
              settings={settings} 
              setSettings={setSettings} 
            />
          )}
          {activeTab === 'tools' && (
            <ToolsPanel 
              students={students}
              setStudents={setStudents}
              subjects={subjects}
              setSubjects={setSubjects}
              grades={grades}
              setGrades={setGrades}
              extras={extras}
              setExtras={setExtras}
              settings={settings}
              setSettings={setSettings}
            />
          )}
        </div>
      </main>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-emerald-950/90 p-6">
          <div className="flex justify-between items-center mb-10">
            <span className="font-black text-white text-2xl tracking-tighter">RDM<span className="text-emerald-400 font-light">PRO</span></span>
            <button onClick={() => setMobileMenuOpen(false)} className="text-white">
              <X size={24} />
            </button>
          </div>
          <div className="space-y-4">
            <NavItem tab="dashboard" icon={<LayoutDashboard size={20}/>} label="Dashboard" />
            <NavItem tab="santri" icon={<Users size={20}/>} label="Data Santri" />
            <NavItem tab="grading" icon={<GraduationCap size={20}/>} label="Penilaian" />
            <NavItem tab="rapor" icon={<FileText size={20}/>} label="Cetak Rapor" />
            <NavItem tab="settings" icon={<SettingsIcon size={20}/>} label="Pengaturan" />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

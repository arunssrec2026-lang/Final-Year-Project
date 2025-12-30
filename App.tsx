
import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Scan, 
  Trophy, 
  TrendingUp, 
  MapPin, 
  User, 
  Info,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { LanguageCode } from './types';
import { TRANSLATIONS, MOCK_ATTENDANCE } from './constants';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { Navigation } from './components/Navigation';
import { AttendanceCard } from './components/AttendanceCard';
import { getAttendanceInsights } from './services/geminiService';

const App: React.FC = () => {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [insights, setInsights] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const t = TRANSLATIONS[lang];

  const chartData = [
    { name: 'Mon', count: 4 },
    { name: 'Tue', count: 3 },
    { name: 'Wed', count: 5 },
    { name: 'Thu', count: 2 },
    { name: 'Fri', count: 4 },
  ];

  const pieData = [
    { name: 'Present', value: 85, color: '#22c55e' },
    { name: 'Absent', value: 10, color: '#ef4444' },
    { name: 'Late', value: 5, color: '#f97316' },
  ];

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    const result = await getAttendanceInsights(MOCK_ATTENDANCE.class, lang);
    setInsights(result);
    setIsAnalyzing(false);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Hello, Alex! 👋</h2>
                <p className="text-sm text-gray-500">Welcome to your campus portal</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">
                AS
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-3xl text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-[-10px] right-[-10px] bg-white opacity-10 w-20 h-20 rounded-full" />
                <TrendingUp className="mb-2" size={24} />
                <p className="text-xs opacity-80 uppercase tracking-wider font-semibold">Attendance</p>
                <h3 className="text-2xl font-bold">92%</h3>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-3xl text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-[-10px] right-[-10px] bg-white opacity-10 w-20 h-20 rounded-full" />
                <Trophy className="mb-2" size={24} />
                <p className="text-xs opacity-80 uppercase tracking-wider font-semibold">Credits</p>
                <h3 className="text-2xl font-bold">24.5</h3>
              </div>
            </div>

            {/* Attendance Analytics Preview */}
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">{t.stats}</h3>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                    <Tooltip cursor={{ fill: 'transparent' }} />
                    <Bar dataKey="count" radius={[10, 10, 10, 10]} barSize={20}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#8b5cf6'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Smart Insights Button */}
            <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-3xl">
              <div className="flex items-center space-x-3 mb-3">
                <div className="bg-indigo-600 p-2 rounded-xl text-white">
                  <Sparkles size={20} />
                </div>
                <h3 className="font-bold text-indigo-900">{t.insights}</h3>
              </div>
              {insights ? (
                <div className="text-sm text-indigo-800 leading-relaxed bg-white/50 p-3 rounded-2xl border border-indigo-200">
                  {insights.split('\n').map((line, i) => (
                    <p key={i} className="mb-2 last:mb-0">{line}</p>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-indigo-700 mb-4">Leverage Gemini AI to analyze your attendance patterns and optimize your schedule.</p>
              )}
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-2xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>{t.loading}</span>
                  </div>
                ) : (
                  <>
                    <Sparkles size={18} />
                    <span>{t.getInsights}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        );

      case 'class':
      case 'library':
      case 'staff':
        const records = MOCK_ATTENDANCE[activeTab === 'class' ? 'class' : activeTab === 'library' ? 'library' : 'staff'] || [];
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {activeTab === 'class' ? t.classAttendance : 
                 activeTab === 'library' ? t.libraryAttendance : t.staffAttendance}
              </h2>
              <button className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg hover:scale-110 transition-transform">
                <Plus size={24} />
              </button>
            </div>

            {/* Real-time check-in simulation */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-6 text-center">
              <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-blue-200">
                <Scan size={40} className="text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Smart QR Check-In</h3>
              <p className="text-sm text-gray-500 mb-4">Point your camera at the session QR code to mark attendance.</p>
              <button className="bg-gray-800 text-white px-8 py-3 rounded-2xl font-bold w-full shadow-lg active:scale-95 transition-all">
                {t.checkIn}
              </button>
            </div>

            <h3 className="font-bold text-gray-700 text-lg mb-4">{t.attendanceHistory}</h3>
            {records.length > 0 ? (
              records.map((r) => <AttendanceCard key={r.id} record={r} t={t} />)
            ) : (
              <div className="text-center py-12 text-gray-400">
                <Info size={40} className="mx-auto mb-2 opacity-20" />
                {t.noData}
              </div>
            )}
          </div>
        );

      case 'stats':
        return (
          <div className="space-y-6 pb-20">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.stats}</h2>
            
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-700 mb-4">Weekly Engagement</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-700 mb-4">Overall Split</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 mt-2">
                {pieData.map(item => (
                  <div key={item.name} className="flex items-center space-x-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-gray-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.settings}</h2>
            
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-50 flex items-center space-x-4">
                <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                  <User size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Profile</p>
                  <p className="font-semibold text-gray-800">Alex Shepherd</p>
                </div>
                <ChevronRight size={20} className="text-gray-300" />
              </div>
              
              <div className="p-4 border-b border-gray-50 flex items-center space-x-4">
                <div className="bg-orange-100 p-2 rounded-full text-orange-600">
                  <MapPin size={20} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500">Campus Location</p>
                  <p className="font-semibold text-gray-800">Main Campus - Block A</p>
                </div>
                <ChevronRight size={20} className="text-gray-300" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-700 mb-4">{t.selectLanguage}</h3>
              <LanguageSwitcher currentLang={lang} onLangChange={setLang} />
            </div>

            <div className="text-center py-6">
              <p className="text-xs text-gray-400">Smart Attendance Tracking System v2.4.0</p>
              <p className="text-[10px] text-gray-300 mt-1 uppercase tracking-widest">Real-Time Analytics for Smarter Campuses</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative pb-24">
      {/* Top Header */}
      <header className="px-6 pt-8 pb-4 bg-white/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between border-b border-gray-100">
        <h1 className="text-xl font-extrabold text-blue-600 tracking-tight">
          Smart<span className="text-gray-800">Campus</span>
        </h1>
        <div className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-500 uppercase">
          {lang}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="px-6 pt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {renderTabContent()}
      </main>

      {/* Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} t={t} />

      {/* Background Decorative blobs */}
      <div className="fixed top-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2" />
      <div className="fixed bottom-0 right-0 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl -z-10 translate-x-1/2 translate-y-1/2" />
    </div>
  );
};

export default App;

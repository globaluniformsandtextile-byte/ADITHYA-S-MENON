import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../App';
import { Calendar, Clock } from 'lucide-react';
import { format } from 'date-fns';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user } = useContext(AuthContext);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 p-4 md:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-black text-indigo-600 tracking-tighter mr-4">BQOS APP</h1>
            <div className="h-8 w-px bg-slate-200 hidden md:block"></div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-black text-slate-900 uppercase tracking-tight">{user?.username}</span>
            </div>
          </div>
          <div className="flex items-center gap-6 text-slate-500">
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg">
              <Calendar size={16} className="text-indigo-500" />
              <span className="text-sm font-semibold">{format(time, 'EEE, MMM dd, yyyy')}</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg">
              <Clock size={16} className="text-indigo-500" />
              <span className="text-sm font-semibold">{format(time, 'HH:mm:ss')}</span>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}

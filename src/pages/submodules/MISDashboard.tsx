import React, { useState, useEffect } from 'react';
import { ArrowLeft, BarChart3, TrendingUp, Download, Calendar, Factory, FileText, Users, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie } from 'recharts';
import { format } from 'date-fns';

interface MISDashboardProps {
  reportType: string;
  onBack: () => void;
}

export default function MISDashboard({ reportType, onBack }: MISDashboardProps) {
  const [data, setData] = useState<any[]>([]);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  useEffect(() => {
    // Load some data for visualization
    const saved = localStorage.getItem('bqos_endline_reports');
    if (saved) setData(JSON.parse(saved));
  }, []);

  const getTitle = () => {
    switch (reportType) {
      case 'C1': return 'DAILY REPORTS';
      case 'C2': return 'PRODUCTION SUMMERY';
      case 'C3': return 'QUALITY ANALYSIS';
      case 'C4': return 'DEFECT REPORT';
      case 'C5': return 'FACTORY PERFOMANCE';
      case 'C6': return 'AUDIT SUMMARY';
      case 'C8': return 'WORKER ANALYSIS';
      case 'C9': return 'MATERIAL ANALYSIS';
      default: return 'MIS DASHBOARD';
    }
  };

  const chartData = data.map(d => ({
    name: format(new Date(d.timestamp), 'HH:mm'),
    pass: d.passCount,
    fail: d.failCount,
    rework: d.reworkCount,
  }));

  const renderContent = () => {
    switch (reportType) {
      case 'C3': // Quality Analysis
        return (
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-200 h-[500px]">
              <h3 className="text-xl font-black text-slate-800 mb-8 flex items-center gap-2">
                <TrendingUp size={24} className="text-indigo-600" />
                QUALITY TREND ANALYSIS
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} fontWeight="bold" />
                  <YAxis stroke="#94a3b8" fontSize={12} fontWeight="bold" />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ fontWeight: 'bold' }}
                  />
                  <Line type="monotone" dataKey="pass" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981' }} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="rework" stroke="#f59e0b" strokeWidth={4} dot={{ r: 6, fill: '#f59e0b' }} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="fail" stroke="#ef4444" strokeWidth={4} dot={{ r: 6, fill: '#ef4444' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      case 'C2': // Production Summary
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-200 h-[400px]">
              <h3 className="text-xl font-black text-slate-800 mb-8 flex items-center gap-2">
                <Factory size={24} className="text-indigo-600" />
                UNIT-WISE PRODUCTION
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData.slice(0, 5)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} fontWeight="bold" />
                  <YAxis stroke="#94a3b8" fontSize={12} fontWeight="bold" />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="pass" fill="#6366f1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-200 flex flex-col items-center justify-center">
              <div className="text-center">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Total Production</p>
                <p className="text-6xl font-black text-indigo-600">
                  {data.reduce((acc, curr) => acc + curr.passCount, 0)}
                </p>
                <p className="text-sm font-bold text-slate-500 mt-4">Pieces Checked Today</p>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center p-20 text-slate-300">
            <BarChart3 size={80} className="mb-6 opacity-10" />
            <p className="text-xl font-black uppercase tracking-widest">Analysis Module Under Development</p>
            <p className="text-sm font-medium text-slate-400 mt-2">Connecting to live data sources...</p>
          </div>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors">
          <ArrowLeft size={20} />
          Back to Submodules
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-amber-100">
            <BarChart3 size={20} />
          </div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">{getTitle()}</h2>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px] space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={14} />
            Start Date
          </label>
          <input
            type="date"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 outline-none"
          />
        </div>
        <div className="flex-1 min-w-[200px] space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Calendar size={14} />
            End Date
          </label>
          <input
            type="date"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 outline-none"
          />
        </div>
        <button className="px-8 py-3 bg-amber-500 text-white font-black rounded-xl shadow-lg shadow-amber-100 hover:bg-amber-600 transition-all flex items-center gap-2 uppercase tracking-widest text-xs">
          <Download size={18} />
          Download PDF
        </button>
      </div>

      {renderContent()}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, Download, Table, Filter, Calendar } from 'lucide-react';
import { format } from 'date-fns';

interface DatabaseViewerProps {
  reportType: string;
  onBack: () => void;
}

export default function DatabaseViewer({ reportType, onBack }: DatabaseViewerProps) {
  const [data, setData] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  useEffect(() => {
    let storageKey = '';
    switch (reportType) {
      case 'B1': storageKey = 'bqos_material_reports'; break;
      case 'B2': storageKey = 'bqos_cutting_reports'; break;
      case 'B3': storageKey = 'bqos_inline_reports'; break;
      case 'B4': storageKey = 'bqos_endline_reports'; break;
      case 'B5': storageKey = 'bqos_aql_reports'; break;
      case 'B6': storageKey = 'bqos_final_audit_reports'; break;
    }
    
    if (storageKey) {
      const saved = localStorage.getItem(storageKey);
      if (saved) setData(JSON.parse(saved));
    }
  }, [reportType]);

  const filteredData = data.filter(item => {
    const matchesSearch = Object.values(item).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    );
    const matchesDate = !dateFilter || (item.timestamp && item.timestamp.startsWith(dateFilter));
    return matchesSearch && matchesDate;
  });

  const handleDownload = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + Object.keys(filteredData[0] || {}).join(",") + "\n"
      + filteredData.map(row => Object.values(row).join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${reportType}_data_${format(new Date(), 'yyyyMMdd')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getTitle = () => {
    switch (reportType) {
      case 'B1': return 'MATERIAL INSPECTION DATA';
      case 'B2': return 'CUTTING QUALITY DATA';
      case 'B3': return 'INLINE QUALITY DATA';
      case 'B4': return 'ENDLINE QUALITY DATA';
      case 'B5': return 'AQL INSPECTION DATA';
      case 'B6': return 'FINAL AUDIT DATA';
      default: return 'DATA VIEWER';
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
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-100">
            <Table size={20} />
          </div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">{getTitle()}</h2>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 space-y-6">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Search size={14} />
              Search Records
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search by WO#, Style, User..."
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div className="w-full md:w-48 space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Calendar size={14} />
              Date Filter
            </label>
            <input
              type="date"
              value={dateFilter}
              onChange={e => setDateFilter(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <button
            onClick={handleDownload}
            className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center gap-2"
          >
            <Download size={20} />
            Download CSV
          </button>
        </div>

        <div className="overflow-x-auto border border-slate-100 rounded-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {filteredData.length > 0 && Object.keys(filteredData[0]).filter(k => k !== 'id' && k !== 'reworks' && k !== 'items').map(key => (
                  <th key={key} className="py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  {Object.entries(row).filter(([k]) => k !== 'id' && k !== 'reworks' && k !== 'items').map(([key, val], i) => (
                    <td key={i} className="py-4 px-4 text-xs font-bold text-slate-600">
                      {typeof val === 'string' && val.includes('T') ? format(new Date(val), 'MMM dd, HH:mm') : String(val)}
                    </td>
                  ))}
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-20 text-center text-slate-300 font-black uppercase tracking-widest">
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

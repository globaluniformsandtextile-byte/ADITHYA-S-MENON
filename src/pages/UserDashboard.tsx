import React, { useState, useContext } from 'react';
import { AuthContext } from '../App';
import { 
  FileEdit, Database, BarChart3, ChevronRight, ArrowLeft, 
  Package, Scissors, Activity, CheckCircle2, ClipboardCheck, Search, Download, FileText, TrendingUp, Users, Settings, Factory, AlertTriangle, UserCheck, Layers
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Submodule Components (Placeholders for now, will be implemented in separate files or sections)
import MaterialInspectionForm from './submodules/MaterialInspectionForm';
import CuttingQualityForm from './submodules/CuttingQualityForm';
import InlineQualityForm from './submodules/InlineQualityForm';
import EndlineQualityForm from './submodules/EndlineQualityForm';
import AQLInspectionForm from './submodules/AQLInspectionForm';
import FinalAuditForm from './submodules/FinalAuditForm';
import DatabaseViewer from './submodules/DatabaseViewer';
import MISDashboard from './submodules/MISDashboard';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function UserDashboard() {
  const { user } = useContext(AuthContext);
  const [activeSubmodule, setActiveSubmodule] = useState<string | null>(null);

  const submodules = [
    { id: 'A1', label: 'MATERIAL QUALITY INSPECTION', icon: Package, color: 'bg-blue-500' },
    { id: 'A2', label: 'CUTTING QUALITY', icon: Scissors, color: 'bg-orange-500' },
    { id: 'A3', label: 'INLINE QUALITY', icon: Activity, color: 'bg-emerald-500' },
    { id: 'A4', label: 'ENDLINE QUALITY', icon: CheckCircle2, color: 'bg-indigo-500' },
    { id: 'A5', label: 'AQL INSPECTION', icon: ClipboardCheck, color: 'bg-rose-500' },
    { id: 'A6', label: 'FINAL AUDIT', icon: UserCheck, color: 'bg-amber-500' },
  ];

  const stats = [
    { label: 'Inspections Today', value: '24', icon: ClipboardCheck, color: 'text-blue-600' },
    { label: 'Pass Rate', value: '98.2%', icon: CheckCircle2, color: 'text-emerald-600' },
    { label: 'Pending Audits', value: '5', icon: AlertTriangle, color: 'text-amber-600' },
  ];

  const isRestricted = (subId: string) => {
    const subNameMap: Record<string, string> = {
      'A1': 'A1-MATERIAL QUALITY INSPECTION',
      'A2': 'A2-CUTTING QUALITY',
      'A3': 'A3-INLINE QUALITY',
      'A4': 'A4-ENDLINE QUALITY',
      'A5': 'A5-AQL INSPECTION',
      'A6': 'A6-FINAL AUDIT'
    };
    return user?.restrictions?.includes(subNameMap[subId]);
  };

  const renderSubmoduleContent = () => {
    switch (activeSubmodule) {
      case 'A1': return <MaterialInspectionForm onBack={() => setActiveSubmodule(null)} />;
      case 'A2': return <CuttingQualityForm onBack={() => setActiveSubmodule(null)} />;
      case 'A3': return <InlineQualityForm onBack={() => setActiveSubmodule(null)} />;
      case 'A4': return <EndlineQualityForm onBack={() => setActiveSubmodule(null)} />;
      case 'A5': return <AQLInspectionForm onBack={() => setActiveSubmodule(null)} />;
      case 'A6': return <FinalAuditForm onBack={() => setActiveSubmodule(null)} />;
      default: return null;
    }
  };

  if (activeSubmodule) {
    return renderSubmoduleContent();
  }

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Data Entry <span className="text-indigo-600">Modules</span></h1>
        <p className="text-slate-500 font-medium">Select a submodule to begin your operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {submodules.map((sub) => {
          const restricted = isRestricted(sub.id);
          return (
            <button
              key={sub.id}
              disabled={restricted}
              onClick={() => setActiveSubmodule(sub.id)}
              className={cn(
                "group relative bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all text-left flex items-start gap-6",
                restricted && "opacity-50 grayscale cursor-not-allowed"
              )}
            >
              <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-600 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-inner">
                <sub.icon size={32} />
              </div>
              <div className="flex-1 pt-2">
                <p className="text-[10px] font-black text-indigo-500 mb-1 tracking-widest">{sub.id}</p>
                <h3 className="text-sm font-black text-slate-800 leading-tight group-hover:text-indigo-600 transition-colors uppercase tracking-tight">
                  {sub.label}
                </h3>
              </div>
              {restricted ? (
                <div className="absolute top-6 right-6 text-red-500">
                  <AlertTriangle size={20} />
                </div>
              ) : (
                <div className="mt-4 w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all">
                  <ChevronRight size={20} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

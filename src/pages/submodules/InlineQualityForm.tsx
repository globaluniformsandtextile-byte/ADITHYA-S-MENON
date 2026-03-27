import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../App';
import { WorkOrder } from '../../types';
import { ArrowLeft, Save, Activity, MapPin, ClipboardList, User, Settings, Scissors, Ruler, Layers, Factory } from 'lucide-react';

export default function InlineQualityForm({ onBack }: { onBack: () => void }) {
  const { user } = useContext(AuthContext);
  const [zone, setZone] = useState('KERALA');
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [selectedWOId, setSelectedWOId] = useState('');
  const [formData, setFormData] = useState({
    unit: '',
    defect: '',
    worker: '',
    machine: '',
    operation: '',
    size: '',
    cupSize: '',
  });

  const [dropdownSettings, setDropdownSettings] = useState<any>({
    zones: ['KERALA', 'TAMILNADU', 'BANGLORE'],
    units: ['UNIT 1', 'UNIT 2'],
    defects: ['STITCHING', 'MEASUREMENT', 'FABRIC', 'HOLE'],
    workers: ['WORKER 1', 'WORKER 2'],
    machines: ['M001', 'M002'],
    operations: ['SIDE SEAM', 'HEMMING', 'SIDE', 'HEM'],
    sizes: ['S', 'M', 'L', 'XL'],
    cupSizes: ['A', 'B', 'C']
  });

  useEffect(() => {
    const saved = localStorage.getItem('bqos_workorders');
    if (saved) {
      setWorkOrders(JSON.parse(saved));
    }
    const settings = localStorage.getItem('bqos_dropdown_settings');
    if (settings) {
      setDropdownSettings(JSON.parse(settings));
    }
  }, []);

  const filteredWOs = workOrders.filter(wo => wo.zone === zone);
  const selectedWO = workOrders.find(wo => wo.id === selectedWOId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWOId) return alert('Please select a workorder');
    
    const report = {
      id: Math.random().toString(36).substr(2, 9),
      zone,
      workOrderNumber: selectedWO?.workOrderNumber,
      ...formData,
      userCode: user?.userCode,
      timestamp: new Date().toISOString(),
    };

    const saved = localStorage.getItem('bqos_inline_reports');
    const reports = saved ? JSON.parse(saved) : [];
    localStorage.setItem('bqos_inline_reports', JSON.stringify([...reports, report]));
    
    alert('Inline Quality Report Submitted Successfully!');
    onBack();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors">
          <ArrowLeft size={20} />
          Back to Submodules
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
            <Activity size={20} />
          </div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">A3 - INLINE QUALITY INSPECTION</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <MapPin size={16} className="text-blue-500" />
              Select Zone
            </label>
            <select
              value={zone}
              onChange={e => {
                setZone(e.target.value);
                setSelectedWOId('');
              }}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              {dropdownSettings.zones.map((z: string) => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <ClipboardList size={16} className="text-blue-500" />
              Select Workorder
            </label>
            <select
              required
              value={selectedWOId}
              onChange={e => setSelectedWOId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              <option value="">-- Select Workorder --</option>
              {filteredWOs.map(wo => (
                <option key={wo.id} value={wo.id}>{wo.workOrderNumber} - {wo.style}</option>
              ))}
            </select>
          </div>
        </div>

        {selectedWO && (
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Style</p>
              <p className="text-sm font-black text-slate-800">{selectedWO.style}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Size Range</p>
              <p className="text-sm font-black text-slate-800">{selectedWO.sizeRange}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Qty</p>
              <p className="text-sm font-black text-slate-800">{selectedWO.quantity}</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Color</p>
              <p className="text-sm font-black text-slate-800">{selectedWO.color}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Factory size={16} className="text-blue-500" />
              Unit
            </label>
            <select
              required
              value={formData.unit}
              onChange={e => setFormData({ ...formData, unit: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              <option value="">Select Unit</option>
              {dropdownSettings.units.map((u: string) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Layers size={16} className="text-blue-500" />
              Defect
            </label>
            <select
              required
              value={formData.defect}
              onChange={e => setFormData({ ...formData, defect: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              <option value="">Select Defect</option>
              {dropdownSettings.defects.map((d: string) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <User size={16} className="text-blue-500" />
              Worker
            </label>
            <select
              required
              value={formData.worker}
              onChange={e => setFormData({ ...formData, worker: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              <option value="">Select Worker</option>
              {dropdownSettings.workers.map((w: string) => (
                <option key={w} value={w}>{w}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Settings size={16} className="text-blue-500" />
              Machine
            </label>
            <select
              required
              value={formData.machine}
              onChange={e => setFormData({ ...formData, machine: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              <option value="">Select Machine</option>
              {dropdownSettings.machines.map((m: string) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Scissors size={16} className="text-blue-500" />
              Operation
            </label>
            <select
              required
              value={formData.operation}
              onChange={e => setFormData({ ...formData, operation: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              <option value="">Select Operation</option>
              {dropdownSettings.operations.map((o: string) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Ruler size={16} className="text-blue-500" />
              Size
            </label>
            <select
              required
              value={formData.size}
              onChange={e => setFormData({ ...formData, size: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              <option value="">Select Size</option>
              {dropdownSettings.sizes.map((s: string) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Ruler size={16} className="text-blue-500" />
              Cup Size
            </label>
            <select
              required
              value={formData.cupSize}
              onChange={e => setFormData({ ...formData, cupSize: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white transition-all"
            >
              <option value="">Select Cup Size</option>
              {dropdownSettings.cupSizes.map((c: string) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <button
            type="submit"
            className="w-full md:w-auto px-12 py-4 bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
          >
            <Save size={20} />
            Submit Inline Report
          </button>
        </div>
      </form>
    </div>
  );
}

import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../App';
import { WorkOrder } from '../../types';
import { ArrowLeft, Save, CheckCircle2, MapPin, ClipboardList, User, Settings, Scissors, Ruler, Factory, Plus, Minus, AlertCircle, RefreshCw } from 'lucide-react';

interface ReworkEntry {
  defect: string;
  worker: string;
  operation: string;
  machine: string;
}

export default function EndlineQualityForm({ onBack }: { onBack: () => void }) {
  const { user } = useContext(AuthContext);
  const [zone, setZone] = useState('KERALA');
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [selectedWOId, setSelectedWOId] = useState('');
  
  // Counters
  const [bundleSize, setBundleSize] = useState(10);
  const [passCount, setPassCount] = useState(10);
  const [reworkCount, setReworkCount] = useState(0);
  const [failCount, setFailCount] = useState(0);
  
  // Form Data
  const [formData, setFormData] = useState({
    unit: '',
    size: '',
    cupSize: '',
    lineNo: '',
  });

  // Rework Queue
  const [reworks, setReworks] = useState<ReworkEntry[]>([]);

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

  const handleAddRework = () => {
    if (passCount > 0) {
      setPassCount(passCount - 1);
      setReworkCount(reworkCount + 1);
      setReworks([...reworks, { defect: '', worker: '', operation: '', machine: '' }]);
    }
  };

  const handleRemoveRework = (index: number) => {
    if (reworkCount > 0) {
      setPassCount(passCount + 1);
      setReworkCount(reworkCount - 1);
      setReworks(reworks.filter((_, i) => i !== index));
    }
  };

  const updateRework = (index: number, field: keyof ReworkEntry, value: string) => {
    const newReworks = [...reworks];
    newReworks[index] = { ...newReworks[index], [field]: value };
    setReworks(newReworks);
  };

  const handleFinalSubmit = () => {
    if (!selectedWOId) return alert('Please select a workorder');
    
    const report = {
      id: Math.random().toString(36).substr(2, 9),
      zone,
      workOrderNumber: selectedWO?.workOrderNumber,
      ...formData,
      passCount,
      reworkCount,
      failCount,
      reworks,
      userCode: user?.userCode,
      timestamp: new Date().toISOString(),
    };

    const saved = localStorage.getItem('bqos_endline_reports');
    const reports = saved ? JSON.parse(saved) : [];
    localStorage.setItem('bqos_endline_reports', JSON.stringify([...reports, report]));
    
    alert('Endline Quality Report Submitted Successfully!');
    // Reset counters for next bundle
    setPassCount(10);
    setReworkCount(0);
    setFailCount(0);
    setReworks([]);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors">
          <ArrowLeft size={20} />
          Back to Submodules
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
            <CheckCircle2 size={20} />
          </div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">A4 - ENDLINE QUALITY INSPECTION</h2>
        </div>
      </div>

      {/* Top Counter Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sticky top-0 z-30 bg-slate-50/80 backdrop-blur-md py-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Checked</p>
          <p className="text-2xl font-black text-slate-800">{bundleSize}</p>
        </div>
        <div className="bg-green-50 p-4 rounded-2xl border border-green-100 shadow-sm flex flex-col items-center justify-center">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-1">Pass</p>
          <p className="text-2xl font-black text-green-700">{passCount}</p>
        </div>
        <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 shadow-sm flex flex-col items-center justify-center">
          <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-1">Rework</p>
          <p className="text-2xl font-black text-orange-700">{reworkCount}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-2xl border border-red-100 shadow-sm flex flex-col items-center justify-center">
          <p className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-1">Fail</p>
          <p className="text-2xl font-black text-red-700">{failCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Config */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200 space-y-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Settings size={18} className="text-blue-500" />
              Configuration
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Zone</label>
                <select
                  value={zone}
                  onChange={e => setZone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white font-bold text-sm"
                >
                  {dropdownSettings.zones.map((z: string) => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Unit</label>
                <select
                  value={formData.unit}
                  onChange={e => setFormData({ ...formData, unit: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white font-bold text-sm"
                >
                  <option value="">Select Unit</option>
                  {dropdownSettings.units.map((u: string) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Workorder</label>
                <select
                  value={selectedWOId}
                  onChange={e => setSelectedWOId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white font-bold text-sm"
                >
                  <option value="">Select Workorder</option>
                  {filteredWOs.map(wo => (
                    <option key={wo.id} value={wo.id}>{wo.workOrderNumber} - {wo.style}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Size</label>
                  <select
                    value={formData.size}
                    onChange={e => setFormData({ ...formData, size: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white font-bold text-sm"
                  >
                    <option value="">Size</option>
                    {dropdownSettings.sizes.map((s: string) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Cup</label>
                  <select
                    value={formData.cupSize}
                    onChange={e => setFormData({ ...formData, cupSize: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white font-bold text-sm"
                  >
                    <option value="">Cup</option>
                    {dropdownSettings.cupSizes.map((c: string) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Line No</label>
                <input
                  type="text"
                  value={formData.lineNo}
                  onChange={e => setFormData({ ...formData, lineNo: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none font-bold text-sm"
                  placeholder="Enter Line No"
                />
              </div>
            </div>
          </div>

          <div className="bg-indigo-600 p-8 rounded-3xl shadow-xl text-white space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <CheckCircle2 size={18} />
              Bundle Actions
            </h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-white/10 p-4 rounded-2xl border border-white/20 text-center">
                <p className="text-xs font-bold uppercase tracking-widest opacity-60 mb-1">Current Pass</p>
                <p className="text-3xl font-black">PASS({passCount})</p>
              </div>
              <button
                onClick={handleAddRework}
                className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-2xl shadow-lg shadow-orange-900/20 transition-all flex items-center justify-center gap-3"
              >
                <Plus size={24} />
                REWORK
              </button>
              <button
                onClick={() => {
                  if (passCount > 0) {
                    setPassCount(passCount - 1);
                    setFailCount(failCount + 1);
                  }
                }}
                className="w-full py-4 bg-red-500 hover:bg-red-600 text-white font-black rounded-2xl shadow-lg shadow-red-900/20 transition-all flex items-center justify-center gap-3"
              >
                <AlertCircle size={24} />
                FAIL
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Rework Queue */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 min-h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                <RefreshCw size={22} className="text-orange-500" />
                REWORK QUEUE
              </h3>
              <span className="bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                {reworks.length} Pending
              </span>
            </div>

            <div className="flex-1 space-y-4">
              {reworks.map((rw, index) => (
                <div key={index} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4 relative group">
                  <button
                    onClick={() => handleRemoveRework(index)}
                    className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Minus size={20} />
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Defect</label>
                      <select
                        value={rw.defect}
                        onChange={e => updateRework(index, 'defect', e.target.value)}
                        className="w-full p-2 rounded-lg border border-slate-200 text-xs font-bold outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">Select Defect</option>
                        {dropdownSettings.defects.map((d: string) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Worker</label>
                      <select
                        value={rw.worker}
                        onChange={e => updateRework(index, 'worker', e.target.value)}
                        className="w-full p-2 rounded-lg border border-slate-200 text-xs font-bold outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">Select Worker</option>
                        {dropdownSettings.workers.map((w: string) => (
                          <option key={w} value={w}>{w}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Operation</label>
                      <select
                        value={rw.operation}
                        onChange={e => updateRework(index, 'operation', e.target.value)}
                        className="w-full p-2 rounded-lg border border-slate-200 text-xs font-bold outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">Select Op</option>
                        {dropdownSettings.operations.map((o: string) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Machine</label>
                      <select
                        value={rw.machine}
                        onChange={e => updateRework(index, 'machine', e.target.value)}
                        className="w-full p-2 rounded-lg border border-slate-200 text-xs font-bold outline-none focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">Select Mac</option>
                        {dropdownSettings.machines.map((m: string) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              ))}

              {reworks.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-300 py-20">
                  <CheckCircle2 size={64} className="mb-4 opacity-10" />
                  <p className="font-black text-sm uppercase tracking-widest">No Reworks in Queue</p>
                </div>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100">
              <button
                onClick={handleFinalSubmit}
                className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-3 uppercase tracking-widest"
              >
                <Save size={24} />
                Final Bundle Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

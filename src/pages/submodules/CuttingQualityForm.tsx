import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../App';
import { WorkOrder } from '../../types';
import { ArrowLeft, Save, Scissors, MapPin, ClipboardList, Hash, CheckCircle2, XCircle, FileText } from 'lucide-react';

export default function CuttingQualityForm({ onBack }: { onBack: () => void }) {
  const { user } = useContext(AuthContext);
  const [zone, setZone] = useState('KERALA');
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [selectedWOId, setSelectedWOId] = useState('');
  const [checkedQuantity, setCheckedQuantity] = useState(0);
  const [pass, setPass] = useState(0);
  const [fail, setFail] = useState(0);
  const [remarks, setRemarks] = useState('');

  const [dropdownSettings, setDropdownSettings] = useState<any>({
    zones: ['KERALA', 'TAMILNADU', 'BANGLORE']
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
      checkedQuantity,
      pass,
      fail,
      remarks,
      userCode: user?.userCode,
      timestamp: new Date().toISOString(),
    };

    const saved = localStorage.getItem('bqos_cutting_reports');
    const reports = saved ? JSON.parse(saved) : [];
    localStorage.setItem('bqos_cutting_reports', JSON.stringify([...reports, report]));
    
    alert('Cutting Quality Report Submitted Successfully!');
    onBack();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors">
          <ArrowLeft size={20} />
          Back to Submodules
        </button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
            <Scissors size={20} />
          </div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">A2 - CUTTING QUALITY INSPECTION</h2>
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
              <Hash size={16} className="text-blue-500" />
              Checked Quantity
            </label>
            <input
              type="number"
              required
              value={checkedQuantity || ''}
              onChange={e => setCheckedQuantity(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <CheckCircle2 size={16} className="text-green-500" />
              Pass
            </label>
            <input
              type="number"
              required
              value={pass || ''}
              onChange={e => setPass(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-green-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <XCircle size={16} className="text-red-500" />
              Fail
            </label>
            <input
              type="number"
              required
              value={fail || ''}
              onChange={e => setFail(Number(e.target.value))}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
            <FileText size={16} className="text-blue-500" />
            Remarks
          </label>
          <textarea
            value={remarks}
            onChange={e => setRemarks(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none h-24 transition-all"
            placeholder="Type any additional remarks here..."
          />
        </div>

        <div className="pt-6 border-t border-slate-100">
          <button
            type="submit"
            className="w-full md:w-auto px-12 py-4 bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
          >
            <Save size={20} />
            Submit Cutting Report
          </button>
        </div>
      </form>
    </div>
  );
}

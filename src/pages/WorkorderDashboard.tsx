import React, { useState, useEffect } from 'react';
import { WorkOrder } from '../types';
import { Save, ClipboardList, MapPin, Hash, Palette, Ruler, Package } from 'lucide-react';

export default function WorkorderDashboard() {
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(() => {
    const saved = localStorage.getItem('bqos_workorders');
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState<Partial<WorkOrder>>({
    zone: 'KERALA',
    workOrderNumber: '',
    style: '',
    sizeRange: '',
    quantity: 0,
    color: '',
  });

  useEffect(() => {
    localStorage.setItem('bqos_workorders', JSON.stringify(workOrders));
  }, [workOrders]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newWO: WorkOrder = {
      id: Math.random().toString(36).substr(2, 9),
      zone: formData.zone as any,
      workOrderNumber: formData.workOrderNumber!,
      style: formData.style!,
      sizeRange: formData.sizeRange!,
      quantity: Number(formData.quantity),
      color: formData.color!,
      createdAt: new Date().toISOString(),
    };
    setWorkOrders([...workOrders, newWO]);
    setFormData({
      zone: 'KERALA',
      workOrderNumber: '',
      style: '',
      sizeRange: '',
      quantity: 0,
      color: '',
    });
    alert('Workorder Submitted Successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100">
            <ClipboardList className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Workorder Dashboard</h1>
            <p className="text-slate-500 text-sm font-medium">Create and manage production workorders</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <MapPin size={16} className="text-indigo-500" />
                Select Zone
              </label>
              <select
                required
                value={formData.zone}
                onChange={e => setFormData({ ...formData, zone: e.target.value as any })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white transition-all"
              >
                <option value="KERALA">KERALA</option>
                <option value="TAMILNADU">TAMILNADU</option>
                <option value="BANGLORE">BANGLORE</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <Hash size={16} className="text-indigo-500" />
                Workorder Number
              </label>
              <input
                type="number"
                required
                value={formData.workOrderNumber}
                onChange={e => setFormData({ ...formData, workOrderNumber: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="Enter numbers only"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <Palette size={16} className="text-indigo-500" />
                Style
              </label>
              <input
                type="text"
                required
                value={formData.style}
                onChange={e => setFormData({ ...formData, style: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="Enter style name"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <Ruler size={16} className="text-indigo-500" />
                Size Range
              </label>
              <input
                type="text"
                required
                value={formData.sizeRange}
                onChange={e => setFormData({ ...formData, sizeRange: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="e.g. S-XXL"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <Package size={16} className="text-indigo-500" />
                Quantity
              </label>
              <input
                type="number"
                required
                value={formData.quantity || ''}
                onChange={e => setFormData({ ...formData, quantity: Number(e.target.value) })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="Enter total quantity"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <Palette size={16} className="text-indigo-500" />
                Color
              </label>
              <input
                type="text"
                required
                value={formData.color}
                onChange={e => setFormData({ ...formData, color: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                placeholder="Enter color"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2"
            >
              <Save size={20} />
              Submit Workorder
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8 bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Workorders</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="py-4 px-2 text-xs font-bold text-slate-400 uppercase tracking-widest">Zone</th>
                <th className="py-4 px-2 text-xs font-bold text-slate-400 uppercase tracking-widest">WO #</th>
                <th className="py-4 px-2 text-xs font-bold text-slate-400 uppercase tracking-widest">Style</th>
                <th className="py-4 px-2 text-xs font-bold text-slate-400 uppercase tracking-widest">Qty</th>
                <th className="py-4 px-2 text-xs font-bold text-slate-400 uppercase tracking-widest">Color</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {workOrders.slice(-5).reverse().map((wo) => (
                <tr key={wo.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-2 text-sm font-bold text-indigo-600">{wo.zone}</td>
                  <td className="py-4 px-2 text-sm font-bold text-slate-700">{wo.workOrderNumber}</td>
                  <td className="py-4 px-2 text-sm font-medium text-slate-600">{wo.style}</td>
                  <td className="py-4 px-2 text-sm font-bold text-slate-700">{wo.quantity}</td>
                  <td className="py-4 px-2 text-sm font-medium text-slate-600">{wo.color}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

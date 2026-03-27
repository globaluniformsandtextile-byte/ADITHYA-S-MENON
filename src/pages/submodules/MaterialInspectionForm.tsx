import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../App';
import { ArrowLeft, Plus, Trash2, Save, Package, Calendar, Hash, FileText } from 'lucide-react';
import { format } from 'date-fns';

export default function MaterialInspectionForm({ onBack }: { onBack: () => void }) {
  const { user } = useContext(AuthContext);
  const [grn, setGrn] = useState('');
  const [billDate, setBillDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [checkingDate, setCheckingDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [items, setItems] = useState<{ slNo: number; item: string; totalQuantity: number; pass: number; fail: number }[]>([]);
  const [remark, setRemark] = useState('');
  const [dropdownSettings, setDropdownSettings] = useState<any>({
    items: ['ITEM 1', 'ITEM 2']
  });

  useEffect(() => {
    const settings = localStorage.getItem('bqos_dropdown_settings');
    if (settings) {
      setDropdownSettings(JSON.parse(settings));
    }
  }, []);

  const addItem = () => {
    setItems([...items, { slNo: items.length + 1, item: '', totalQuantity: 0, pass: 0, fail: 0 }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index).map((item, i) => ({ ...item, slNo: i + 1 })));
  };

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return alert('Please add at least one item');
    
    const report = {
      id: Math.random().toString(36).substr(2, 9),
      grn,
      billDate,
      checkingDate,
      items,
      remark,
      userCode: user?.userCode,
      timestamp: new Date().toISOString(),
    };

    const saved = localStorage.getItem('bqos_material_reports');
    const reports = saved ? JSON.parse(saved) : [];
    localStorage.setItem('bqos_material_reports', JSON.stringify([...reports, report]));
    
    alert('Material Inspection Report Submitted Successfully!');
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
            <Package size={20} />
          </div>
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">A1 - MATERIAL QUALITY INSPECTION</h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Hash size={16} className="text-blue-500" />
              GRN Number
            </label>
            <input
              type="text"
              required
              value={grn}
              onChange={e => setGrn(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Type GRN"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Calendar size={16} className="text-blue-500" />
              Bill Date
            </label>
            <input
              type="date"
              required
              value={billDate}
              onChange={e => setBillDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
              <Calendar size={16} className="text-blue-500" />
              Checking Date
            </label>
            <input
              type="date"
              required
              value={checkingDate}
              onChange={e => setCheckingDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-800">Inspection Items</h3>
            <button
              type="button"
              onClick={addItem}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-xl font-bold text-sm hover:bg-blue-600 transition-all shadow-lg shadow-blue-100"
            >
              <Plus size={18} />
              Add Item
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-100 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">SL No</th>
                  <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Item Name</th>
                  <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Total Qty</th>
                  <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Pass</th>
                  <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Fail</th>
                  <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {items.map((item, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-4 text-sm font-bold text-slate-500">{item.slNo}</td>
                    <td className="py-4 px-4">
                      <select
                        required
                        value={item.item}
                        onChange={e => updateItem(index, 'item', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      >
                        <option value="">Select Item</option>
                        {dropdownSettings.items.map((it: string) => (
                          <option key={it} value={it}>{it}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-4 px-4">
                      <input
                        type="number"
                        required
                        value={item.totalQuantity || ''}
                        onChange={e => updateItem(index, 'totalQuantity', Number(e.target.value))}
                        className="w-24 px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      />
                    </td>
                    <td className="py-4 px-4">
                      <input
                        type="number"
                        required
                        value={item.pass || ''}
                        onChange={e => updateItem(index, 'pass', Number(e.target.value))}
                        className="w-24 px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      />
                    </td>
                    <td className="py-4 px-4">
                      <input
                        type="number"
                        required
                        value={item.fail || ''}
                        onChange={e => updateItem(index, 'fail', Number(e.target.value))}
                        className="w-24 px-3 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      />
                    </td>
                    <td className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400 font-medium italic">
                      No items added yet. Click "+ Add Item" to begin.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
            <FileText size={16} className="text-blue-500" />
            Remarks
          </label>
          <textarea
            value={remark}
            onChange={e => setRemark(e.target.value)}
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
            Submit Material Report
          </button>
        </div>
      </form>
    </div>
  );
}

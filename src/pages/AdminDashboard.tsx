import React, { useState, useEffect, useContext } from 'react';
import { User, UserRole } from '../types';
import { 
  Users, UserPlus, UserCog, ShieldCheck, UserMinus, 
  Settings2, LogOut, Eye, EyeOff, Save, Trash2, Plus, X
} from 'lucide-react';
import { AuthContext } from '../App';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type AdminTab = 'USER_DETAILS' | 'ADD_USER' | 'EDIT_USER' | 'RESTRICTIONS' | 'DELETE_USER' | 'DROPDOWN_SETTINGS';

export default function AdminDashboard() {
  const { logout, user: currentUser } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState<AdminTab>('USER_DETAILS');
  const [showPasswords, setShowPasswords] = useState(false);
  
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('bqos_users_list');
    return saved ? JSON.parse(saved) : [
      { userCode: 'U001', username: 'user1', password: 'pass1', role: 'USER', location: 'KERALA', restrictions: [] },
      { userCode: 'A001', username: 'admin', password: 'admin123', role: 'ADMIN', location: 'HEAD OFFICE', restrictions: [] },
      { userCode: 'W001', username: 'workorder', password: 'wo123', role: 'WORKORDER', location: 'KERALA', restrictions: [] },
    ];
  });

  const [newUser, setNewUser] = useState<Partial<User>>({
    role: 'USER',
    location: '',
    username: '',
    password: '',
  });

  const [selectedUserCode, setSelectedUserCode] = useState('');
  const [editUser, setEditUser] = useState<Partial<User>>({});
  const [deleteReason, setDeleteReason] = useState('');

  // Dropdown Settings State
  const [dropdownSettings, setDropdownSettings] = useState(() => {
    const saved = localStorage.getItem('bqos_dropdown_settings');
    return saved ? JSON.parse(saved) : {
      zones: ['KERALA', 'TAMILNADU', 'BANGLORE'],
      units: ['UNIT 1', 'UNIT 2'],
      defects: ['STITCHING', 'MEASUREMENT', 'FABRIC', 'HOLE'],
      workers: ['WORKER 1', 'WORKER 2'],
      machines: ['M001', 'M002'],
      operations: ['SIDE SEAM', 'HEMMING', 'SIDE', 'HEM'],
      sizes: ['S', 'M', 'L', 'XL'],
      cupSizes: ['A', 'B', 'C'],
      items: ['ITEM 1', 'ITEM 2']
    };
  });

  useEffect(() => {
    localStorage.setItem('bqos_users_list', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('bqos_dropdown_settings', JSON.stringify(dropdownSettings));
  }, [dropdownSettings]);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const userCode = `U${String(users.length + 1).padStart(3, '0')}`;
    const user: User = {
      userCode,
      username: newUser.username!,
      password: newUser.password!,
      role: newUser.role as UserRole,
      location: newUser.location!,
      restrictions: [],
    };
    setUsers([...users, user]);
    setNewUser({ role: 'USER', location: '', username: '', password: '' });
    alert(`User Created Successfully! User Code: ${userCode}`);
    setActiveTab('USER_DETAILS');
  };

  const handleEditUser = (e: React.FormEvent) => {
    e.preventDefault();
    setUsers(users.map(u => u.userCode === selectedUserCode ? { ...u, ...editUser } : u));
    alert('User Updated Successfully!');
    setActiveTab('USER_DETAILS');
  };

  const handleDeleteUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteReason) return alert('Please provide a reason for deletion');
    setUsers(users.filter(u => u.userCode !== selectedUserCode));
    setSelectedUserCode('');
    setDeleteReason('');
    alert('User Deleted Successfully!');
    setActiveTab('USER_DETAILS');
  };

  const toggleRestriction = (submodule: string) => {
    const userToUpdate = users.find(u => u.userCode === selectedUserCode);
    if (!userToUpdate) return;
    
    const currentRestrictions = userToUpdate.restrictions || [];
    const newRestrictions = currentRestrictions.includes(submodule)
      ? currentRestrictions.filter(r => r !== submodule)
      : [...currentRestrictions, submodule];
    
    setUsers(users.map(u => u.userCode === selectedUserCode ? { ...u, restrictions: newRestrictions } : u));
  };

  const submodules = [
    'A1-MATERIAL QUALITY INSPECTION', 'A2-CUTTING QUALITY', 'A3-INLINE QUALITY', 'A4-ENDLINE QUALITY', 'A5-AQL INSPECTION', 'A6-FINAL AUDIT'
  ];

  const sidebarItems = [
    { id: 'USER_DETAILS', icon: Users, label: 'USER DETAILS' },
    { id: 'ADD_USER', icon: UserPlus, label: 'ADD USER' },
    { id: 'EDIT_USER', icon: UserCog, label: 'EDIT USER' },
    { id: 'RESTRICTIONS', icon: ShieldCheck, label: 'RESTRICTIONS' },
    { id: 'DELETE_USER', icon: UserMinus, label: 'DELETE USER' },
    { id: 'DROPDOWN_SETTINGS', icon: Settings2, label: 'DROPDOWN SETTINGS' },
  ];

  return (
    <div className="flex flex-col min-h-full bg-slate-50 font-['Montserrat']">
      {/* Horizontal Navigation */}
      <nav className="flex flex-wrap items-center gap-2 p-4 bg-white border-b border-slate-200 sticky top-0 z-20">
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as AdminTab)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-xs transition-all uppercase tracking-widest",
              activeTab === item.id 
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/10" 
                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <item.icon size={14} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="p-8 flex items-center justify-between">
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">
            {activeTab.replace('_', ' ')} <span className="text-indigo-600">PANEL</span>
          </h2>
          {activeTab === 'USER_DETAILS' && (
            <button 
              onClick={() => setShowPasswords(!showPasswords)}
              className="px-6 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold rounded-lg text-xs uppercase tracking-widest transition-all"
            >
              {showPasswords ? 'HIDE PASSWORDS' : 'SHOW PASSWORDS'}
            </button>
          )}
        </header>

        <div className="flex-1 px-8 pb-8">
          <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200 p-8 min-h-full">
            {activeTab === 'USER_DETAILS' && (
              <div className="space-y-8">
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Active Users</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Code</th>
                        <th className="py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Username</th>
                        <th className="py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</th>
                        <th className="py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Role</th>
                        <th className="py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</th>
                        <th className="py-4 px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Restrictions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {users.map((u) => (
                        <tr key={u.userCode} className="hover:bg-slate-50 transition-colors">
                          <td className="py-6 px-4 text-sm font-black text-indigo-600">{u.userCode}</td>
                          <td className="py-6 px-4 text-sm font-bold text-slate-700">{u.username}</td>
                          <td className="py-6 px-4 text-sm font-medium text-slate-400 font-mono">
                            {showPasswords ? u.password : '••••••••'}
                          </td>
                          <td className="py-6 px-4">
                            <span className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-600 uppercase">
                              {u.role}
                            </span>
                          </td>
                          <td className="py-6 px-4 text-sm font-medium text-slate-500">{u.location}</td>
                          <td className="py-6 px-4 text-center">
                            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                              {u.restrictions?.length || 0} BLOCKED
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'ADD_USER' && (
              <form onSubmit={handleAddUser} className="max-w-2xl space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Username</label>
                    <input
                      type="text"
                      required
                      value={newUser.username}
                      onChange={e => setNewUser({ ...newUser, username: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold"
                      placeholder="Type username"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
                    <input
                      type="password"
                      required
                      value={newUser.password}
                      onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold"
                      placeholder="Type password"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Role</label>
                    <select
                      value={newUser.role}
                      onChange={e => setNewUser({ ...newUser, role: e.target.value as UserRole })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none bg-white font-bold"
                    >
                      <option value="USER">USER</option>
                      <option value="WORKORDER">WORKORDER</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Location</label>
                    <input
                      type="text"
                      required
                      value={newUser.location}
                      onChange={e => setNewUser({ ...newUser, location: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all font-bold"
                      placeholder="Type location"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-12 py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all uppercase tracking-widest text-sm"
                >
                  Create User
                </button>
              </form>
            )}

            {activeTab === 'EDIT_USER' && (
              <div className="max-w-2xl space-y-12">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Select User Code</label>
                  <select
                    value={selectedUserCode}
                    onChange={e => {
                      setSelectedUserCode(e.target.value);
                      const u = users.find(user => user.userCode === e.target.value);
                      if (u) setEditUser(u);
                    }}
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none bg-white font-bold"
                  >
                    <option value="">-- Select User --</option>
                    {users.map(u => (
                      <option key={u.userCode} value={u.userCode}>{u.userCode} - {u.username}</option>
                    ))}
                  </select>
                </div>

                {selectedUserCode && (
                  <form onSubmit={handleEditUser} className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-slate-100">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Username</label>
                      <input
                        type="text"
                        value={editUser.username}
                        onChange={e => setEditUser({ ...editUser, username: e.target.value })}
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Password</label>
                      <input
                        type="password"
                        value={editUser.password}
                        onChange={e => setEditUser({ ...editUser, password: e.target.value })}
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Role</label>
                      <select
                        value={editUser.role}
                        onChange={e => setEditUser({ ...editUser, role: e.target.value as UserRole })}
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none bg-white font-bold"
                      >
                        <option value="USER">USER</option>
                        <option value="WORKORDER">WORKORDER</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Location</label>
                      <input
                        type="text"
                        value={editUser.location}
                        onChange={e => setEditUser({ ...editUser, location: e.target.value })}
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none font-bold"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <button
                        type="submit"
                        className="px-12 py-5 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all uppercase tracking-widest text-sm"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}

            {activeTab === 'RESTRICTIONS' && (
              <div className="space-y-12">
                <div className="max-w-md space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Select User Code</label>
                  <select
                    value={selectedUserCode}
                    onChange={e => setSelectedUserCode(e.target.value)}
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none bg-white font-bold"
                  >
                    <option value="">-- Select User --</option>
                    {users.filter(u => u.role === 'USER').map(u => (
                      <option key={u.userCode} value={u.userCode}>{u.userCode} - {u.username}</option>
                    ))}
                  </select>
                </div>

                {selectedUserCode && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12 border-t border-slate-100">
                    {submodules.map((sub) => (
                      <div key={sub} className="flex items-center justify-between p-6 bg-slate-50 rounded-[1.5rem] border border-slate-200">
                        <span className="text-xs font-black text-slate-700 uppercase tracking-tight">{sub}</span>
                        <button
                          onClick={() => toggleRestriction(sub)}
                          className={cn(
                            "relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none",
                            users.find(u => u.userCode === selectedUserCode)?.restrictions?.includes(sub) ? "bg-red-500" : "bg-green-500"
                          )}
                        >
                          <span
                            className={cn(
                              "inline-block h-5 w-5 transform rounded-full bg-white transition-transform",
                              users.find(u => u.userCode === selectedUserCode)?.restrictions?.includes(sub) ? "translate-x-1" : "translate-x-6"
                            )}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'DELETE_USER' && (
              <div className="max-w-2xl space-y-12">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Select User Code</label>
                  <select
                    value={selectedUserCode}
                    onChange={e => setSelectedUserCode(e.target.value)}
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none bg-white font-bold"
                  >
                    <option value="">-- Select User --</option>
                    {users.map(u => (
                      <option key={u.userCode} value={u.userCode}>{u.userCode} - {u.username}</option>
                    ))}
                  </select>
                </div>
                {selectedUserCode && (
                  <div className="space-y-8 pt-12 border-t border-slate-100">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Reason for Deletion</label>
                      <textarea
                        value={deleteReason}
                        onChange={e => setDeleteReason(e.target.value)}
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none h-40 font-bold"
                        placeholder="Type reason here..."
                      />
                    </div>
                    <button
                      onClick={handleDeleteUser}
                      className="px-12 py-5 bg-red-500 text-white font-black rounded-2xl shadow-xl shadow-red-100 hover:bg-red-600 transition-all uppercase tracking-widest text-sm"
                    >
                      Delete User
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'DROPDOWN_SETTINGS' && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {Object.entries(dropdownSettings).map(([key, values]: [string, any]) => (
                    <div key={key} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-200 space-y-6">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">{key}</h4>
                      <div className="space-y-3">
                        {values.map((val: string, idx: number) => (
                          <div key={idx} className="flex items-center justify-between bg-white px-4 py-2 rounded-xl border border-slate-100">
                            <span className="text-sm font-bold text-slate-700">{val}</span>
                            <button 
                              onClick={() => {
                                const newSettings = { ...dropdownSettings };
                                newSettings[key] = values.filter((_: any, i: number) => i !== idx);
                                setDropdownSettings(newSettings);
                              }}
                              className="text-slate-300 hover:text-red-500 transition-colors"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder={`Add ${key}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const input = e.currentTarget;
                              if (!input.value) return;
                              const newSettings = { ...dropdownSettings };
                              newSettings[key] = [...values, input.value];
                              setDropdownSettings(newSettings);
                              input.value = '';
                            }
                          }}
                          className="flex-1 px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

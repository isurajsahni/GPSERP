'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_ASSETS, MOCK_USERS } from '@/lib/mockData';
import { Package, Plus, Search, Monitor, Smartphone, Laptop, X, Edit, Trash2 } from 'lucide-react';

const STATUS_COLORS = { Assigned: 'badge-blue', Available: 'badge-green', 'Under Maintenance': 'badge-yellow', Retired: 'badge-red' };
const CONDITION_COLORS = { Excellent: 'badge-green', Good: 'badge-blue', Fair: 'badge-yellow', Poor: 'badge-red', Active: 'badge-green' };
const CAT_ICONS = { Laptop, Mobile: Smartphone, Monitor, Software: Package, Furniture: Package };

function AddAssetModal({ onClose }) {
  const [form, setForm] = useState({ name:'', category:'Laptop', serialNo:'', purchaseDate:'', value:'', condition:'Good' });
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Add New Asset</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div><label className="label">Asset Name</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Category</label><select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
              {['Laptop','Mobile','Monitor','Software','Furniture','Other'].map(c=><option key={c}>{c}</option>)}
            </select></div>
            <div><label className="label">Serial No.</label><input className="input" value={form.serialNo} onChange={e=>setForm({...form,serialNo:e.target.value})} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Purchase Date</label><input type="date" className="input" value={form.purchaseDate} onChange={e=>setForm({...form,purchaseDate:e.target.value})} /></div>
            <div><label className="label">Value (₹)</label><input type="number" className="input" value={form.value} onChange={e=>setForm({...form,value:e.target.value})} /></div>
          </div>
          <div><label className="label">Condition</label><select className="input" value={form.condition} onChange={e=>setForm({...form,condition:e.target.value})}>
            {['Excellent','Good','Fair','Poor'].map(c=><option key={c}>{c}</option>)}
          </select></div>
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button className="btn-primary flex-1">Add Asset</button>
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default function AssetsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [showAdd, setShowAdd] = useState(false);

  const canAccess = user?.role === 'super_admin' || user?.role === 'operation';
  if (!canAccess) return <div className="flex items-center justify-center h-64 text-gray-500">Access denied</div>;

  const filtered = MOCK_ASSETS.filter(a => {
    const ms = a.name.toLowerCase().includes(search.toLowerCase()) || a.serialNo.toLowerCase().includes(search.toLowerCase());
    const mc = cat === 'All' || a.category === cat;
    return ms && mc;
  });

  const totalValue = MOCK_ASSETS.reduce((s,a)=>s+a.value,0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Package size={24} className="text-blue-600" /> Assets & Inventory</h1>
          <p className="text-gray-500 text-sm mt-1">{MOCK_ASSETS.length} assets tracked</p>
        </div>
        <button onClick={()=>setShowAdd(true)} className="btn-primary"><Plus size={16} /> Add Asset</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Total Assets</p><p className="text-2xl font-bold text-gray-900 mt-1">{MOCK_ASSETS.length}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Assigned</p><p className="text-2xl font-bold text-blue-600 mt-1">{MOCK_ASSETS.filter(a=>a.status==='Assigned').length}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Available</p><p className="text-2xl font-bold text-green-600 mt-1">{MOCK_ASSETS.filter(a=>a.status==='Available').length}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Total Value</p><p className="text-2xl font-bold text-purple-600 mt-1">₹{(totalValue/100000).toFixed(1)}L</p></div>
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search assets..." value={search} onChange={e=>setSearch(e.target.value)} className="input pl-9" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All','Laptop','Mobile','Monitor','Software','Furniture'].map(c=>(
            <button key={c} onClick={()=>setCat(c)} className={`px-3 py-2 text-xs rounded-lg border transition-colors ${cat===c?'bg-blue-600 text-white border-blue-600':'bg-white text-gray-600 border-gray-300'}`}>{c}</button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>{['Asset','Category','Serial No.','Assigned To','Purchase Date','Value','Condition','Status','Actions'].map(h=><th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(asset => {
                const assignee = MOCK_USERS.find(u=>u.id===asset.assignedTo);
                const Icon = CAT_ICONS[asset.category] || Package;
                return (
                  <tr key={asset.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center"><Icon size={16} className="text-blue-600" /></div>
                        <span className="text-sm font-medium text-gray-900">{asset.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{asset.category}</td>
                    <td className="px-4 py-3 text-xs font-mono text-gray-600">{asset.serialNo}</td>
                    <td className="px-4 py-3">
                      {assignee ? <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{assignee.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div><span className="text-xs text-gray-700">{assignee.name.split(' ')[0]}</span></div>
                      : <span className="text-xs text-gray-400">Unassigned</span>}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">{asset.purchaseDate}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">₹{asset.value.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3"><span className={CONDITION_COLORS[asset.condition]||'badge-gray'}>{asset.condition}</span></td>
                    <td className="px-4 py-3"><span className={STATUS_COLORS[asset.status]||'badge-gray'}>{asset.status}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Edit size={13} /></button>
                        <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && <AddAssetModal onClose={()=>setShowAdd(false)} />}
    </div>
  );
}

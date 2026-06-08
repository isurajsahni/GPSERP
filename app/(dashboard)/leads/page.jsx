'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_LEADS } from '@/lib/mockData';
import { Target, Plus, Search, Phone, Mail, X, ArrowRight } from 'lucide-react';

const STATUSES = ['New', 'Contacted', 'Qualified', 'Converted', 'Lost'];
const STATUS_COLORS = { New: 'badge-blue', Contacted: 'badge-yellow', Qualified: 'badge-purple', Converted: 'badge-green', Lost: 'badge-red' };

function LeadModal({ lead, onClose }) {
  if (!lead) return null;
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Lead Details</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div><h4 className="text-lg font-semibold text-gray-900">{lead.name}</h4><p className="text-sm text-gray-500">{lead.contact}</p></div>
            <span className={STATUS_COLORS[lead.status]}>{lead.status}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <a href={`mailto:${lead.email}`} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors">
              <Mail size={15} className="text-gray-400" /><div><p className="text-xs text-gray-500">Email</p><p className="text-xs font-medium text-blue-600 truncate">{lead.email}</p></div>
            </a>
            <a href={`tel:${lead.phone}`} className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl hover:bg-green-50 transition-colors">
              <Phone size={15} className="text-gray-400" /><div><p className="text-xs text-gray-500">Phone</p><p className="text-xs font-medium">{lead.phone}</p></div>
            </a>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Source</p><p className="text-sm font-medium">{lead.source}</p></div>
            <div className="p-3 bg-blue-50 rounded-xl"><p className="text-xs text-gray-500">Deal Value</p><p className="text-sm font-bold text-blue-700">₹{(lead.value/1000).toFixed(0)}K</p></div>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Last Contact</p><p className="text-sm font-medium">{lead.lastContact}</p></div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Pipeline</p>
            <div className="flex items-center gap-1">
              {STATUSES.map((s,i) => (
                <div key={s} className="flex items-center gap-1 flex-1">
                  <div className={`flex-1 text-center text-xs py-1 rounded font-medium ${s===lead.status?'bg-blue-600 text-white':'bg-gray-100 text-gray-500'}`}>{s}</div>
                  {i<STATUSES.length-1 && <ArrowRight size={10} className="text-gray-300 flex-shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button className="btn-primary flex-1">Update Lead</button>
          <button onClick={onClose} className="btn-secondary flex-1">Close</button>
        </div>
      </div>
    </div>
  );
}

export default function LeadsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const canAccess = user?.role === 'super_admin' || user?.role === 'marketing';
  if (!canAccess) return <div className="flex items-center justify-center h-64 text-gray-500">Access denied</div>;

  const filtered = MOCK_LEADS.filter(l => {
    const ms = l.name.toLowerCase().includes(search.toLowerCase()) || l.contact.toLowerCase().includes(search.toLowerCase());
    const mf = statusFilter === 'All' || l.status === statusFilter;
    return ms && mf;
  });

  const totalValue = MOCK_LEADS.reduce((s,l)=>s+l.value,0);
  const convertedValue = MOCK_LEADS.filter(l=>l.status==='Converted').reduce((s,l)=>s+l.value,0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Target size={24} className="text-blue-600" /> Lead Management</h1>
          <p className="text-gray-500 text-sm mt-1">{MOCK_LEADS.length} total leads</p>
        </div>
        <button className="btn-primary"><Plus size={16} /> Add Lead</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {STATUSES.map(s => (
          <div key={s} className="card p-3 text-center">
            <p className="text-2xl font-bold text-gray-800">{MOCK_LEADS.filter(l=>l.status===s).length}</p>
            <p className="text-xs text-gray-500 mt-1">{s}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-4 lg:col-span-2">
          <h3 className="font-semibold text-gray-800 mb-3">Pipeline by Stage</h3>
          <div className="space-y-3">
            {STATUSES.map(s => {
              const count = MOCK_LEADS.filter(l=>l.status===s).length;
              const pct = Math.round(count/MOCK_LEADS.length*100);
              return (
                <div key={s} className="flex items-center gap-3">
                  <span className="w-20 text-xs text-gray-600 text-right">{s}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-2.5"><div className="bg-blue-600 h-2.5 rounded-full" style={{width:`${pct}%`}} /></div>
                  <span className="w-6 text-xs font-medium text-gray-700">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card p-4">
          <h3 className="font-semibold text-gray-800 mb-3">Value Summary</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-xl"><p className="text-xs text-gray-500">Total Pipeline</p><p className="text-lg font-bold text-blue-700">₹{(totalValue/100000).toFixed(1)}L</p></div>
            <div className="p-3 bg-green-50 rounded-xl"><p className="text-xs text-gray-500">Converted Value</p><p className="text-lg font-bold text-green-700">₹{(convertedValue/100000).toFixed(1)}L</p></div>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Conversion Rate</p><p className="text-lg font-bold text-gray-800">{Math.round(MOCK_LEADS.filter(l=>l.status==='Converted').length/MOCK_LEADS.length*100)}%</p></div>
          </div>
        </div>
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search leads..." value={search} onChange={e=>setSearch(e.target.value)} className="input pl-9" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All',...STATUSES].map(s=>(
            <button key={s} onClick={()=>setStatusFilter(s)} className={`px-3 py-2 text-xs rounded-lg border transition-colors ${statusFilter===s?'bg-blue-600 text-white border-blue-600':'bg-white text-gray-600 border-gray-300'}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(lead=>(
          <div key={lead.id} onClick={()=>setSelected(lead)} className="card p-4 cursor-pointer hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div><h3 className="font-semibold text-gray-900">{lead.name}</h3><p className="text-sm text-gray-500">{lead.contact}</p></div>
              <span className={STATUS_COLORS[lead.status]}>{lead.status}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex gap-4 text-gray-500 text-xs"><span>{lead.source}</span><span>Last: {lead.lastContact}</span></div>
              <span className="font-bold text-blue-700">₹{(lead.value/1000).toFixed(0)}K</span>
            </div>
          </div>
        ))}
      </div>

      {selected && <LeadModal lead={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
}

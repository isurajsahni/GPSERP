'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_TENDERS } from '@/lib/mockData';
import { FileText, Plus, Search, AlertTriangle, X, Upload } from 'lucide-react';

const STATUS_FLOW = ['Draft', 'Published', 'Under Evaluation', 'Awarded', 'Closed', 'Cancelled'];
const STATUS_COLORS = {
  Draft: 'badge-gray', Published: 'badge-blue', 'Under Evaluation': 'badge-yellow',
  Awarded: 'badge-green', Closed: 'badge-gray', Cancelled: 'badge-red',
};

function TenderModal({ tender, onClose, canEdit }) {
  if (!tender) return null;
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">{tender.title}</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Client', value: tender.client },
              { label: 'Issuing Authority', value: tender.authority },
              { label: 'Category', value: tender.category },
              { label: 'Deadline', value: tender.deadline },
              { label: 'Documents', value: `${tender.documents} files` },
            ].map(i => (
              <div key={i.label} className="p-4 bg-gray-50 rounded-xl">
                <p className="text-xs text-gray-500">{i.label}</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">{i.value}</p>
              </div>
            ))}
            <div className="p-4 bg-blue-50 rounded-xl">
              <p className="text-xs text-gray-500">Estimated Value</p>
              <p className="text-xl font-bold text-blue-800">₹{(tender.value/100000).toFixed(2)}L</p>
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-xs text-gray-500 mb-1">Description</p>
            <p className="text-sm text-gray-800">{tender.description}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Status</p>
            <div className="flex items-center gap-1 flex-wrap">
              {STATUS_FLOW.slice(0,5).map((s,i) => (
                <div key={s} className="flex items-center gap-1">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${s===tender.status?'bg-blue-600 text-white':STATUS_COLORS[s]}`}>{s}</span>
                  {i<4 && <span className="text-gray-400 text-xs">→</span>}
                </div>
              ))}
            </div>
          </div>
          {canEdit && (
            <div className="flex gap-3 pt-2">
              <button className="btn-primary flex-1">Update Status</button>
              <button className="btn-secondary"><Upload size={15} /> Upload Doc</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AddTenderModal({ onClose }) {
  const [form, setForm] = useState({ title:'', client:'', authority:'', value:'', category:'Government', deadline:'', description:'' });
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold">Create Tender</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div><label className="label">Title</label><input className="input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Client</label><input className="input" value={form.client} onChange={e=>setForm({...form,client:e.target.value})} /></div>
            <div><label className="label">Authority</label><input className="input" value={form.authority} onChange={e=>setForm({...form,authority:e.target.value})} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Value (₹)</label><input type="number" className="input" value={form.value} onChange={e=>setForm({...form,value:e.target.value})} /></div>
            <div><label className="label">Category</label><select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
              {['Government','Private','Education','Healthcare','Defense'].map(c=><option key={c}>{c}</option>)}
            </select></div>
          </div>
          <div><label className="label">Deadline</label><input type="date" className="input" value={form.deadline} onChange={e=>setForm({...form,deadline:e.target.value})} /></div>
          <div><label className="label">Description</label><textarea className="input h-24 resize-none" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} /></div>
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button className="btn-primary flex-1">Create</button>
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default function TendersPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);

  const canCreate = user?.role === 'super_admin' || user?.role === 'operation';
  const canEdit = canCreate || user?.role === 'marketing';

  const filtered = MOCK_TENDERS.filter(t => {
    const ms = t.title.toLowerCase().includes(search.toLowerCase()) || t.client.toLowerCase().includes(search.toLowerCase());
    const mf = statusFilter === 'All' || t.status === statusFilter;
    return ms && mf;
  });

  const totalValue = MOCK_TENDERS.filter(t=>t.status==='Awarded').reduce((s,t)=>s+t.value,0);
  const winRate = Math.round(MOCK_TENDERS.filter(t=>t.status==='Awarded').length/Math.max(MOCK_TENDERS.filter(t=>['Awarded','Closed'].includes(t.status)).length,1)*100);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><FileText size={24} className="text-blue-600" /> Tender Management</h1>
          <p className="text-gray-500 text-sm mt-1">{MOCK_TENDERS.length} tenders</p>
        </div>
        {canCreate && <button onClick={() => setShowAdd(true)} className="btn-primary"><Plus size={16} /> New Tender</button>}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Total</p><p className="text-3xl font-bold text-gray-900 mt-1">{MOCK_TENDERS.length}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Awarded</p><p className="text-3xl font-bold text-green-600 mt-1">{MOCK_TENDERS.filter(t=>t.status==='Awarded').length}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Win Rate</p><p className="text-3xl font-bold text-blue-600 mt-1">{winRate}%</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Won Value</p><p className="text-3xl font-bold text-purple-600 mt-1">₹{(totalValue/10000000).toFixed(1)}Cr</p></div>
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search tenders..." value={search} onChange={e=>setSearch(e.target.value)} className="input pl-9" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All',...STATUS_FLOW].map(s=>(
            <button key={s} onClick={()=>setStatusFilter(s)} className={`px-3 py-2 text-xs rounded-lg border transition-colors ${statusFilter===s?'bg-blue-600 text-white border-blue-600':'bg-white text-gray-600 border-gray-300'}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(tender => {
          const near = new Date(tender.deadline) <= new Date(Date.now()+7*24*3600*1000);
          const past = new Date(tender.deadline) < new Date();
          return (
            <div key={tender.id} className="card p-5 hover:shadow-md transition-shadow cursor-pointer" onClick={()=>setSelected(tender)}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{tender.title}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{tender.client}</p>
                </div>
                <span className={`ml-3 flex-shrink-0 ${STATUS_COLORS[tender.status]}`}>{tender.status}</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{tender.description}</p>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div><span className="text-lg font-bold text-gray-900">₹{(tender.value/100000).toFixed(1)}L</span><span className="text-xs text-gray-500 ml-2">{tender.category}</span></div>
                <div className="flex items-center gap-1 text-xs">
                  {near && !past && <AlertTriangle size={14} className="text-yellow-500" />}
                  <span className={past?'text-red-500 font-medium':near?'text-yellow-600 font-medium':'text-gray-500'}>
                    {past?'Deadline passed':`Due ${tender.deadline}`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selected && <TenderModal tender={selected} onClose={()=>setSelected(null)} canEdit={canEdit} />}
      {showAdd && <AddTenderModal onClose={()=>setShowAdd(false)} />}
    </div>
  );
}

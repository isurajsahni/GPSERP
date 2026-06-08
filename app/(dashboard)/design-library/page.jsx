'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_DESIGN_ASSETS, MOCK_USERS } from '@/lib/mockData';
import { ImageIcon, Search, Upload, Download, ExternalLink, Clock, X } from 'lucide-react';

const TYPE_COLORS = { Logo: 'badge-purple', Document: 'badge-blue', Template: 'text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-700', Image: 'badge-green', Icons: 'badge-yellow' };
const TYPE_ICONS = { Logo: '🎨', Document: '📄', Template: '📐', Image: '🖼️', Icons: '🔷' };

function UploadModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Upload Design Asset</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center bg-blue-50 cursor-pointer hover:border-blue-500">
            <Upload size={32} className="mx-auto text-blue-400 mb-3" />
            <p className="text-sm font-medium text-gray-700">Drop files here or click to upload</p>
            <p className="text-xs text-gray-400 mt-1">SVG, PNG, PSD, AI, PDF up to 100MB</p>
          </div>
          <div><label className="label">Asset Name</label><input className="input" placeholder="e.g. Brand Logo v4" /></div>
          <div><label className="label">Type</label><select className="input">{['Logo','Document','Template','Image','Icons'].map(t=><option key={t}>{t}</option>)}</select></div>
          <div><label className="label">Tags (comma-separated)</label><input className="input" placeholder="branding, logo, 2026" /></div>
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button className="btn-primary flex-1"><Upload size={15} /> Upload Asset</button>
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default function DesignLibraryPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showUpload, setShowUpload] = useState(false);

  const canAccess = user?.role === 'super_admin' || user?.role === 'designer';
  if (!canAccess) return <div className="flex items-center justify-center h-64 text-gray-500">Access denied</div>;

  const filtered = MOCK_DESIGN_ASSETS.filter(a => {
    const ms = a.name.toLowerCase().includes(search.toLowerCase()) || a.tags.some(t=>t.includes(search.toLowerCase()));
    const mf = typeFilter === 'All' || a.type === typeFilter;
    return ms && mf;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><ImageIcon size={24} className="text-blue-600" /> Design Library</h1>
          <p className="text-gray-500 text-sm mt-1">{MOCK_DESIGN_ASSETS.length} assets</p>
        </div>
        <button onClick={()=>setShowUpload(true)} className="btn-primary"><Upload size={16} /> Upload Asset</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {['Logo','Document','Template','Image','Icons'].map(type=>(
          <div key={type} className="card p-3 text-center">
            <p className="text-2xl mb-1">{TYPE_ICONS[type]}</p>
            <p className="text-xl font-bold text-gray-800">{MOCK_DESIGN_ASSETS.filter(a=>a.type===type).length}</p>
            <p className="text-xs text-gray-500 mt-0.5">{type}s</p>
          </div>
        ))}
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search assets or tags..." value={search} onChange={e=>setSearch(e.target.value)} className="input pl-9" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All','Logo','Document','Template','Image','Icons'].map(t=>(
            <button key={t} onClick={()=>setTypeFilter(t)} className={`px-3 py-2 text-xs rounded-lg border transition-colors ${typeFilter===t?'bg-blue-600 text-white border-blue-600':'bg-white text-gray-600 border-gray-300'}`}>{t}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(asset => {
          const uploader = MOCK_USERS.find(u=>u.id===asset.uploadedBy);
          return (
            <div key={asset.id} className="card overflow-hidden hover:shadow-md transition-shadow">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 h-36 flex items-center justify-center">
                <span className="text-5xl">{TYPE_ICONS[asset.type]||'📁'}</span>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-900 leading-tight">{asset.name}</h3>
                  <span className={`ml-2 flex-shrink-0 ${TYPE_COLORS[asset.type]||'badge-gray'}`}>{asset.type}</span>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {asset.tags.map(tag=><span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{tag}</span>)}
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1"><Clock size={11} /><span>{asset.uploadedOn}</span></div>
                  <span>{asset.format} • {asset.size}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{uploader?.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                    <span className="text-xs text-gray-500">v{asset.version}</span>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg" title="Download"><Download size={14} /></button>
                    <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg" title="Share"><ExternalLink size={14} /></button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showUpload && <UploadModal onClose={()=>setShowUpload(false)} />}
    </div>
  );
}

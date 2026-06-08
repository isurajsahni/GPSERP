'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_CAMPAIGNS, MOCK_USERS } from '@/lib/mockData';
import { Megaphone, Plus, X } from 'lucide-react';

const STATUS_COLORS = { Active: 'badge-green', Draft: 'badge-gray', Completed: 'badge-blue', Paused: 'badge-yellow' };

function CampaignModal({ campaign, onClose }) {
  if (!campaign) return null;
  const assignee = MOCK_USERS.find(u=>u.id===campaign.assignedTo);
  const pct = Math.round(campaign.spent/campaign.budget*100);
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Campaign Details</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <h4 className="text-lg font-semibold text-gray-900">{campaign.name}</h4>
            <span className={STATUS_COLORS[campaign.status]}>{campaign.status}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Channel</p><p className="text-sm font-medium">{campaign.channel}</p></div>
            <div className="p-3 bg-blue-50 rounded-xl"><p className="text-xs text-gray-500">Leads</p><p className="text-xl font-bold text-blue-700">{campaign.leads}</p></div>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Start</p><p className="text-sm font-medium">{campaign.startDate}</p></div>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">End</p><p className="text-sm font-medium">{campaign.endDate}</p></div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1"><span className="text-gray-500">Budget</span><span className="font-semibold">₹{campaign.spent.toLocaleString('en-IN')} / ₹{campaign.budget.toLocaleString('en-IN')}</span></div>
            <div className="w-full bg-gray-100 rounded-full h-3"><div className={`h-3 rounded-full ${pct>90?'bg-red-500':pct>70?'bg-yellow-500':'bg-green-500'}`} style={{width:`${Math.min(pct,100)}%`}} /></div>
            <p className="text-xs text-gray-500 mt-1">{pct}% utilized</p>
          </div>
          {assignee && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-9 h-9 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{assignee.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
              <div><p className="text-xs text-gray-500">Assigned to</p><p className="text-sm font-medium">{assignee.name}</p></div>
            </div>
          )}
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button className="btn-primary flex-1">Edit</button>
          <button onClick={onClose} className="btn-secondary flex-1">Close</button>
        </div>
      </div>
    </div>
  );
}

export default function CampaignsPage() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(null);
  const canAccess = user?.role === 'super_admin' || user?.role === 'marketing';
  if (!canAccess) return <div className="flex items-center justify-center h-64 text-gray-500">Access denied</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Megaphone size={24} className="text-blue-600" /> Campaigns</h1>
          <p className="text-gray-500 text-sm mt-1">{MOCK_CAMPAIGNS.length} campaigns</p>
        </div>
        <button className="btn-primary"><Plus size={16} /> New Campaign</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Active</p><p className="text-2xl font-bold text-green-600 mt-1">{MOCK_CAMPAIGNS.filter(c=>c.status==='Active').length}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Total Leads</p><p className="text-2xl font-bold text-blue-600 mt-1">{MOCK_CAMPAIGNS.reduce((s,c)=>s+c.leads,0)}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Budget Used</p><p className="text-2xl font-bold text-gray-800 mt-1">₹{(MOCK_CAMPAIGNS.reduce((s,c)=>s+c.spent,0)/1000).toFixed(0)}K</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500 uppercase font-semibold">Total Budget</p><p className="text-2xl font-bold text-gray-800 mt-1">₹{(MOCK_CAMPAIGNS.reduce((s,c)=>s+c.budget,0)/1000).toFixed(0)}K</p></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {MOCK_CAMPAIGNS.map(c => {
          const pct = Math.round(c.spent/c.budget*100);
          return (
            <div key={c.id} onClick={()=>setSelected(c)} className="card p-5 cursor-pointer hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div><h3 className="font-semibold text-gray-900">{c.name}</h3><p className="text-sm text-gray-500 mt-0.5">{c.channel}</p></div>
                <span className={STATUS_COLORS[c.status]}>{c.status}</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center p-2 bg-blue-50 rounded-lg"><p className="text-xl font-bold text-blue-700">{c.leads}</p><p className="text-xs text-gray-500">Leads</p></div>
                <div className="text-center p-2 bg-green-50 rounded-lg"><p className="text-sm font-bold text-green-700">₹{(c.spent/1000).toFixed(0)}K</p><p className="text-xs text-gray-500">Spent</p></div>
                <div className="text-center p-2 bg-gray-50 rounded-lg"><p className="text-sm font-bold text-gray-700">₹{(c.budget/1000).toFixed(0)}K</p><p className="text-xs text-gray-500">Budget</p></div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Budget utilization</span><span>{pct}%</span></div>
                <div className="w-full bg-gray-100 rounded-full h-2"><div className={`h-2 rounded-full ${pct>90?'bg-red-500':pct>70?'bg-yellow-500':'bg-green-500'}`} style={{width:`${Math.min(pct,100)}%`}} /></div>
              </div>
            </div>
          );
        })}
      </div>

      {selected && <CampaignModal campaign={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
}

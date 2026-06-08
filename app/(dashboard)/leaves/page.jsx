'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_LEAVES, HOLIDAYS } from '@/lib/mockData';
import { CalendarOff, Plus, Check, X } from 'lucide-react';

const LEAVE_TYPES = ['Casual', 'Sick', 'Earned', 'Compensatory', 'Unpaid'];
const STATUS_COLORS = { Pending: 'badge-yellow', Approved: 'badge-green', Rejected: 'badge-red' };
const LEAVE_BALANCE = { Casual: 12, Sick: 10, Earned: 15, Compensatory: 3, Unpaid: 0 };

function ApplyModal({ onClose }) {
  const [form, setForm] = useState({ type: 'Casual', from: '', to: '', reason: '' });
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Apply for Leave</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div><label className="label">Leave Type</label><select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} className="input">{LEAVE_TYPES.map(t=><option key={t}>{t}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">From</label><input type="date" value={form.from} onChange={e=>setForm({...form,from:e.target.value})} className="input" /></div>
            <div><label className="label">To</label><input type="date" value={form.to} onChange={e=>setForm({...form,to:e.target.value})} className="input" /></div>
          </div>
          <div><label className="label">Reason</label><textarea value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} className="input h-24 resize-none" /></div>
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button className="btn-primary flex-1">Submit</button>
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default function LeavesPage() {
  const { user } = useAuth();
  const [showApply, setShowApply] = useState(false);
  const [tab, setTab] = useState('my');
  const canApprove = user?.role === 'super_admin' || user?.role === 'operation';
  const myLeaves = MOCK_LEAVES.filter(l => l.employeeId === user?.id);
  const pendingCount = MOCK_LEAVES.filter(l=>l.status==='Pending').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><CalendarOff size={24} className="text-blue-600" /> Leave Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage time-off requests</p>
        </div>
        <button onClick={() => setShowApply(true)} className="btn-primary"><Plus size={16} /> Apply Leave</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {LEAVE_TYPES.map(type => (
          <div key={type} className="card p-4 text-center">
            <p className="text-xs font-medium text-gray-500 mb-2">{type}</p>
            <p className="text-3xl font-bold text-blue-700">{LEAVE_BALANCE[type]}</p>
            <p className="text-xs text-gray-400 mt-1">Available</p>
          </div>
        ))}
      </div>

      {canApprove && (
        <div className="flex gap-2">
          {[
            { id: 'my', label: 'My Leaves' },
            { id: 'team', label: `Team Leaves${pendingCount>0?` (${pendingCount})`:''}` },
            { id: 'holidays', label: 'Holidays' },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab===t.id?'bg-blue-600 text-white':'bg-white text-gray-600 border border-gray-300'}`}>{t.label}</button>
          ))}
        </div>
      )}

      {tab === 'my' && (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200"><h3 className="font-semibold text-gray-800">My Leave Applications</h3></div>
          {myLeaves.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <CalendarOff size={40} className="mx-auto mb-3 text-gray-300" />
              <p>No applications yet</p>
              <button onClick={() => setShowApply(true)} className="mt-3 btn-primary">Apply for Leave</button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50"><tr>{['Type','From','To','Days','Reason','Applied','Status'].map(h=><th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {myLeaves.map(l => (
                    <tr key={l.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-medium text-gray-800">{l.type}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.from}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.to}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.days}d</td>
                      <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate">{l.reason}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{l.appliedOn}</td>
                      <td className="px-4 py-3"><span className={STATUS_COLORS[l.status]}>{l.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'team' && canApprove && (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200"><h3 className="font-semibold text-gray-800">All Leave Requests</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50"><tr>{['Employee','Type','From','To','Days','Reason','Status','Actions'].map(h=><th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-gray-100">
                {MOCK_LEAVES.map(l => (
                  <tr key={l.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{l.employeeName.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                        <span className="text-sm font-medium text-gray-800">{l.employeeName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{l.type}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{l.from}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{l.to}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{l.days}d</td>
                    <td className="px-4 py-3 text-sm text-gray-600 max-w-xs truncate">{l.reason}</td>
                    <td className="px-4 py-3"><span className={STATUS_COLORS[l.status]}>{l.status}</span></td>
                    <td className="px-4 py-3">
                      {l.status === 'Pending' && (
                        <div className="flex gap-1">
                          <button className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"><Check size={14} /></button>
                          <button className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"><X size={14} /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(tab === 'holidays' || !canApprove) && (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200"><h3 className="font-semibold text-gray-800">Holiday Calendar 2026</h3></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
            {HOLIDAYS.map(h => (
              <div key={h.date} className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{h.date.slice(8)}</div>
                <div><p className="text-sm font-medium text-gray-800">{h.name}</p><p className="text-xs text-gray-500">{h.date}</p></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showApply && <ApplyModal onClose={() => setShowApply(false)} />}
    </div>
  );
}

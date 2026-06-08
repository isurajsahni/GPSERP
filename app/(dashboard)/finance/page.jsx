'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_EXPENSES } from '@/lib/mockData';
import { Receipt, Plus, Check, X, Upload, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

const STATUS_COLORS = { Approved: 'badge-green', Pending: 'badge-yellow', Rejected: 'badge-red' };
const CATEGORIES = ['Infrastructure', 'Marketing', 'Software', 'Operations', 'Travel', 'Office', 'Other'];

function AddExpenseModal({ onClose }) {
  const [form, setForm] = useState({ title:'', amount:'', category:'Infrastructure', date:'', notes:'' });
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">New Expense Request</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div><label className="label">Title</label><input className="input" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Amount (₹)</label><input type="number" className="input" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} /></div>
            <div><label className="label">Category</label><select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select></div>
          </div>
          <div><label className="label">Date</label><input type="date" className="input" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} /></div>
          <div><label className="label">Notes</label><textarea className="input h-20 resize-none" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} /></div>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-blue-400">
            <Upload size={20} className="mx-auto text-gray-400 mb-2" />
            <p className="text-xs text-gray-500">Upload receipt (PDF/Image)</p>
          </div>
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button className="btn-primary flex-1">Submit Request</button>
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default function FinancePage() {
  const { user } = useAuth();
  const [showAdd, setShowAdd] = useState(false);
  const [tab, setTab] = useState('expenses');

  const canApprove = user?.role === 'super_admin' || user?.role === 'operation';
  const myExpenses = canApprove ? MOCK_EXPENSES : MOCK_EXPENSES.filter(e=>e.employeeId===user?.id);
  const totalApproved = MOCK_EXPENSES.filter(e=>e.status==='Approved').reduce((s,e)=>s+e.amount,0);
  const totalPending = MOCK_EXPENSES.filter(e=>e.status==='Pending').reduce((s,e)=>s+e.amount,0);

  const budgets = [
    { dept: 'Technology', allocated: 200000, spent: 85000 },
    { dept: 'Marketing', allocated: 150000, spent: 107000 },
    { dept: 'Operations', allocated: 100000, spent: 42000 },
    { dept: 'Design', allocated: 60000, spent: 28000 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Receipt size={24} className="text-blue-600" /> Finance & Expense</h1>
          <p className="text-gray-500 text-sm mt-1">Manage expenses and budgets</p>
        </div>
        <button onClick={()=>setShowAdd(true)} className="btn-primary"><Plus size={16} /> New Expense</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4"><div className="flex items-center gap-3"><div className="p-2.5 bg-green-50 rounded-xl"><TrendingUp size={20} className="text-green-600" /></div><div><p className="text-xs text-gray-500">Approved</p><p className="text-lg font-bold text-green-600">₹{(totalApproved/1000).toFixed(1)}K</p></div></div></div>
        <div className="card p-4"><div className="flex items-center gap-3"><div className="p-2.5 bg-yellow-50 rounded-xl"><AlertCircle size={20} className="text-yellow-600" /></div><div><p className="text-xs text-gray-500">Pending</p><p className="text-lg font-bold text-yellow-600">₹{(totalPending/1000).toFixed(1)}K</p></div></div></div>
        <div className="card p-4"><div className="flex items-center gap-3"><div className="p-2.5 bg-blue-50 rounded-xl"><Receipt size={20} className="text-blue-600" /></div><div><p className="text-xs text-gray-500">Total Requests</p><p className="text-lg font-bold text-gray-800">{MOCK_EXPENSES.length}</p></div></div></div>
        <div className="card p-4"><div className="flex items-center gap-3"><div className="p-2.5 bg-red-50 rounded-xl"><TrendingDown size={20} className="text-red-500" /></div><div><p className="text-xs text-gray-500">Rejected</p><p className="text-lg font-bold text-red-500">{MOCK_EXPENSES.filter(e=>e.status==='Rejected').length}</p></div></div></div>
      </div>

      {canApprove && (
        <div className="flex gap-2">
          {[{id:'expenses',label:'All Expenses'},{id:'budgets',label:'Budget Allocation'}].map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tab===t.id?'bg-blue-600 text-white':'bg-white text-gray-600 border border-gray-300'}`}>{t.label}</button>
          ))}
        </div>
      )}

      {tab === 'expenses' && (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200"><h3 className="font-semibold text-gray-800">Expense Requests</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {[canApprove&&'Employee','Title','Category','Amount','Date','Receipt','Status',canApprove&&'Actions'].filter(Boolean).map(h=>(
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {myExpenses.map(exp=>(
                  <tr key={exp.id} className="hover:bg-gray-50">
                    {canApprove && <td className="px-4 py-3"><div className="flex items-center gap-2"><div className="w-7 h-7 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{exp.employeeName.split(' ').map(n=>n[0]).join('').slice(0,2)}</div><span className="text-sm text-gray-800">{exp.employeeName}</span></div></td>}
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{exp.title}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{exp.category}</td>
                    <td className="px-4 py-3 text-sm font-bold text-gray-800">₹{exp.amount.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">{exp.date}</td>
                    <td className="px-4 py-3"><span className={exp.receipt?'badge-green':'badge-gray'}>{exp.receipt?'Yes':'No'}</span></td>
                    <td className="px-4 py-3"><span className={STATUS_COLORS[exp.status]}>{exp.status}</span></td>
                    {canApprove && <td className="px-4 py-3">{exp.status==='Pending'&&<div className="flex gap-1"><button className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"><Check size={13} /></button><button className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-100"><X size={13} /></button></div>}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'budgets' && canApprove && (
        <div className="space-y-4">
          {budgets.map(b => {
            const pct = Math.round(b.spent/b.allocated*100);
            return (
              <div key={b.dept} className="card p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800">{b.dept}</h3>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">₹{(b.spent/1000).toFixed(0)}K / ₹{(b.allocated/1000).toFixed(0)}K</span>
                    <span className={`text-sm font-bold ${pct>=80?'text-red-600':'text-gray-700'}`}>{pct}%</span>
                  </div>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-3"><div className={`h-3 rounded-full ${pct>=80?'bg-red-500':'bg-blue-600'}`} style={{width:`${Math.min(pct,100)}%`}} /></div>
                <p className="text-xs text-gray-500 mt-2">Remaining: ₹{((b.allocated-b.spent)/1000).toFixed(0)}K</p>
              </div>
            );
          })}
        </div>
      )}

      {showAdd && <AddExpenseModal onClose={()=>setShowAdd(false)} />}
    </div>
  );
}

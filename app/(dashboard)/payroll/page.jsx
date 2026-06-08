'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_PAYROLL, MOCK_USERS } from '@/lib/mockData';
import { Banknote, Download, Plus, X } from 'lucide-react';

const STATUS_COLORS = { Paid: 'badge-green', Pending: 'badge-yellow', Processing: 'badge-blue' };

function PayslipModal({ record, onClose }) {
  if (!record) return null;
  const emp = MOCK_USERS.find(u=>u.id===record.employeeId);
  const deductions = record.pf + record.tds + record.esi;
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg">
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-6 rounded-t-2xl flex items-center justify-between">
          <div className="text-white">
            <p className="text-blue-300 text-xs font-medium">PAYSLIP</p>
            <h3 className="text-xl font-bold">GPSFDK.com</h3>
            <p className="text-blue-200 text-sm mt-1">{record.month}</p>
          </div>
          <button onClick={onClose} className="text-blue-300 hover:text-white"><X size={20} /></button>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-5 pb-5 border-b border-gray-100">
            <div className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center text-white font-bold">{emp?.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
            <div><p className="font-semibold text-gray-900">{emp?.name}</p><p className="text-sm text-gray-500">{emp?.department} • {emp?.joinDate}</p></div>
          </div>
          <div className="space-y-3">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-green-700 uppercase mb-3">Earnings</p>
              {[['Basic Salary', record.basic],['HRA', record.hra],['DA', record.da],['Allowances', record.allowances]].map(([l,v])=>(
                <div key={l} className="flex justify-between text-sm py-1"><span className="text-gray-600">{l}</span><span className="font-medium">₹{v.toLocaleString('en-IN')}</span></div>
              ))}
              <div className="flex justify-between font-bold text-green-700 pt-2 border-t border-green-200 mt-2"><span>Gross</span><span>₹{record.gross.toLocaleString('en-IN')}</span></div>
            </div>
            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-red-700 uppercase mb-3">Deductions</p>
              {[['PF', record.pf],['TDS', record.tds],['ESI', record.esi]].map(([l,v])=>(
                <div key={l} className="flex justify-between text-sm py-1"><span className="text-gray-600">{l}</span><span className="font-medium text-red-600">-₹{v.toLocaleString('en-IN')}</span></div>
              ))}
              <div className="flex justify-between font-bold text-red-600 pt-2 border-t border-red-200 mt-2"><span>Total Deductions</span><span>₹{deductions.toLocaleString('en-IN')}</span></div>
            </div>
            <div className="bg-blue-900 rounded-xl p-4 flex justify-between items-center">
              <span className="text-blue-200 font-medium">Net Pay</span>
              <span className="text-white text-2xl font-bold">₹{record.netPay.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button className="btn-primary flex-1"><Download size={15} /> Download PDF</button>
            <button onClick={onClose} className="btn-secondary flex-1">Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PayrollPage() {
  const { user } = useAuth();
  const [selected, setSelected] = useState(null);
  const canEdit = user?.role === 'super_admin';
  const canView = canEdit || user?.role === 'operation';
  const displayRecords = canView ? MOCK_PAYROLL : MOCK_PAYROLL.filter(p=>p.employeeId===user?.id);

  const totalGross = MOCK_PAYROLL.reduce((s,p)=>s+p.gross,0);
  const totalNet = MOCK_PAYROLL.reduce((s,p)=>s+p.netPay,0);
  const totalDeductions = MOCK_PAYROLL.reduce((s,p)=>s+p.pf+p.tds+p.esi,0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Banknote size={24} className="text-blue-600" /> Payroll</h1>
          <p className="text-gray-500 text-sm mt-1">Salary management and payslips</p>
        </div>
        {canEdit && <button className="btn-primary"><Plus size={16} /> Run Payroll</button>}
      </div>

      {canView && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="card p-5"><p className="text-xs text-gray-500 uppercase font-semibold mb-1">Total Gross (May 2026)</p><p className="text-2xl font-bold text-gray-900">₹{totalGross.toLocaleString('en-IN')}</p></div>
          <div className="card p-5"><p className="text-xs text-gray-500 uppercase font-semibold mb-1">Total Net Pay</p><p className="text-2xl font-bold text-green-700">₹{totalNet.toLocaleString('en-IN')}</p></div>
          <div className="card p-5"><p className="text-xs text-gray-500 uppercase font-semibold mb-1">Total Deductions</p><p className="text-2xl font-bold text-red-600">₹{totalDeductions.toLocaleString('en-IN')}</p><p className="text-xs text-gray-500 mt-1">PF + TDS + ESI</p></div>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">Payroll Records — May 2026</h3>
          <span className="badge-blue">{MOCK_PAYROLL.filter(p=>p.status==='Paid').length}/{MOCK_PAYROLL.length} Paid</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>{['Employee','Gross','Deductions','Net Pay','Status','Action'].map(h=><th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {displayRecords.map(record => {
                const emp = MOCK_USERS.find(u=>u.id===record.employeeId);
                const deductions = record.pf + record.tds + record.esi;
                return (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{emp?.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                        <div><p className="text-sm font-medium text-gray-900">{emp?.name}</p><p className="text-xs text-gray-500">{emp?.department}</p></div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">₹{record.gross.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-sm text-red-600">-₹{deductions.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-sm font-bold text-green-700">₹{record.netPay.toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3"><span className={STATUS_COLORS[record.status]||'badge-gray'}>{record.status}</span></td>
                    <td className="px-4 py-3"><button onClick={()=>setSelected(record)} className="text-xs text-blue-600 hover:underline">View Payslip</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selected && <PayslipModal record={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
}

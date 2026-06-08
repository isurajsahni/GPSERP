'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_USERS } from '@/lib/mockData';
import { ROLE_LABELS, ROLE_COLORS } from '@/lib/roles';
import { Users, Search, Plus, Eye, Edit, UserX, X, Mail, Phone, Building2, Calendar, Briefcase } from 'lucide-react';

const STATUS_COLORS = { Active: 'badge-green', 'On Leave': 'badge-yellow', Resigned: 'badge-gray', Terminated: 'badge-red' };

function EmployeeModal({ employee, onClose }) {
  if (!employee) return null;
  const manager = MOCK_USERS.find(u => u.id === employee.reportingManager);
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 p-6 rounded-t-2xl">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-white text-2xl font-bold">
              {employee.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
            </div>
            <div>
              <h2 className="text-white text-xl font-bold">{employee.name}</h2>
              <p className="text-blue-200">{ROLE_LABELS[employee.role]}</p>
              <span className={`mt-1 inline-block text-xs px-2 py-0.5 rounded-full ${STATUS_COLORS[employee.status]}`}>{employee.status}</span>
            </div>
            <button onClick={onClose} className="ml-auto text-blue-300 hover:text-white"><X size={20} /></button>
          </div>
        </div>
        <div className="p-6 grid grid-cols-2 gap-4">
          {[
            { icon: Mail, label: 'Email', value: employee.email },
            { icon: Phone, label: 'Phone', value: employee.phone },
            { icon: Building2, label: 'Department', value: employee.department },
            { icon: Briefcase, label: 'Role', value: ROLE_LABELS[employee.role] },
            { icon: Calendar, label: 'Date of Joining', value: employee.joinDate },
            { icon: Users, label: 'Reporting Manager', value: manager?.name || 'N/A' },
          ].map(item => (
            <div key={item.label} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <item.icon size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <div><p className="text-xs text-gray-500">{item.label}</p><p className="text-sm font-medium text-gray-800">{item.value}</p></div>
            </div>
          ))}
          <div className="col-span-2 p-4 bg-blue-50 rounded-xl">
            <p className="text-xs font-medium text-gray-500 mb-1">Monthly Salary</p>
            <p className="text-2xl font-bold text-blue-800">₹{employee.salary?.toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button className="btn-primary flex-1">Edit Employee</button>
          <button onClick={onClose} className="btn-secondary flex-1">Close</button>
        </div>
      </div>
    </div>
  );
}

export default function EmployeesPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const canFull = user?.role === 'super_admin';
  const canView = canFull || user?.role === 'operation';
  if (!canView) return <div className="flex items-center justify-center h-64 text-gray-500">Access denied</div>;

  const filtered = MOCK_USERS.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.department.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || e.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Users size={24} className="text-blue-600" /> Employee Management</h1>
          <p className="text-gray-500 text-sm mt-1">{MOCK_USERS.length} total employees</p>
        </div>
        {canFull && <button className="btn-primary"><Plus size={16} /> Add Employee</button>}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active', count: MOCK_USERS.filter(u=>u.status==='Active').length, color: 'text-green-600 bg-green-50' },
          { label: 'On Leave', count: MOCK_USERS.filter(u=>u.status==='On Leave').length, color: 'text-yellow-600 bg-yellow-50' },
          { label: 'Resigned', count: MOCK_USERS.filter(u=>u.status==='Resigned').length, color: 'text-gray-600 bg-gray-50' },
          { label: 'Terminated', count: MOCK_USERS.filter(u=>u.status==='Terminated').length, color: 'text-red-600 bg-red-50' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className={`text-3xl font-bold ${s.color} rounded-lg inline-block px-4 py-1`}>{s.count}</p>
            <p className="text-xs text-gray-500 mt-2">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} className="input pl-9" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', 'Active', 'On Leave', 'Resigned'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 text-sm rounded-lg border transition-colors ${filter===f?'bg-blue-600 text-white border-blue-600':'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}>{f}</button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Employee</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Department</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Joined</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Status</th>
                {canFull && <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Salary</th>}
                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(emp => (
                <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {emp.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{emp.name}</p>
                        <p className="text-xs text-gray-500">{emp.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{emp.department}</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${ROLE_COLORS[emp.role]}`}>{ROLE_LABELS[emp.role]}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{emp.joinDate}</td>
                  <td className="px-4 py-3"><span className={STATUS_COLORS[emp.status]}>{emp.status}</span></td>
                  {canFull && <td className="px-4 py-3 text-sm font-medium text-gray-800">₹{emp.salary?.toLocaleString('en-IN')}</td>}
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setSelected(emp)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Eye size={14} /></button>
                      {canFull && <>
                        <button className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg"><Edit size={14} /></button>
                        <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><UserX size={14} /></button>
                      </>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && <EmployeeModal employee={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

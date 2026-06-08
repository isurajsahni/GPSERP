'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_PROJECTS, MOCK_USERS } from '@/lib/mockData';
import { Folder, Plus, Search, Calendar, X } from 'lucide-react';

const STATUS_COLORS = { 'To Do': 'badge-gray', 'In Progress': 'badge-blue', 'Under Review': 'badge-yellow', Completed: 'badge-green', Cancelled: 'badge-red' };
const PRIORITY_COLORS = { Low: 'badge-gray', Medium: 'badge-yellow', High: 'text-xs px-2 py-0.5 rounded-full font-medium bg-orange-100 text-orange-700', Critical: 'badge-red' };

function ProjectModal({ project, onClose }) {
  if (!project) return null;
  const assignees = MOCK_USERS.filter(u => project.assignees?.includes(u.id));
  const manager = MOCK_USERS.find(u => u.id === project.manager);
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 text-lg">{project.name}</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-600">{project.description}</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Start Date</p><p className="text-sm font-semibold">{project.startDate}</p></div>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">End Date</p><p className="text-sm font-semibold">{project.endDate}</p></div>
            <div className="p-3 bg-blue-50 rounded-xl"><p className="text-xs text-gray-500">Budget</p><p className="text-sm font-bold text-blue-800">₹{project.budget?.toLocaleString('en-IN')}</p></div>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Spent</p><p className="text-sm font-semibold">₹{project.spent?.toLocaleString('en-IN')}</p></div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Progress</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-gray-100 rounded-full h-3"><div className="bg-blue-600 h-3 rounded-full" style={{width:`${project.progress}%`}} /></div>
              <span className="text-sm font-bold text-gray-700">{project.progress}%</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Manager</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{manager?.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
              <span className="text-sm font-medium">{manager?.name}</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-2">Team ({assignees.length})</p>
            <div className="flex flex-wrap gap-2">
              {assignees.map(a => (
                <div key={a.id} className="flex items-center gap-2 bg-gray-100 rounded-full pl-1 pr-3 py-1">
                  <div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{a.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                  <span className="text-xs font-medium">{a.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="px-6 pb-6 flex gap-3">
          <button className="btn-primary flex-1">View Tasks</button>
          <button onClick={onClose} className="btn-secondary flex-1">Close</button>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const canCreate = user?.role === 'super_admin' || user?.role === 'operation';
  const projects = canCreate ? MOCK_PROJECTS : MOCK_PROJECTS.filter(p => p.assignees?.includes(user?.id) || p.manager === user?.id);
  const filtered = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Folder size={24} className="text-blue-600" /> Projects</h1>
          <p className="text-gray-500 text-sm mt-1">{filtered.length} projects</p>
        </div>
        {canCreate && <button className="btn-primary"><Plus size={16} /> New Project</button>}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {['In Progress','Under Review','To Do','Completed'].map(s => (
          <div key={s} className="card p-4 text-center">
            <p className="text-2xl font-bold text-gray-800">{filtered.filter(p=>p.status===s).length}</p>
            <p className="text-xs text-gray-500 mt-1">{s}</p>
          </div>
        ))}
      </div>

      <div className="card p-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search projects..." value={search} onChange={e=>setSearch(e.target.value)} className="input pl-9" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filtered.map(project => {
          const assignees = MOCK_USERS.filter(u => project.assignees?.includes(u.id));
          return (
            <div key={project.id} className="card p-5 hover:shadow-md transition-shadow cursor-pointer" onClick={()=>setSelected(project)}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{project.name}</h3>
                  <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">{project.description}</p>
                </div>
                <div className="flex flex-col items-end gap-1 ml-3">
                  <span className={STATUS_COLORS[project.status]||'badge-gray'}>{project.status}</span>
                  <span className={PRIORITY_COLORS[project.priority]||'badge-gray'}>{project.priority}</span>
                </div>
              </div>
              <div className="mb-3">
                <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Progress</span><span className="font-semibold text-gray-700">{project.progress}%</span></div>
                <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-blue-600 h-2 rounded-full" style={{width:`${project.progress}%`}} /></div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1"><Calendar size={13} className="text-gray-400" /><span className="text-xs text-gray-500">Due {project.endDate}</span></div>
                <div className="flex -space-x-2">
                  {assignees.slice(0,4).map(a => (
                    <div key={a.id} title={a.name} className="w-7 h-7 rounded-full bg-blue-700 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                      {a.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                    </div>
                  ))}
                  {assignees.length>4 && <div className="w-7 h-7 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-gray-600 text-xs">+{assignees.length-4}</div>}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selected && <ProjectModal project={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
}

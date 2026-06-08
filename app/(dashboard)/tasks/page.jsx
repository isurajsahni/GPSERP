'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_TASKS, MOCK_USERS, MOCK_PROJECTS } from '@/lib/mockData';
import { CheckSquare, Plus, Search, X, List, LayoutGrid } from 'lucide-react';

const STATUSES = ['To Do', 'In Progress', 'Under Review', 'Completed'];
const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];
const STATUS_COLORS = {
  'To Do': 'bg-gray-100 text-gray-600 border-gray-200',
  'In Progress': 'bg-blue-100 text-blue-700 border-blue-200',
  'Under Review': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Completed: 'bg-green-100 text-green-700 border-green-200',
};
const P_BADGE = { Low: 'badge-gray', Medium: 'badge-yellow', High: 'text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-700', Critical: 'badge-red' };
const P_DOT = { Low: 'bg-gray-400', Medium: 'bg-yellow-400', High: 'bg-orange-400', Critical: 'bg-red-500' };

function TaskModal({ task, onClose }) {
  if (!task) return null;
  const assignee = MOCK_USERS.find(u=>u.id===task.assigneeId);
  const project = MOCK_PROJECTS.find(p=>p.id===task.projectId);
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg">
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Task Details</h3>
          <button onClick={onClose}><X size={18} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <h4 className="text-lg font-semibold text-gray-900">{task.title}</h4>
            <p className="text-sm text-gray-500 mt-1">{task.description}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Project</p><p className="text-sm font-medium">{project?.name||'N/A'}</p></div>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Due Date</p><p className="text-sm font-medium">{task.dueDate}</p></div>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Priority</p><span className={P_BADGE[task.priority]}>{task.priority}</span></div>
            <div className="p-3 bg-gray-50 rounded-xl"><p className="text-xs text-gray-500">Time Logged</p><p className="text-sm font-medium">{task.timeLogged}h</p></div>
          </div>
          {assignee && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <div className="w-9 h-9 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{assignee.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
              <div><p className="text-xs text-gray-500">Assigned to</p><p className="text-sm font-medium">{assignee.name}</p></div>
            </div>
          )}
          <div>
            <p className="label">Update Status</p>
            <div className="flex gap-2 flex-wrap">
              {STATUSES.map(s => (
                <button key={s} className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${task.status===s?STATUS_COLORS[s]+' border-current':'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'}`}>{s}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="label">Log Time</p>
            <div className="flex gap-2"><input type="number" className="input w-24" placeholder="Hours" min="0" step="0.5" /><button className="btn-primary">Log</button></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanColumn({ status, tasks, onTaskClick }) {
  const dotColors = { 'To Do': 'bg-gray-400', 'In Progress': 'bg-blue-500', 'Under Review': 'bg-yellow-500', Completed: 'bg-green-500' };
  return (
    <div className="flex-1 min-w-64">
      <div className="flex items-center gap-2 mb-3">
        <span className={`w-2.5 h-2.5 rounded-full ${dotColors[status]}`} />
        <h3 className="text-sm font-semibold text-gray-700">{status}</h3>
        <span className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">{tasks.length}</span>
      </div>
      <div className="space-y-2">
        {tasks.map(task => {
          const assignee = MOCK_USERS.find(u=>u.id===task.assigneeId);
          return (
            <div key={task.id} onClick={()=>onTaskClick(task)} className="card p-3.5 cursor-pointer hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-2 mb-2">
                <p className="text-sm font-medium text-gray-800 leading-tight">{task.title}</p>
                <span className={`text-xs px-1.5 py-0.5 rounded font-medium flex-shrink-0 ${task.priority==='Critical'?'bg-red-100 text-red-700':task.priority==='High'?'bg-orange-100 text-orange-700':task.priority==='Medium'?'bg-yellow-100 text-yellow-700':'bg-gray-100 text-gray-600'}`}>{task.priority}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Due {task.dueDate}</span>
                {assignee && <div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{assignee.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>}
              </div>
            </div>
          );
        })}
        {tasks.length===0 && <div className="text-center py-8 text-xs text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">No tasks</div>}
      </div>
    </div>
  );
}

export default function TasksPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [pFilter, setPFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState('kanban');

  const canSeeAll = user?.role === 'super_admin' || user?.role === 'operation';
  const tasks = canSeeAll ? MOCK_TASKS : MOCK_TASKS.filter(t=>t.assigneeId===user?.id);
  const filtered = tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) && (pFilter==='All'||t.priority===pFilter));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><CheckSquare size={24} className="text-blue-600" /> Tasks</h1>
          <p className="text-gray-500 text-sm mt-1">{filtered.length} tasks</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={()=>setView('kanban')} className={`p-2 rounded-lg border transition-colors ${view==='kanban'?'bg-blue-600 text-white border-blue-600':'bg-white text-gray-600 border-gray-300'}`}><LayoutGrid size={16} /></button>
          <button onClick={()=>setView('list')} className={`p-2 rounded-lg border transition-colors ${view==='list'?'bg-blue-600 text-white border-blue-600':'bg-white text-gray-600 border-gray-300'}`}><List size={16} /></button>
          {canSeeAll && <button className="btn-primary"><Plus size={16} /> Add Task</button>}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATUSES.map(s => (
          <div key={s} className="card p-4 text-center">
            <p className="text-2xl font-bold text-gray-800">{filtered.filter(t=>t.status===s).length}</p>
            <p className="text-xs text-gray-500 mt-1">{s}</p>
          </div>
        ))}
      </div>

      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search tasks..." value={search} onChange={e=>setSearch(e.target.value)} className="input pl-9" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All',...PRIORITIES].map(p => (
            <button key={p} onClick={()=>setPFilter(p)} className={`px-3 py-2 text-xs rounded-lg border transition-colors ${pFilter===p?'bg-blue-600 text-white border-blue-600':'bg-white text-gray-600 border-gray-300'}`}>{p}</button>
          ))}
        </div>
      </div>

      {view === 'kanban' && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STATUSES.map(status => <KanbanColumn key={status} status={status} tasks={filtered.filter(t=>t.status===status)} onTaskClick={setSelected} />)}
        </div>
      )}

      {view === 'list' && (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>{['Task','Project','Assignee','Priority','Due Date','Time','Status'].map(h=><th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map(t => {
                  const assignee = MOCK_USERS.find(u=>u.id===t.assigneeId);
                  const project = MOCK_PROJECTS.find(p=>p.id===t.projectId);
                  return (
                    <tr key={t.id} className="hover:bg-gray-50 cursor-pointer" onClick={()=>setSelected(t)}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${P_DOT[t.priority]} flex-shrink-0`} />
                          <span className="text-sm font-medium text-gray-800">{t.title}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500 max-w-xs truncate">{project?.name}</td>
                      <td className="px-4 py-3">
                        {assignee && (
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{assignee.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                            <span className="text-xs text-gray-600">{assignee.name.split(' ')[0]}</span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3"><span className={P_BADGE[t.priority]}>{t.priority}</span></td>
                      <td className="px-4 py-3 text-xs text-gray-500">{t.dueDate}</td>
                      <td className="px-4 py-3 text-xs text-gray-500">{t.timeLogged}h</td>
                      <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium border ${STATUS_COLORS[t.status]}`}>{t.status}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selected && <TaskModal task={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
}

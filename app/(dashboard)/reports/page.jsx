'use client';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_USERS, MOCK_PROJECTS, MOCK_TASKS, MOCK_TENDERS, MOCK_ATTENDANCE, MOCK_EXPENSES } from '@/lib/mockData';
import { BarChart3, Download, TrendingUp, TrendingDown, Users, FileText, CheckSquare, Receipt } from 'lucide-react';

export default function ReportsPage() {
  const { user } = useAuth();
  const canAccess = user?.role === 'super_admin' || user?.role === 'operation';
  if (!canAccess) return <div className="flex items-center justify-center h-64 text-gray-500">Access denied</div>;

  const taskCompletion = Math.round(MOCK_TASKS.filter(t=>t.status==='Completed').length/MOCK_TASKS.length*100);
  const tenderWinRate = Math.round(MOCK_TENDERS.filter(t=>t.status==='Awarded').length/Math.max(MOCK_TENDERS.filter(t=>['Awarded','Closed'].includes(t.status)).length,1)*100);
  const totalExpenses = MOCK_EXPENSES.filter(e=>e.status==='Approved').reduce((s,e)=>s+e.amount,0);

  const deptData = ['Technology','Design','Marketing','Operations','Management'].map(dept => ({
    dept, count: MOCK_USERS.filter(u=>u.department===dept).length,
    tasks: MOCK_TASKS.filter(t=>MOCK_USERS.find(u=>u.id===t.assigneeId)?.department===dept).length,
  }));

  const taskByStatus = ['To Do','In Progress','Under Review','Completed'].map(s=>({
    status:s, count:MOCK_TASKS.filter(t=>t.status===s).length,
    pct:Math.round(MOCK_TASKS.filter(t=>t.status===s).length/MOCK_TASKS.length*100),
  }));

  const tenderByStatus = ['Draft','Published','Under Evaluation','Awarded','Closed','Cancelled'].map(s=>({
    status:s, count:MOCK_TENDERS.filter(t=>t.status===s).length,
    value:MOCK_TENDERS.filter(t=>t.status===s).reduce((a,t)=>a+t.value,0),
  })).filter(t=>t.count>0);

  const reports = [
    {title:'Employee Report',desc:'Headcount and departments',icon:Users,color:'blue'},
    {title:'Attendance Report',desc:'Monthly attendance summary',icon:CheckSquare,color:'green'},
    {title:'Tender Report',desc:'Win/loss ratio analysis',icon:FileText,color:'purple'},
    {title:'Financial Report',desc:'Revenue and expense overview',icon:Receipt,color:'orange'},
    {title:'Task Performance',desc:'Team productivity metrics',icon:BarChart3,color:'blue'},
    {title:'Project Report',desc:'Project timelines and budgets',icon:TrendingUp,color:'green'},
  ];
  const colorsMap = {blue:'bg-blue-50 text-blue-600',green:'bg-green-50 text-green-600',purple:'bg-purple-50 text-purple-600',orange:'bg-orange-50 text-orange-600'};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><BarChart3 size={24} className="text-blue-600" /> Reports & Analytics</h1>
          <p className="text-gray-500 text-sm mt-1">Business intelligence at a glance</p>
        </div>
        <button className="btn-secondary"><Download size={16} /> Export All</button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {label:'Active Employees',value:MOCK_USERS.filter(u=>u.status==='Active').length,change:'+2 this month',up:true},
          {label:'Task Completion',value:`${taskCompletion}%`,change:'+5% vs last month',up:true},
          {label:'Tender Win Rate',value:`${tenderWinRate}%`,change:'Current period',up:true},
          {label:'Total Expenses',value:`₹${(totalExpenses/1000).toFixed(0)}K`,change:'Approved this month',up:false},
        ].map(kpi=>(
          <div key={kpi.label} className="card p-4">
            <p className="text-xs text-gray-500 uppercase font-semibold">{kpi.label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
            <div className={`flex items-center gap-1 mt-1 text-xs ${kpi.up?'text-green-600':'text-red-500'}`}>
              {kpi.up?<TrendingUp size={12}/>:<TrendingDown size={12}/>}<span>{kpi.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-gray-800">Department Overview</h3><button className="btn-secondary text-xs py-1.5 px-3"><Download size={13}/> Export</button></div>
          <div className="space-y-3">
            {deptData.filter(d=>d.count>0).map(d=>(
              <div key={d.dept} className="flex items-center gap-3">
                <div className="w-24 text-xs text-gray-600 text-right">{d.dept}</div>
                <div className="flex-1 bg-gray-100 rounded-full h-6 relative">
                  <div className="bg-blue-600 h-6 rounded-full flex items-center justify-end pr-2" style={{width:`${Math.max((d.count/MOCK_USERS.length)*100,15)}%`}}>
                    <span className="text-white text-xs font-bold">{d.count}</span>
                  </div>
                </div>
                <div className="w-14 text-xs text-gray-500">{d.tasks} tasks</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-gray-800">Task Status Distribution</h3><button className="btn-secondary text-xs py-1.5 px-3"><Download size={13}/> Export</button></div>
          <div className="space-y-3">
            {taskByStatus.map(t=>(
              <div key={t.status} className="flex items-center gap-3">
                <div className="w-24 text-xs text-gray-600 text-right">{t.status}</div>
                <div className="flex-1 bg-gray-100 rounded-full h-6">
                  <div className={`h-6 rounded-full flex items-center justify-end pr-2 ${t.status==='Completed'?'bg-green-500':t.status==='In Progress'?'bg-blue-500':t.status==='Under Review'?'bg-yellow-500':'bg-gray-400'}`} style={{width:`${Math.max(t.pct,10)}%`}}>
                    <span className="text-white text-xs font-bold">{t.count}</span>
                  </div>
                </div>
                <div className="w-10 text-xs text-gray-500">{t.pct}%</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-gray-800">Tender Analysis</h3><button className="btn-secondary text-xs py-1.5 px-3"><Download size={13}/> Export</button></div>
          <div className="space-y-3">
            {tenderByStatus.map(t=>(
              <div key={t.status} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div><p className="text-sm font-medium text-gray-800">{t.status}</p><p className="text-xs text-gray-500">{t.count} tender{t.count!==1?'s':''}</p></div>
                <div className="text-right"><p className="text-sm font-bold text-gray-800">₹{(t.value/100000).toFixed(1)}L</p><p className="text-xs text-gray-400">total value</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-gray-800">Attendance Summary</h3><button className="btn-secondary text-xs py-1.5 px-3"><Download size={13}/> Export</button></div>
          <div className="grid grid-cols-3 gap-3">
            {[
              {label:'Present',value:MOCK_ATTENDANCE.filter(a=>a.status==='Present').length,color:'text-green-600 bg-green-50'},
              {label:'Absent',value:MOCK_ATTENDANCE.filter(a=>a.status==='Absent').length,color:'text-red-500 bg-red-50'},
              {label:'Late',value:MOCK_ATTENDANCE.filter(a=>a.status==='Late').length,color:'text-yellow-600 bg-yellow-50'},
            ].map(s=>(
              <div key={s.label} className={`p-3 rounded-xl text-center ${s.color}`}>
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-xs mt-0.5 opacity-70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Quick Report Exports</h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {reports.map(r=>(
            <div key={r.title} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
              <div className={`p-2.5 rounded-xl ${colorsMap[r.color]}`}><r.icon size={18}/></div>
              <div className="flex-1 min-w-0"><p className="text-sm font-medium text-gray-800">{r.title}</p><p className="text-xs text-gray-500 truncate">{r.desc}</p></div>
              <Download size={15} className="text-gray-400 group-hover:text-blue-600 flex-shrink-0"/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

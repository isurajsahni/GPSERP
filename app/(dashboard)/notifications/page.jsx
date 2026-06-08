'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_NOTIFICATIONS } from '@/lib/mockData';
import { Bell, CheckCheck, Trash2, CheckSquare, CalendarOff, FileText, Receipt, Megaphone, Gift } from 'lucide-react';

const TYPE_ICONS = { task: CheckSquare, leave: CalendarOff, tender: FileText, expense: Receipt, announcement: Megaphone, birthday: Gift };
const TYPE_COLORS = { task: 'bg-blue-100 text-blue-600', leave: 'bg-yellow-100 text-yellow-600', tender: 'bg-purple-100 text-purple-600', expense: 'bg-green-100 text-green-600', announcement: 'bg-red-100 text-red-600', birthday: 'bg-pink-100 text-pink-600' };

export default function NotificationsPage() {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const myNotifs = MOCK_NOTIFICATIONS.filter(n=>n.recipientId===user?.id||n.recipientId===null);
  const filtered = filter==='all'?myNotifs:filter==='unread'?myNotifs.filter(n=>!n.read):myNotifs.filter(n=>n.read);

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Bell size={24} className="text-blue-600" /> Notifications</h1>
          <p className="text-gray-500 text-sm mt-1">{myNotifs.filter(n=>!n.read).length} unread</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary text-xs py-2 px-3"><CheckCheck size={13}/> Mark all read</button>
          <button className="btn-secondary text-xs py-2 px-3 text-red-500"><Trash2 size={13}/> Clear all</button>
        </div>
      </div>

      <div className="flex gap-2">
        {[
          {id:'all',label:`All (${myNotifs.length})`},
          {id:'unread',label:`Unread (${myNotifs.filter(n=>!n.read).length})`},
          {id:'read',label:`Read (${myNotifs.filter(n=>n.read).length})`},
        ].map(f=>(
          <button key={f.id} onClick={()=>setFilter(f.id)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter===f.id?'bg-blue-600 text-white':'bg-white text-gray-600 border border-gray-300'}`}>{f.label}</button>
        ))}
      </div>

      <div className="card divide-y divide-gray-100">
        {filtered.length===0 ? (
          <div className="text-center py-16">
            <Bell size={40} className="mx-auto text-gray-300 mb-3"/>
            <p className="text-gray-500">No notifications</p>
          </div>
        ) : filtered.map(notif=>{
          const Icon = TYPE_ICONS[notif.type] || Bell;
          const colorClass = TYPE_COLORS[notif.type] || 'bg-gray-100 text-gray-600';
          return (
            <div key={notif.id} className={`flex items-start gap-4 px-5 py-4 hover:bg-gray-50 transition-colors ${!notif.read?'bg-blue-50/30':''}`}>
              <div className={`p-2.5 rounded-xl flex-shrink-0 ${colorClass}`}><Icon size={18}/></div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm font-medium ${!notif.read?'text-gray-900':'text-gray-700'}`}>{notif.title}</p>
                  {!notif.read && <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-1.5"/>}
                </div>
                <p className="text-sm text-gray-500 mt-0.5">{notif.message}</p>
                <p className="text-xs text-gray-400 mt-1">{notif.createdAt}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

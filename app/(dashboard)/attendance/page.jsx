'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { MOCK_ATTENDANCE, MOCK_USERS } from '@/lib/mockData';
import { Clock, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

const today = format(new Date(), 'yyyy-MM-dd');
const todayDisplay = format(new Date(), 'EEEE, MMMM d, yyyy');

const STATUS_STYLE = { Present: 'badge-green', Late: 'badge-yellow', Absent: 'badge-red', 'On Leave': 'badge-blue' };

export default function AttendancePage() {
  const { user } = useAuth();
  const [checkedIn, setCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState('');
  const [viewMode, setViewMode] = useState('my');

  const canViewTeam = user?.role === 'super_admin' || user?.role === 'operation';
  const myRecords = MOCK_ATTENDANCE.filter(a => a.employeeId === user?.id);
  const todayRecord = MOCK_ATTENDANCE.find(a => a.employeeId === user?.id && a.date === today);
  const teamToday = MOCK_ATTENDANCE.filter(a => a.date === today);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Clock size={24} className="text-blue-600" /> Attendance</h1>
          <p className="text-gray-500 text-sm mt-1">{todayDisplay}</p>
        </div>
        {canViewTeam && (
          <div className="flex gap-2">
            {['my', 'team'].map(m => (
              <button key={m} onClick={() => setViewMode(m)} className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${viewMode===m?'bg-blue-600 text-white':'bg-white text-gray-600 border border-gray-300'}`}>
                {m === 'my' ? 'My Attendance' : 'Team View'}
              </button>
            ))}
          </div>
        )}
      </div>

      {viewMode === 'my' && (
        <div className="card p-6">
          <h3 className="font-semibold text-gray-800 mb-4">Today's Check-in</h3>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex items-center gap-4 flex-1">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${(checkedIn||todayRecord?.checkIn)?'bg-green-100':'bg-gray-100'}`}>
                {(checkedIn||todayRecord?.checkIn) ? <CheckCircle size={32} className="text-green-600" /> : <Clock size={32} className="text-gray-400" />}
              </div>
              <div>
                <p className="font-medium text-gray-800">{(checkedIn||todayRecord?.checkIn) ? 'You are checked in' : 'Not checked in yet'}</p>
                {(checkedIn||todayRecord?.checkIn) && <p className="text-sm text-gray-500">Check-in: {checkInTime||todayRecord?.checkIn}</p>}
                {todayRecord?.checkOut && <p className="text-sm text-gray-500">Check-out: {todayRecord.checkOut}</p>}
              </div>
            </div>
            <div className="flex gap-3">
              {!(checkedIn||todayRecord?.checkIn) && (
                <button onClick={() => { setCheckInTime(format(new Date(),'HH:mm')); setCheckedIn(true); }} className="btn-primary">
                  <Clock size={16} /> Check In
                </button>
              )}
              {(checkedIn||todayRecord?.checkIn) && !todayRecord?.checkOut && (
                <button className="btn-danger"><Clock size={16} /> Check Out</button>
              )}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
            {[
              { label: 'Present Days', value: myRecords.filter(r=>r.status==='Present').length, color: 'text-green-600' },
              { label: 'Absent Days', value: myRecords.filter(r=>r.status==='Absent').length, color: 'text-red-500' },
              { label: 'Late Arrivals', value: myRecords.filter(r=>r.status==='Late').length, color: 'text-yellow-500' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {viewMode === 'my' && (
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200"><h3 className="font-semibold text-gray-800">Attendance History</h3></div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>{['Date','Check In','Check Out','Hours','Status'].map(h=><th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {myRecords.slice(0,10).map(r => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{r.date}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.checkIn||'—'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.checkOut||'Active'}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.hoursWorked?`${r.hoursWorked}h`:'—'}</td>
                    <td className="px-4 py-3"><span className={STATUS_STYLE[r.status]||'badge-gray'}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {viewMode === 'team' && canViewTeam && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Present', count: teamToday.filter(t=>t.status==='Present').length, color: 'text-green-600' },
              { label: 'Late', count: teamToday.filter(t=>t.status==='Late').length, color: 'text-yellow-600' },
              { label: 'Absent', count: MOCK_USERS.filter(u=>u.status==='Active').length - teamToday.length, color: 'text-red-500' },
              { label: 'On Leave', count: 1, color: 'text-blue-600' },
            ].map(s => (
              <div key={s.label} className="card p-4 text-center">
                <p className={`text-3xl font-bold ${s.color}`}>{s.count}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-200"><h3 className="font-semibold text-gray-800">Today — {today}</h3></div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>{['Employee','Check In','Check Out','Status'].map(h=><th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {MOCK_USERS.filter(u=>u.status==='Active').map(emp => {
                    const rec = teamToday.find(t=>t.employeeId===emp.id);
                    return (
                      <tr key={emp.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">
                              {emp.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-800">{emp.name}</p>
                              <p className="text-xs text-gray-500">{emp.department}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">{rec?.checkIn||'—'}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{rec?.checkOut||(rec?.checkIn?'Active':'—')}</td>
                        <td className="px-4 py-3"><span className={STATUS_STYLE[rec?.status||'Absent']}>{rec?.status||'Absent'}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

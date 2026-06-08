'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { ROLE_LABELS, ROLE_COLORS } from '@/lib/roles';
import { MOCK_USERS } from '@/lib/mockData';
import { User, Mail, Phone, Building2, Calendar, Edit3, Save, Lock, Upload, X } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [editing, setEditing] = useState(false);
  const [changingPwd, setChangingPwd] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });

  const fullUser = MOCK_USERS.find(u=>u.id===user?.id);
  const manager = MOCK_USERS.find(u=>u.id===fullUser?.reportingManager);

  const handleSave = () => { updateProfile(form); setEditing(false); };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><User size={24} className="text-blue-600"/> My Profile</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your personal information</p>
      </div>

      <div className="card overflow-hidden">
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-6 py-8">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-white text-3xl font-bold border-4 border-white/30">
                {user?.name?.split(' ').map(n=>n[0]).join('').slice(0,2)}
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Upload size={14} className="text-blue-700"/>
              </button>
            </div>
            <div>
              <h2 className="text-white text-xl font-bold">{user?.name}</h2>
              <span className={`mt-1 inline-block text-xs px-2.5 py-0.5 rounded-full font-medium ${ROLE_COLORS[user?.role]}`}>{ROLE_LABELS[user?.role]}</span>
              <p className="text-blue-200 text-sm mt-1">{user?.department}</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-gray-800">Personal Information</h3>
            {!editing ? (
              <button onClick={()=>setEditing(true)} className="btn-secondary text-xs py-2 px-3"><Edit3 size={13}/> Edit</button>
            ) : (
              <div className="flex gap-2">
                <button onClick={handleSave} className="btn-primary text-xs py-2 px-3"><Save size={13}/> Save</button>
                <button onClick={()=>setEditing(false)} className="btn-secondary text-xs py-2 px-3"><X size={13}/> Cancel</button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Full Name</label>
              {editing ? <input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /> :
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl"><User size={15} className="text-gray-400"/><span className="text-sm font-medium">{user?.name}</span></div>}
            </div>
            <div>
              <label className="label">Email</label>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl"><Mail size={15} className="text-gray-400"/><span className="text-sm font-medium">{user?.email}</span></div>
            </div>
            <div>
              <label className="label">Phone</label>
              {editing ? <input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /> :
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl"><Phone size={15} className="text-gray-400"/><span className="text-sm font-medium">{user?.phone||'Not set'}</span></div>}
            </div>
            <div>
              <label className="label">Department</label>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl"><Building2 size={15} className="text-gray-400"/><span className="text-sm font-medium">{user?.department}</span></div>
            </div>
            <div>
              <label className="label">Date of Joining</label>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl"><Calendar size={15} className="text-gray-400"/><span className="text-sm font-medium">{fullUser?.joinDate}</span></div>
            </div>
            <div>
              <label className="label">Reporting Manager</label>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl">
                {manager ? <>
                  <div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-white text-xs font-bold">{manager.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                  <span className="text-sm font-medium">{manager.name}</span>
                </> : <span className="text-sm text-gray-500">N/A</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800">Change Password</h3>
          <button onClick={()=>setChangingPwd(!changingPwd)} className="btn-secondary text-xs py-2 px-3"><Lock size={13}/> {changingPwd?'Cancel':'Change Password'}</button>
        </div>
        {changingPwd ? (
          <div className="space-y-4">
            <div><label className="label">Current Password</label><input type="password" className="input" placeholder="Enter current password"/></div>
            <div><label className="label">New Password</label><input type="password" className="input" placeholder="At least 8 characters"/></div>
            <div><label className="label">Confirm New Password</label><input type="password" className="input" placeholder="Repeat new password"/></div>
            <button className="btn-primary">Update Password</button>
          </div>
        ) : <p className="text-sm text-gray-500">Keep your account secure. Last changed: Never</p>}
      </div>
    </div>
  );
}

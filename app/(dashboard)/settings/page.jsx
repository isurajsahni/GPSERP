'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Settings, Building2, Bell, Shield, Database, Save, Upload, X } from 'lucide-react';

export default function SettingsPage() {
  const { user } = useAuth();
  if (user?.role !== 'super_admin') return <div className="flex items-center justify-center h-64 text-gray-500">Access denied — Super Admin only</div>;

  const [tab, setTab] = useState('company');
  const [company, setCompany] = useState({
    name:'GPSFDK.com', tagline:'Enterprise GPS Solutions',
    address:'123, Tech Park, Hyderabad, Telangana — 500032',
    email:'contact@gpsfdk.com', phone:'+91 40 4567 8901',
    gst:'36AAACG1234F1ZE', pan:'AAACG1234F',
    financialYear:'April - March', currency:'INR (₹)',
  });

  const tabs = [
    {id:'company',label:'Company',icon:Building2},
    {id:'notifications',label:'Notifications',icon:Bell},
    {id:'security',label:'Security',icon:Shield},
    {id:'audit',label:'Audit Logs',icon:Database},
  ];

  const auditLogs = [
    {action:'Employee Added',user:'Arjun Sharma',detail:'Added new employee Rahul Verma',time:'2026-06-03 14:22'},
    {action:'Leave Approved',user:'Priya Singh',detail:'Approved leave for Riya Mehta',time:'2026-06-03 11:05'},
    {action:'Tender Created',user:'Arjun Sharma',detail:'Created tender: Airport Baggage Tracking',time:'2026-06-02 16:30'},
    {action:'Payroll Run',user:'Arjun Sharma',detail:'Payroll processed for May 2026',time:'2026-06-01 09:00'},
    {action:'User Role Updated',user:'Arjun Sharma',detail:'Updated role for Neha Joshi',time:'2026-05-30 15:45'},
    {action:'Expense Approved',user:'Priya Singh',detail:'Approved expense: Adobe CC License',time:'2026-05-29 10:20'},
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Settings size={24} className="text-blue-600" /> Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Manage company configuration</p>
      </div>

      <div className="flex gap-6">
        <div className="w-48 flex-shrink-0">
          <div className="card p-2 space-y-0.5">
            {tabs.map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)} className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab===t.id?'bg-blue-600 text-white':'text-gray-600 hover:bg-gray-50'}`}>
                <t.icon size={16}/>{t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1">
          {tab === 'company' && (
            <div className="card p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">Company Profile</h2>
                <button className="btn-primary"><Save size={15}/> Save Changes</button>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl bg-blue-900 flex items-center justify-center text-white text-xs font-bold border-4 border-blue-200">GPS</div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Company Logo</p>
                  <p className="text-xs text-gray-500 mt-0.5">PNG, SVG recommended. Max 2MB.</p>
                  <button className="mt-2 btn-secondary text-xs py-1.5 px-3"><Upload size={13}/> Upload Logo</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Company Name</label><input className="input" value={company.name} onChange={e=>setCompany({...company,name:e.target.value})} /></div>
                <div><label className="label">Tagline</label><input className="input" value={company.tagline} onChange={e=>setCompany({...company,tagline:e.target.value})} /></div>
                <div className="col-span-2"><label className="label">Address</label><textarea className="input h-20 resize-none" value={company.address} onChange={e=>setCompany({...company,address:e.target.value})} /></div>
                <div><label className="label">Email</label><input type="email" className="input" value={company.email} onChange={e=>setCompany({...company,email:e.target.value})} /></div>
                <div><label className="label">Phone</label><input className="input" value={company.phone} onChange={e=>setCompany({...company,phone:e.target.value})} /></div>
                <div><label className="label">GST Number</label><input className="input" value={company.gst} onChange={e=>setCompany({...company,gst:e.target.value})} /></div>
                <div><label className="label">PAN Number</label><input className="input" value={company.pan} onChange={e=>setCompany({...company,pan:e.target.value})} /></div>
                <div><label className="label">Financial Year</label><select className="input" value={company.financialYear} onChange={e=>setCompany({...company,financialYear:e.target.value})}><option>April - March</option><option>January - December</option></select></div>
                <div><label className="label">Currency</label><select className="input" value={company.currency} onChange={e=>setCompany({...company,currency:e.target.value})}><option>INR (₹)</option><option>USD ($)</option><option>EUR (€)</option></select></div>
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-5">Notification Settings</h2>
              <div className="space-y-4">
                {[
                  {label:'Leave Requests',desc:'Notify approvers when leave is applied'},
                  {label:'Task Assignments',desc:'Notify employees when tasks are assigned'},
                  {label:'Tender Deadlines',desc:'Alert 7 days before tender deadline'},
                  {label:'Expense Approvals',desc:'Notify approvers for pending expenses'},
                  {label:'Birthday Reminders',desc:'Send birthday wishes to all employees'},
                  {label:'Work Anniversary',desc:'Celebrate work anniversaries'},
                  {label:'Attendance Alerts',desc:'Alert for late or absent employees'},
                ].map(item=>(
                  <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div><p className="text-sm font-medium text-gray-800">{item.label}</p><p className="text-xs text-gray-500 mt-0.5">{item.desc}</p></div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"/>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'security' && (
            <div className="card p-6 space-y-5">
              <h2 className="text-lg font-semibold text-gray-800">Security Settings</h2>
              <div className="space-y-3">
                {[
                  {label:'Two-Factor Authentication',desc:'Require 2FA for all admin logins',on:false},
                  {label:'Session Timeout',desc:'Auto logout after 8 hours of inactivity',on:true},
                  {label:'Login Attempt Limit',desc:'Lock account after 5 failed attempts',on:true},
                  {label:'IP Whitelisting',desc:'Restrict access to approved IPs only',on:false},
                ].map(item=>(
                  <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div><p className="text-sm font-medium text-gray-800">{item.label}</p><p className="text-xs text-gray-500 mt-0.5">{item.desc}</p></div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={item.on} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"/>
                    </label>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-gray-100"><button className="btn-danger">Reset All User Passwords</button></div>
            </div>
          )}

          {tab === 'audit' && (
            <div className="card overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="font-semibold text-gray-800">Audit Logs</h2>
                <button className="btn-secondary text-xs py-1.5 px-3">Export Logs</button>
              </div>
              <div className="divide-y divide-gray-100">
                {auditLogs.map((log,i)=>(
                  <div key={i} className="px-5 py-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{log.action}</span>
                        <p className="text-sm text-gray-800 mt-1">{log.detail}</p>
                        <p className="text-xs text-gray-500 mt-0.5">by {log.user}</p>
                      </div>
                      <span className="text-xs text-gray-400 flex-shrink-0 ml-4">{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

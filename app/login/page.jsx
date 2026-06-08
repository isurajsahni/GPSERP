'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, EyeOff, MapPin, Lock, Mail, AlertCircle } from 'lucide-react';

const DEMO_ACCOUNTS = [
  { role: 'Super Admin', email: 'admin@gpsfdk.com', password: 'admin123', color: 'bg-purple-100 text-purple-800' },
  { role: 'Web Developer', email: 'dev@gpsfdk.com', password: 'dev123', color: 'bg-blue-100 text-blue-800' },
  { role: 'Designer', email: 'design@gpsfdk.com', password: 'design123', color: 'bg-pink-100 text-pink-800' },
  { role: 'Marketing', email: 'marketing@gpsfdk.com', password: 'mkt123', color: 'bg-orange-100 text-orange-800' },
  { role: 'Operations', email: 'ops@gpsfdk.com', password: 'ops123', color: 'bg-green-100 text-green-800' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (acc) => { setEmail(acc.email); setPassword(acc.password); setError(''); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-8 py-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                <MapPin size={24} className="text-blue-900" />
              </div>
            </div>
            <h1 className="text-white text-2xl font-bold">GPSFDK.com</h1>
            <p className="text-blue-300 text-sm mt-1">Enterprise Resource Planning</p>
          </div>

          <div className="px-8 py-7">
            <h2 className="text-xl font-semibold text-gray-800 mb-1">Welcome back</h2>
            <p className="text-gray-500 text-sm mb-6">Sign in to your account to continue</p>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 mb-4 text-sm">
                <AlertCircle size={15} /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="input pl-9" placeholder="you@gpsfdk.com" />
                </div>
              </div>
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required className="input pl-9 pr-10" placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <button type="button" className="text-blue-600 hover:underline">Forgot password?</button>
              </div>

              <button type="submit" disabled={loading} className="w-full py-2.5 bg-blue-700 text-white rounded-lg font-medium text-sm hover:bg-blue-800 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                {loading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Signing in...</> : 'Sign In'}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-4 bg-white/10 backdrop-blur rounded-xl p-4">
          <p className="text-blue-200 text-xs font-medium mb-3 text-center">DEMO ACCOUNTS — Click to fill</p>
          <div className="grid grid-cols-1 gap-2">
            {DEMO_ACCOUNTS.map(acc => (
              <button key={acc.role} onClick={() => fillDemo(acc)} className="flex items-center justify-between px-3 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-xs text-white">
                <span className={`px-2 py-0.5 rounded-full font-medium text-xs ${acc.color}`}>{acc.role}</span>
                <span className="text-blue-200">{acc.email}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-blue-400 text-xs mt-4">© 2026 GPSFDK.com — All rights reserved</p>
      </div>
    </div>
  );
}

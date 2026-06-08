import Link from 'next/link';
import {
  MapPin, Users, Clock, Folder, CheckSquare, FileText, Receipt,
  Megaphone, Target, Package, BarChart3, ShieldCheck, ArrowRight, Banknote,
} from 'lucide-react';

const MODULES = [
  { icon: Users, title: 'HR & Employees', desc: 'Manage employees, roles, and departments in one place.' },
  { icon: Clock, title: 'Attendance & Leaves', desc: 'Track attendance, approve leave requests, and view holidays.' },
  { icon: Folder, title: 'Projects & Tasks', desc: 'Plan projects, assign tasks, and monitor progress.' },
  { icon: FileText, title: 'Tenders', desc: 'Track tenders from submission to award in a single pipeline.' },
  { icon: Megaphone, title: 'Campaigns & Leads', desc: 'Run marketing campaigns and manage your sales leads.' },
  { icon: Receipt, title: 'Finance & Expenses', desc: 'Handle expense requests, approvals, and budgets.' },
  { icon: Banknote, title: 'Payroll', desc: 'Process salaries and keep payroll records organized.' },
  { icon: Package, title: 'Assets & Inventory', desc: 'Keep track of company assets and inventory.' },
  { icon: BarChart3, title: 'Reports & Analytics', desc: 'Get insights across every part of the business.' },
];

const HIGHLIGHTS = [
  { icon: ShieldCheck, title: 'Role-based access', desc: 'Five built-in roles — Super Admin, Web Developer, Designer, Marketing, and Operations — each with tailored access.' },
  { icon: CheckSquare, title: 'All-in-one', desc: '13+ modules covering people, projects, finance, and growth in a single dashboard.' },
  { icon: Target, title: 'Built for GPSFDK', desc: 'Designed around how the GPSFDK team actually works, day to day.' },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Nav */}
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-blue-700 rounded-lg flex items-center justify-center">
              <MapPin size={18} className="text-white" />
            </div>
            <div className="leading-tight">
              <p className="font-bold text-gray-900">GPSFDK.com</p>
              <p className="text-[11px] text-gray-500 -mt-0.5">Enterprise ERP</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">Sign in</Link>
            <Link href="/register" className="btn-primary">Get Started <ArrowRight size={15} /></Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-medium mb-6">
            Enterprise Resource Planning
          </span>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto">
            Run your entire business from one dashboard
          </h1>
          <p className="text-blue-200 text-lg mt-5 max-w-2xl mx-auto">
            GPSFDK ERP brings HR, projects, finance, sales, and operations together —
            with role-based access for every team member.
          </p>
          <div className="flex items-center justify-center gap-4 mt-9">
            <Link href="/register" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-900 rounded-lg font-semibold text-sm hover:bg-blue-50 transition-colors">
              Create an account <ArrowRight size={16} />
            </Link>
            <Link href="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-lg font-semibold text-sm hover:bg-white/20 transition-colors">
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-6">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-6">
              <div className="w-11 h-11 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                <Icon size={20} className="text-blue-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1.5">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Everything your team needs</h2>
            <p className="text-gray-500 mt-3">One platform, every department covered.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MODULES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-blue-700" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{title}</h3>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Ready to get started?</h2>
        <p className="text-gray-500 mt-3 max-w-xl mx-auto">
          Create your account and start managing your business the smart way.
        </p>
        <div className="flex items-center justify-center gap-4 mt-8">
          <Link href="/register" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold text-sm hover:bg-blue-800 transition-colors">
            Create an account <ArrowRight size={16} />
          </Link>
          <Link href="/login" className="btn-secondary px-6 py-3">Sign in</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin size={16} className="text-blue-700" />
            <span className="text-sm font-medium">GPSFDK.com</span>
          </div>
          <p className="text-xs text-gray-400">© 2026 GPSFDK.com — All rights reserved</p>
        </div>
      </footer>
    </div>
  );
}

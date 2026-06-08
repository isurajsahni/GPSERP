export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  WEB_DEVELOPER: 'web_developer',
  DESIGNER: 'designer',
  MARKETING: 'marketing',
  OPERATION: 'operation',
};

export const ROLE_LABELS = {
  super_admin: 'Super Admin',
  web_developer: 'Web Developer',
  designer: 'Designer',
  marketing: 'Marketing',
  operation: 'Operation Management',
};

export const ROLE_COLORS = {
  super_admin: 'bg-purple-100 text-purple-800',
  web_developer: 'bg-blue-100 text-blue-800',
  designer: 'bg-pink-100 text-pink-800',
  marketing: 'bg-orange-100 text-orange-800',
  operation: 'bg-green-100 text-green-800',
};

// Module access per role: true = full, 'view' = read-only, 'self' = own records, 'request' = can request, false = no access
export const MODULE_ACCESS = {
  employees:      { super_admin: true,      web_developer: false,     designer: false,     marketing: false,     operation: 'view' },
  attendance:     { super_admin: true,      web_developer: 'self',    designer: 'self',    marketing: 'self',    operation: 'team' },
  leaves:         { super_admin: true,      web_developer: 'self',    designer: 'self',    marketing: 'self',    operation: 'team' },
  tenders:        { super_admin: true,      web_developer: false,     designer: false,     marketing: 'edit',    operation: true   },
  projects:       { super_admin: true,      web_developer: 'assigned',designer: 'assigned',marketing: 'assigned',operation: true   },
  tasks:          { super_admin: true,      web_developer: 'assigned',designer: 'assigned',marketing: 'assigned',operation: true   },
  payroll:        { super_admin: true,      web_developer: false,     designer: false,     marketing: false,     operation: 'view' },
  finance:        { super_admin: true,      web_developer: 'request', designer: 'request', marketing: 'request', operation: 'approve'},
  campaigns:      { super_admin: true,      web_developer: false,     designer: false,     marketing: true,      operation: false  },
  leads:          { super_admin: true,      web_developer: false,     designer: false,     marketing: true,      operation: false  },
  assets:         { super_admin: true,      web_developer: false,     designer: false,     marketing: false,     operation: true   },
  design_library: { super_admin: true,      web_developer: false,     designer: true,      marketing: false,     operation: false  },
  reports:        { super_admin: true,      web_developer: false,     designer: false,     marketing: false,     operation: true   },
  settings:       { super_admin: true,      web_developer: false,     designer: false,     marketing: false,     operation: false  },
  notifications:  { super_admin: true,      web_developer: true,      designer: true,      marketing: true,      operation: true   },
  profile:        { super_admin: true,      web_developer: true,      designer: true,      marketing: true,      operation: true   },
};

export function canAccess(role, module) {
  return MODULE_ACCESS[module]?.[role] ?? false;
}

export const SIDEBAR_MENUS = {
  super_admin: [
    { group: 'Overview', items: [
      { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Notifications', href: '/notifications', icon: 'Bell' },
    ]},
    { group: 'People', items: [
      { label: 'Employees', href: '/employees', icon: 'Users' },
      { label: 'Attendance', href: '/attendance', icon: 'Clock' },
      { label: 'Leaves', href: '/leaves', icon: 'CalendarOff' },
      { label: 'Payroll', href: '/payroll', icon: 'Banknote' },
    ]},
    { group: 'Business', items: [
      { label: 'Tenders', href: '/tenders', icon: 'FileText' },
      { label: 'Projects', href: '/projects', icon: 'Folder' },
      { label: 'Tasks', href: '/tasks', icon: 'CheckSquare' },
      { label: 'Campaigns', href: '/campaigns', icon: 'Megaphone' },
      { label: 'Leads', href: '/leads', icon: 'Target' },
    ]},
    { group: 'Finance & Assets', items: [
      { label: 'Finance & Expense', href: '/finance', icon: 'Receipt' },
      { label: 'Assets & Inventory', href: '/assets', icon: 'Package' },
      { label: 'Design Library', href: '/design-library', icon: 'ImageIcon' },
    ]},
    { group: 'Admin', items: [
      { label: 'Reports & Analytics', href: '/reports', icon: 'BarChart3' },
      { label: 'Settings', href: '/settings', icon: 'Settings' },
    ]},
  ],
  web_developer: [
    { group: 'Overview', items: [
      { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Notifications', href: '/notifications', icon: 'Bell' },
    ]},
    { group: 'Work', items: [
      { label: 'My Projects', href: '/projects', icon: 'Folder' },
      { label: 'My Tasks', href: '/tasks', icon: 'CheckSquare' },
    ]},
    { group: 'HR', items: [
      { label: 'Attendance', href: '/attendance', icon: 'Clock' },
      { label: 'Leaves', href: '/leaves', icon: 'CalendarOff' },
      { label: 'Expense Request', href: '/finance', icon: 'Receipt' },
    ]},
  ],
  designer: [
    { group: 'Overview', items: [
      { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Notifications', href: '/notifications', icon: 'Bell' },
    ]},
    { group: 'Work', items: [
      { label: 'My Projects', href: '/projects', icon: 'Folder' },
      { label: 'My Tasks', href: '/tasks', icon: 'CheckSquare' },
      { label: 'Design Library', href: '/design-library', icon: 'ImageIcon' },
    ]},
    { group: 'HR', items: [
      { label: 'Attendance', href: '/attendance', icon: 'Clock' },
      { label: 'Leaves', href: '/leaves', icon: 'CalendarOff' },
      { label: 'Expense Request', href: '/finance', icon: 'Receipt' },
    ]},
  ],
  marketing: [
    { group: 'Overview', items: [
      { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Notifications', href: '/notifications', icon: 'Bell' },
    ]},
    { group: 'Work', items: [
      { label: 'Campaigns', href: '/campaigns', icon: 'Megaphone' },
      { label: 'Leads', href: '/leads', icon: 'Target' },
      { label: 'My Tasks', href: '/tasks', icon: 'CheckSquare' },
      { label: 'Tenders', href: '/tenders', icon: 'FileText' },
    ]},
    { group: 'HR', items: [
      { label: 'Attendance', href: '/attendance', icon: 'Clock' },
      { label: 'Leaves', href: '/leaves', icon: 'CalendarOff' },
      { label: 'Expense Request', href: '/finance', icon: 'Receipt' },
    ]},
  ],
  operation: [
    { group: 'Overview', items: [
      { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Notifications', href: '/notifications', icon: 'Bell' },
    ]},
    { group: 'People', items: [
      { label: 'Employees', href: '/employees', icon: 'Users' },
      { label: 'Attendance', href: '/attendance', icon: 'Clock' },
      { label: 'Leaves', href: '/leaves', icon: 'CalendarOff' },
      { label: 'Payroll', href: '/payroll', icon: 'Banknote' },
    ]},
    { group: 'Business', items: [
      { label: 'Tenders', href: '/tenders', icon: 'FileText' },
      { label: 'Projects', href: '/projects', icon: 'Folder' },
      { label: 'Tasks', href: '/tasks', icon: 'CheckSquare' },
      { label: 'Finance & Expense', href: '/finance', icon: 'Receipt' },
      { label: 'Assets & Inventory', href: '/assets', icon: 'Package' },
    ]},
    { group: 'Reports', items: [
      { label: 'Reports & Analytics', href: '/reports', icon: 'BarChart3' },
    ]},
  ],
};

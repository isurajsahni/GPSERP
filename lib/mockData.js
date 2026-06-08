import { format, subDays, addDays } from 'date-fns';

const today = new Date();
const fmt = (d) => format(d, 'yyyy-MM-dd');

export const MOCK_USERS = [
  { id: 1, name: 'Arjun Sharma', email: 'admin@gpsfdk.com', password: 'admin123', role: 'super_admin', department: 'Management', avatar: null, phone: '+91 98765 43210', joinDate: '2020-01-15', salary: 150000, status: 'Active', reportingManager: null },
  { id: 2, name: 'Riya Mehta', email: 'dev@gpsfdk.com', password: 'dev123', role: 'web_developer', department: 'Technology', avatar: null, phone: '+91 98765 11111', joinDate: '2021-03-10', salary: 85000, status: 'Active', reportingManager: 1 },
  { id: 3, name: 'Sneha Kapoor', email: 'design@gpsfdk.com', password: 'design123', role: 'designer', department: 'Design', avatar: null, phone: '+91 98765 22222', joinDate: '2021-06-20', salary: 72000, status: 'Active', reportingManager: 1 },
  { id: 4, name: 'Vikram Nair', email: 'marketing@gpsfdk.com', password: 'mkt123', role: 'marketing', department: 'Marketing', avatar: null, phone: '+91 98765 33333', joinDate: '2022-01-05', salary: 68000, status: 'Active', reportingManager: 1 },
  { id: 5, name: 'Priya Singh', email: 'ops@gpsfdk.com', password: 'ops123', role: 'operation', department: 'Operations', avatar: null, phone: '+91 98765 44444', joinDate: '2020-09-01', salary: 95000, status: 'Active', reportingManager: 1 },
  { id: 6, name: 'Amit Kumar', email: 'amit@gpsfdk.com', password: 'pass123', role: 'web_developer', department: 'Technology', avatar: null, phone: '+91 87654 11111', joinDate: '2022-05-15', salary: 78000, status: 'Active', reportingManager: 2 },
  { id: 7, name: 'Neha Joshi', email: 'neha@gpsfdk.com', password: 'pass123', role: 'designer', department: 'Design', avatar: null, phone: '+91 87654 22222', joinDate: '2023-01-10', salary: 65000, status: 'Active', reportingManager: 3 },
  { id: 8, name: 'Rahul Verma', email: 'rahul@gpsfdk.com', password: 'pass123', role: 'marketing', department: 'Marketing', avatar: null, phone: '+91 87654 33333', joinDate: '2022-08-20', salary: 62000, status: 'On Leave', reportingManager: 4 },
];

export const MOCK_PROJECTS = [
  { id: 1, name: 'GPSFDK Website Redesign', description: 'Complete overhaul of company website with modern UI', status: 'In Progress', priority: 'High', startDate: fmt(subDays(today, 30)), endDate: fmt(addDays(today, 60)), assignees: [2, 3, 6], manager: 1, budget: 250000, spent: 85000, progress: 40, tags: ['web', 'design'] },
  { id: 2, name: 'GPS Fleet Tracker v2', description: 'New version of GPS tracking platform with real-time features', status: 'In Progress', priority: 'Critical', startDate: fmt(subDays(today, 60)), endDate: fmt(addDays(today, 30)), assignees: [2, 6], manager: 5, budget: 500000, spent: 210000, progress: 65, tags: ['web', 'api'] },
  { id: 3, name: 'Q2 Marketing Campaign', description: 'Multi-channel marketing campaign for Q2 2026', status: 'In Progress', priority: 'Medium', startDate: fmt(subDays(today, 10)), endDate: fmt(addDays(today, 50)), assignees: [4, 8], manager: 5, budget: 150000, spent: 32000, progress: 25, tags: ['marketing'] },
  { id: 4, name: 'Brand Identity Update', description: 'Update company brand guidelines and visual identity', status: 'Under Review', priority: 'Medium', startDate: fmt(subDays(today, 45)), endDate: fmt(addDays(today, 10)), assignees: [3, 7], manager: 1, budget: 80000, spent: 70000, progress: 90, tags: ['design', 'branding'] },
  { id: 5, name: 'ERP System Integration', description: 'Integrate ERP with existing CRM and accounting software', status: 'To Do', priority: 'High', startDate: fmt(addDays(today, 7)), endDate: fmt(addDays(today, 90)), assignees: [2], manager: 5, budget: 350000, spent: 0, progress: 0, tags: ['web', 'integration'] },
];

export const MOCK_TASKS = [
  { id: 1, title: 'Design homepage wireframes', description: 'Create wireframes for new homepage layout', projectId: 1, assigneeId: 3, priority: 'High', status: 'Completed', dueDate: fmt(subDays(today, 5)), timeLogged: 8, createdAt: fmt(subDays(today, 15)) },
  { id: 2, title: 'Implement auth system', description: 'JWT-based authentication with refresh tokens', projectId: 2, assigneeId: 2, priority: 'Critical', status: 'In Progress', dueDate: fmt(addDays(today, 3)), timeLogged: 24, createdAt: fmt(subDays(today, 20)) },
  { id: 3, title: 'Create social media graphics', description: 'Design assets for Instagram, LinkedIn, Facebook', projectId: 3, assigneeId: 3, priority: 'Medium', status: 'In Progress', dueDate: fmt(addDays(today, 7)), timeLogged: 6, createdAt: fmt(subDays(today, 5)) },
  { id: 4, title: 'SEO keyword research', description: 'Identify target keywords for Q2 campaign', projectId: 3, assigneeId: 4, priority: 'Medium', status: 'Completed', dueDate: fmt(subDays(today, 2)), timeLogged: 4, createdAt: fmt(subDays(today, 10)) },
  { id: 5, title: 'Set up GPS tracking API', description: 'Configure real-time GPS data streaming endpoint', projectId: 2, assigneeId: 6, priority: 'Critical', status: 'Under Review', dueDate: fmt(addDays(today, 1)), timeLogged: 32, createdAt: fmt(subDays(today, 25)) },
  { id: 6, title: 'Logo refinement', description: 'Refine GPSFDK logo based on feedback', projectId: 4, assigneeId: 3, priority: 'High', status: 'Under Review', dueDate: fmt(addDays(today, 5)), timeLogged: 10, createdAt: fmt(subDays(today, 12)) },
  { id: 7, title: 'Blog post - Fleet management trends', description: 'Write 1500-word article on industry trends', projectId: 3, assigneeId: 4, priority: 'Low', status: 'To Do', dueDate: fmt(addDays(today, 14)), timeLogged: 0, createdAt: fmt(subDays(today, 3)) },
  { id: 8, title: 'Mobile responsive CSS', description: 'Ensure website is fully responsive on all devices', projectId: 1, assigneeId: 2, priority: 'High', status: 'In Progress', dueDate: fmt(addDays(today, 10)), timeLogged: 12, createdAt: fmt(subDays(today, 8)) },
  { id: 9, title: 'Database schema design', description: 'Design ERP database schema', projectId: 5, assigneeId: 2, priority: 'Critical', status: 'To Do', dueDate: fmt(addDays(today, 20)), timeLogged: 0, createdAt: fmt(subDays(today, 1)) },
  { id: 10, title: 'Color palette guide', description: 'Document brand color palette usage', projectId: 4, assigneeId: 7, priority: 'Medium', status: 'Completed', dueDate: fmt(subDays(today, 7)), timeLogged: 5, createdAt: fmt(subDays(today, 20)) },
];

export const MOCK_TENDERS = [
  { id: 1, title: 'Smart City GPS Surveillance', client: 'Delhi Municipal Corporation', authority: 'Ministry of Urban Development', value: 4500000, category: 'Government', status: 'Awarded', deadline: fmt(subDays(today, 10)), documents: 3, description: 'GPS tracking for 500 city vehicles' },
  { id: 2, title: 'Fleet Management System', client: 'SRS Logistics', authority: 'Private', value: 1200000, category: 'Private', status: 'Under Evaluation', deadline: fmt(addDays(today, 5)), documents: 5, description: 'Real-time fleet tracking and management' },
  { id: 3, title: 'School Bus Safety System', client: 'CBSE Board Rajasthan', authority: 'State Education Dept', value: 850000, category: 'Education', status: 'Published', deadline: fmt(addDays(today, 15)), documents: 2, description: 'GPS + panic button for school buses' },
  { id: 4, title: 'Ambulance Tracking Portal', client: 'State Health Mission', authority: 'Health Ministry', value: 3200000, category: 'Healthcare', status: 'Draft', deadline: fmt(addDays(today, 30)), documents: 0, description: 'Real-time ambulance dispatch tracking' },
  { id: 5, title: 'Mining Vehicle Tracker', client: 'Coal India Limited', authority: 'Ministry of Coal', value: 7800000, category: 'Government', status: 'Closed', deadline: fmt(subDays(today, 45)), documents: 8, description: 'Heavy mining vehicle GPS tracking' },
  { id: 6, title: 'Airport Baggage Tracking', client: 'AAI Hyderabad', authority: 'Airport Authority of India', value: 2100000, category: 'Government', status: 'Under Evaluation', deadline: fmt(addDays(today, 8)), documents: 4, description: 'RFID + GPS baggage tracking system' },
];

export const MOCK_LEAVES = [
  { id: 1, employeeId: 2, employeeName: 'Riya Mehta', type: 'Sick', from: fmt(subDays(today, 3)), to: fmt(subDays(today, 2)), days: 2, reason: 'Fever and cold', status: 'Approved', appliedOn: fmt(subDays(today, 4)) },
  { id: 2, employeeId: 4, employeeName: 'Vikram Nair', type: 'Casual', from: fmt(addDays(today, 5)), to: fmt(addDays(today, 6)), days: 2, reason: 'Personal work', status: 'Pending', appliedOn: fmt(today) },
  { id: 3, employeeId: 8, employeeName: 'Rahul Verma', type: 'Earned', from: fmt(subDays(today, 7)), to: fmt(subDays(today, 3)), days: 5, reason: 'Annual vacation', status: 'Approved', appliedOn: fmt(subDays(today, 14)) },
  { id: 4, employeeId: 3, employeeName: 'Sneha Kapoor', type: 'Compensatory', from: fmt(addDays(today, 2)), to: fmt(addDays(today, 2)), days: 1, reason: 'Worked on Sunday', status: 'Pending', appliedOn: fmt(today) },
  { id: 5, employeeId: 6, employeeName: 'Amit Kumar', type: 'Unpaid', from: fmt(addDays(today, 10)), to: fmt(addDays(today, 12)), days: 3, reason: 'Personal emergency', status: 'Rejected', appliedOn: fmt(subDays(today, 2)) },
];

export const MOCK_ATTENDANCE = [
  { id: 1, employeeId: 2, date: fmt(today), checkIn: '09:02', checkOut: null, status: 'Present', hoursWorked: null },
  { id: 2, employeeId: 3, date: fmt(today), checkIn: '09:15', checkOut: null, status: 'Present', hoursWorked: null },
  { id: 3, employeeId: 4, date: fmt(today), checkIn: '09:30', checkOut: null, status: 'Late', hoursWorked: null },
  { id: 4, employeeId: 6, date: fmt(today), checkIn: '08:55', checkOut: null, status: 'Present', hoursWorked: null },
  { id: 5, employeeId: 5, date: fmt(today), checkIn: '08:45', checkOut: null, status: 'Present', hoursWorked: null },
  ...Array.from({ length: 20 }, (_, i) => ({
    id: 100 + i, employeeId: [2, 3, 4, 5, 6][i % 5],
    date: fmt(subDays(today, Math.floor(i / 5) + 1)),
    checkIn: ['08:55', '09:02', '09:10', '08:45', '09:20'][i % 5],
    checkOut: ['18:00', '17:45', '18:30', '17:55', '18:10'][i % 5],
    status: i % 7 === 0 ? 'Absent' : i % 11 === 0 ? 'Late' : 'Present',
    hoursWorked: [9.08, 8.72, 9.33, 9.17, 8.83][i % 5],
  })),
];

export const MOCK_EXPENSES = [
  { id: 1, employeeId: 2, employeeName: 'Riya Mehta', title: 'AWS Server Cost', amount: 12500, category: 'Infrastructure', date: fmt(subDays(today, 5)), status: 'Approved', receipt: true },
  { id: 2, employeeId: 4, employeeName: 'Vikram Nair', title: 'Facebook Ads', amount: 25000, category: 'Marketing', date: fmt(subDays(today, 3)), status: 'Pending', receipt: true },
  { id: 3, employeeId: 3, employeeName: 'Sneha Kapoor', title: 'Adobe CC License', amount: 8000, category: 'Software', date: fmt(subDays(today, 7)), status: 'Approved', receipt: true },
  { id: 4, employeeId: 5, employeeName: 'Priya Singh', title: 'Office Supplies', amount: 3200, category: 'Operations', date: fmt(subDays(today, 2)), status: 'Approved', receipt: false },
  { id: 5, employeeId: 6, employeeName: 'Amit Kumar', title: 'Domain Registration', amount: 1500, category: 'Infrastructure', date: fmt(today), status: 'Pending', receipt: true },
  { id: 6, employeeId: 4, employeeName: 'Vikram Nair', title: 'Event Sponsorship', amount: 50000, category: 'Marketing', date: fmt(subDays(today, 1)), status: 'Rejected', receipt: true },
];

export const MOCK_CAMPAIGNS = [
  { id: 1, name: 'Q2 GPS Awareness Drive', channel: 'Social Media', budget: 80000, spent: 32000, leads: 145, status: 'Active', startDate: fmt(subDays(today, 20)), endDate: fmt(addDays(today, 40)), assignedTo: 4 },
  { id: 2, name: 'Fleet Management Webinar', channel: 'Email + LinkedIn', budget: 25000, spent: 18500, leads: 67, status: 'Active', startDate: fmt(subDays(today, 5)), endDate: fmt(addDays(today, 25)), assignedTo: 8 },
  { id: 3, name: 'School Safety Campaign', channel: 'Facebook + Instagram', budget: 45000, spent: 45000, leads: 212, status: 'Completed', startDate: fmt(subDays(today, 60)), endDate: fmt(subDays(today, 15)), assignedTo: 4 },
  { id: 4, name: 'B2B Cold Email Blast', channel: 'Email', budget: 15000, spent: 0, leads: 0, status: 'Draft', startDate: fmt(addDays(today, 10)), endDate: fmt(addDays(today, 40)), assignedTo: 8 },
];

export const MOCK_LEADS = [
  { id: 1, name: 'Rajesh Transporters', contact: 'Rajesh Gupta', email: 'rajesh@transport.com', phone: '+91 99001 23456', source: 'Website', status: 'Qualified', value: 350000, assignedTo: 4, lastContact: fmt(subDays(today, 1)) },
  { id: 2, name: 'Delhi School Trust', contact: 'Anita Sharma', email: 'anita@dst.edu', phone: '+91 98001 11111', source: 'Campaign', status: 'Contacted', value: 120000, assignedTo: 4, lastContact: fmt(subDays(today, 3)) },
  { id: 3, name: 'Sunrise Logistics', contact: 'Mohan Verma', email: 'mohan@sunrise.in', phone: '+91 97001 22222', source: 'Referral', status: 'Converted', value: 480000, assignedTo: 8, lastContact: fmt(subDays(today, 7)) },
  { id: 4, name: 'ABC Mining Corp', contact: 'Suresh Patel', email: 'suresh@abc.com', phone: '+91 96001 33333', source: 'Trade Show', status: 'New', value: 900000, assignedTo: 4, lastContact: fmt(today) },
  { id: 5, name: 'City Hospital Network', contact: 'Dr. Kavita Rao', email: 'kavita@cityhosp.com', phone: '+91 95001 44444', source: 'LinkedIn', status: 'Lost', value: 220000, assignedTo: 8, lastContact: fmt(subDays(today, 14)) },
];

export const MOCK_ASSETS = [
  { id: 1, name: 'MacBook Pro 14"', category: 'Laptop', serialNo: 'MBP-2023-001', assignedTo: 2, status: 'Assigned', purchaseDate: '2023-01-15', value: 185000, condition: 'Good' },
  { id: 2, name: 'Dell XPS 15', category: 'Laptop', serialNo: 'DXP-2022-003', assignedTo: 3, status: 'Assigned', purchaseDate: '2022-06-10', value: 135000, condition: 'Good' },
  { id: 3, name: 'iPhone 15 Pro', category: 'Mobile', serialNo: 'IPH-2024-001', assignedTo: 1, status: 'Assigned', purchaseDate: '2024-01-20', value: 115000, condition: 'Excellent' },
  { id: 4, name: 'LG 27" Monitor', category: 'Monitor', serialNo: 'LGM-2023-005', assignedTo: 6, status: 'Assigned', purchaseDate: '2023-03-20', value: 28000, condition: 'Good' },
  { id: 5, name: 'Lenovo ThinkPad', category: 'Laptop', serialNo: 'LTP-2021-008', assignedTo: null, status: 'Available', purchaseDate: '2021-09-01', value: 95000, condition: 'Fair' },
  { id: 6, name: 'Adobe CC License', category: 'Software', serialNo: 'ADO-CC-2024', assignedTo: 3, status: 'Assigned', purchaseDate: '2024-01-01', value: 55000, condition: 'Active' },
  { id: 7, name: 'Office Chair Executive', category: 'Furniture', serialNo: 'FUR-2022-012', assignedTo: 1, status: 'Assigned', purchaseDate: '2022-01-01', value: 18000, condition: 'Good' },
];

export const MOCK_DESIGN_ASSETS = [
  { id: 1, name: 'GPSFDK Primary Logo', type: 'Logo', format: 'SVG/PNG', size: '2.4 MB', uploadedBy: 3, uploadedOn: fmt(subDays(today, 30)), version: 3, tags: ['logo', 'branding'], url: '#' },
  { id: 2, name: 'Company Brand Guidelines', type: 'Document', format: 'PDF', size: '8.1 MB', uploadedBy: 3, uploadedOn: fmt(subDays(today, 20)), version: 2, tags: ['branding', 'guide'], url: '#' },
  { id: 3, name: 'Social Media Template Pack', type: 'Template', format: 'PSD/AI', size: '45 MB', uploadedBy: 7, uploadedOn: fmt(subDays(today, 10)), version: 1, tags: ['social', 'template'], url: '#' },
  { id: 4, name: 'Product Screenshots 2026', type: 'Image', format: 'PNG', size: '12 MB', uploadedBy: 3, uploadedOn: fmt(subDays(today, 5)), version: 1, tags: ['product', 'screenshot'], url: '#' },
  { id: 5, name: 'Email Header Templates', type: 'Template', format: 'HTML/PSD', size: '5.2 MB', uploadedBy: 7, uploadedOn: fmt(subDays(today, 7)), version: 2, tags: ['email', 'template'], url: '#' },
  { id: 6, name: 'Icon Library v2', type: 'Icons', format: 'SVG', size: '1.8 MB', uploadedBy: 3, uploadedOn: fmt(subDays(today, 3)), version: 2, tags: ['icons', 'ui'], url: '#' },
];

export const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'New Task Assigned', message: 'You have been assigned "Implement auth system"', type: 'task', read: false, createdAt: fmt(today), recipientId: 2 },
  { id: 2, title: 'Leave Approved', message: 'Your sick leave for Jun 1-2 has been approved', type: 'leave', read: false, createdAt: fmt(subDays(today, 1)), recipientId: 2 },
  { id: 3, title: 'Tender Deadline Alert', message: 'Fleet Management System tender deadline in 5 days', type: 'tender', read: true, createdAt: fmt(subDays(today, 1)), recipientId: 1 },
  { id: 4, title: 'Company Announcement', message: 'Office will remain closed on June 10 (Public Holiday)', type: 'announcement', read: false, createdAt: fmt(subDays(today, 2)), recipientId: null },
  { id: 5, title: 'Expense Approved', message: 'Your expense request for AWS Server Cost (₹12,500) was approved', type: 'expense', read: true, createdAt: fmt(subDays(today, 3)), recipientId: 2 },
  { id: 6, title: 'Happy Birthday!', message: 'Wishing Sneha Kapoor a very happy birthday today! 🎉', type: 'birthday', read: false, createdAt: fmt(today), recipientId: null },
];

export const MOCK_PAYROLL = [
  { id: 1, employeeId: 2, month: 'May 2026', basic: 50000, hra: 20000, da: 5000, allowances: 10000, gross: 85000, pf: 6000, tds: 8500, esi: 1275, netPay: 69225, status: 'Paid', paidOn: '2026-06-01' },
  { id: 2, employeeId: 3, month: 'May 2026', basic: 42000, hra: 16800, da: 4200, allowances: 9000, gross: 72000, pf: 5040, tds: 7200, esi: 1080, netPay: 58680, status: 'Paid', paidOn: '2026-06-01' },
  { id: 3, employeeId: 4, month: 'May 2026', basic: 40000, hra: 16000, da: 4000, allowances: 8000, gross: 68000, pf: 4800, tds: 6800, esi: 1020, netPay: 55380, status: 'Paid', paidOn: '2026-06-01' },
  { id: 4, employeeId: 5, month: 'May 2026', basic: 55000, hra: 22000, da: 5500, allowances: 12500, gross: 95000, pf: 6600, tds: 9500, esi: 1425, netPay: 77475, status: 'Paid', paidOn: '2026-06-01' },
  { id: 5, employeeId: 6, month: 'May 2026', basic: 46000, hra: 18400, da: 4600, allowances: 9000, gross: 78000, pf: 5520, tds: 7800, esi: 1170, netPay: 63510, status: 'Pending', paidOn: null },
];

export const MOCK_NOTICES = [
  { id: 1, title: 'Q2 2026 Performance Review Dates', body: 'Performance reviews for Q2 2026 will be held from June 15–20. Managers, please submit evaluations by June 12.', postedBy: 1, postedByName: 'Arjun Sharma', postedAt: '2026-06-03T10:00:00', priority: 'normal', pinned: true },
  { id: 2, title: 'New WFH Policy – Effective June 1', body: 'Effective June 1, all employees are eligible for up to 2 WFH days per week. Please coordinate with your team leads in advance.', postedBy: 5, postedByName: 'Priya Singh', postedAt: '2026-05-30T11:00:00', priority: 'urgent', pinned: true },
  { id: 3, title: 'Office Closed – Sunday, June 7', body: 'Gentle reminder: the office will be closed this Sunday, June 7. No emergency work is expected.', postedBy: 1, postedByName: 'Arjun Sharma', postedAt: '2026-06-03T09:30:00', priority: 'normal', pinned: false },
  { id: 4, title: 'GPS Fleet Tracker v2 – UAT starts Monday', body: 'User acceptance testing for GPS Fleet Tracker v2 begins Monday, June 8. Dev team, ensure the staging environment is ready by EOD Friday.', postedBy: 1, postedByName: 'Arjun Sharma', postedAt: '2026-06-02T16:00:00', priority: 'normal', pinned: false },
];

export const MOCK_EOM_RANKINGS = [
  { userId: 2, name: 'Riya Mehta', role: 'Web Developer', points: 28, rank: 1, achievements: ['Best thought ×3', 'Perfect attendance', 'Project milestone'] },
  { userId: 5, name: 'Priya Singh', role: 'Operations', points: 24, rank: 2, achievements: ['Best thought ×2', 'On-time delivery ×4'] },
  { userId: 3, name: 'Sneha Kapoor', role: 'Designer', points: 22, rank: 3, achievements: ['Best thought ×2', 'Design milestone'] },
  { userId: 4, name: 'Vikram Nair', role: 'Marketing', points: 18, rank: 4, achievements: ['Best thought ×1', 'Lead conversion'] },
  { userId: 6, name: 'Amit Kumar', role: 'Web Developer', points: 15, rank: 5, achievements: ['Best thought ×1', 'Bug fixes'] },
  { userId: 7, name: 'Neha Joshi', role: 'Designer', points: 12, rank: 6, achievements: ['Best thought ×1'] },
  { userId: 8, name: 'Rahul Verma', role: 'Marketing', points: 8, rank: 7, achievements: ['Best thought ×1'] },
];

export const MOCK_EOY_RANKINGS = [
  { userId: 5, name: 'Priya Singh', role: 'Operations', points: 142, rank: 1, achievements: ['EOM Jan', 'EOM Mar', 'Best thought ×18'] },
  { userId: 2, name: 'Riya Mehta', role: 'Web Developer', points: 135, rank: 2, achievements: ['EOM Feb', 'Best thought ×15', 'Project lead'] },
  { userId: 3, name: 'Sneha Kapoor', role: 'Designer', points: 120, rank: 3, achievements: ['EOM Apr', 'Best thought ×12'] },
  { userId: 6, name: 'Amit Kumar', role: 'Web Developer', points: 95, rank: 4, achievements: ['Best thought ×10'] },
  { userId: 4, name: 'Vikram Nair', role: 'Marketing', points: 88, rank: 5, achievements: ['Best thought ×8'] },
  { userId: 7, name: 'Neha Joshi', role: 'Designer', points: 72, rank: 6, achievements: ['Best thought ×7'] },
  { userId: 8, name: 'Rahul Verma', role: 'Marketing', points: 45, rank: 7, achievements: ['Best thought ×4'] },
];

export const MOCK_CHAT_MESSAGES = [
  { id: 1, userId: 2, userName: 'Riya Mehta', message: "Good Morning GPS 🌟 Every great journey begins with a single step. Let's make today count!", postedAt: '2026-06-04T09:03:00', isGoodMorning: true, earnedEomPoint: true },
  { id: 2, userId: 3, userName: 'Sneha Kapoor', message: 'Good Morning GPS ☀️ Creativity is intelligence having fun. Let\'s design something beautiful today!', postedAt: '2026-06-04T09:08:00', isGoodMorning: true, earnedEomPoint: false },
  { id: 3, userId: 6, userName: 'Amit Kumar', message: 'Good Morning GPS 💪 The secret to getting ahead is getting started. Let\'s code hard!', postedAt: '2026-06-04T09:12:00', isGoodMorning: true, earnedEomPoint: false },
  { id: 4, userId: 5, userName: 'Priya Singh', message: "Good Morning GPS 🚀 Success is not final, failure is not fatal — it's the courage to continue that counts.", postedAt: '2026-06-04T09:20:00', isGoodMorning: true, earnedEomPoint: true },
];

export const HOLIDAYS = [
  { date: '2026-01-26', name: 'Republic Day' },
  { date: '2026-03-25', name: 'Holi' },
  { date: '2026-04-14', name: 'Ambedkar Jayanti' },
  { date: '2026-05-01', name: 'Labour Day' },
  { date: '2026-06-10', name: 'Regional Holiday' },
  { date: '2026-08-15', name: 'Independence Day' },
  { date: '2026-10-02', name: 'Gandhi Jayanti' },
  { date: '2026-10-20', name: 'Dussehra' },
  { date: '2026-11-10', name: 'Diwali' },
  { date: '2026-12-25', name: 'Christmas' },
];

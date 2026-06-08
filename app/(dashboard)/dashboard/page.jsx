'use client';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { format } from 'date-fns';
import {
  Trophy, Crown, Bell, Pin, Plus, X, AlertTriangle,
  MessageCircle, CheckCircle, Clock, LogOut, Send,
} from 'lucide-react';
import {
  MOCK_EOM_RANKINGS, MOCK_EOY_RANKINGS,
  MOCK_NOTICES, MOCK_CHAT_MESSAGES,
} from '@/lib/mockData';

const AVATAR_COLORS = [
  'bg-blue-500', 'bg-purple-500', 'bg-green-500',
  'bg-orange-500', 'bg-pink-500', 'bg-teal-500', 'bg-indigo-500',
];

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
}

function Avatar({ name, size = 'md' }) {
  const color = AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
  const sz = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-12 h-12 text-base' };
  return (
    <div className={`${sz[size]} ${color} rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0`}>
      {getInitials(name)}
    </div>
  );
}

const PODIUM = {
  1: { bg: 'bg-yellow-50', border: 'border-yellow-300', text: 'text-yellow-700', ring: 'ring-2 ring-yellow-300', emoji: '🥇' },
  2: { bg: 'bg-gray-50',   border: 'border-gray-300',   text: 'text-gray-700',   ring: '',                       emoji: '🥈' },
  3: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', ring: '',                       emoji: '🥉' },
};

function LiveRankings() {
  const [tab, setTab] = useState('eom');
  const list = tab === 'eom' ? MOCK_EOM_RANKINGS : MOCK_EOY_RANKINGS;
  const top3 = list.slice(0, 3);
  const rest = list.slice(3);

  // Podium order: silver(2nd) left, gold(1st) center, bronze(3rd) right
  const podiumOrder = [top3[1], top3[0], top3[2]];
  const podiumRanks = [2, 1, 3];

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Trophy size={20} className="text-yellow-500" />
          <h2 className="font-semibold text-gray-800">Live Rankings</h2>
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {['eom', 'eoy'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${tab === t ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {t === 'eom' ? 'Employee of the Month' : 'Employee of the Year'}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 podium */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {podiumOrder.map((emp, i) => {
          if (!emp) return <div key={i} />;
          const rank = podiumRanks[i];
          const m = PODIUM[rank];
          return (
            <div
              key={emp.userId}
              className={`relative flex flex-col items-center px-3 py-4 rounded-xl border ${m.bg} ${m.border} ${m.ring}`}
            >
              {rank === 1 && (
                <Crown size={14} className="absolute -top-2 left-1/2 -translate-x-1/2 text-yellow-500" />
              )}
              <span className="text-xl mb-2">{m.emoji}</span>
              <Avatar name={emp.name} size={rank === 1 ? 'lg' : 'md'} />
              <p className={`text-xs font-semibold mt-2 text-center leading-tight ${m.text}`}>
                {emp.name.split(' ')[0]}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{emp.role}</p>
              <p className={`text-sm font-bold mt-1 ${m.text}`}>{emp.points} pts</p>
              <div className="flex flex-wrap gap-1 justify-center mt-2">
                {emp.achievements.slice(0, 2).map(a => (
                  <span key={a} className="text-xs bg-white bg-opacity-70 text-gray-500 px-1.5 py-0.5 rounded-full border border-white">{a}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Ranks 4–7 */}
      <div className="space-y-1">
        {rest.map(emp => (
          <div key={emp.userId} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
            <span className="text-xs text-gray-400 w-4 text-center font-medium">{emp.rank}</span>
            <Avatar name={emp.name} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800">{emp.name}</p>
              <p className="text-xs text-gray-400">{emp.role}</p>
            </div>
            <p className="text-sm font-semibold text-gray-700">{emp.points} pts</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function NoticeBoard({ user }) {
  const [notices, setNotices] = useState(MOCK_NOTICES);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [priority, setPriority] = useState('normal');

  const canPost = user?.role === 'super_admin' || user?.role === 'operation';
  const pinned = notices.filter(n => n.pinned);
  const recent = notices.filter(n => !n.pinned);

  function post() {
    if (!title.trim() || !body.trim()) return;
    setNotices(prev => [{
      id: Date.now(), title: title.trim(), body: body.trim(),
      postedBy: user.id, postedByName: user.name,
      postedAt: new Date().toISOString(), priority, pinned: false,
    }, ...prev]);
    setTitle(''); setBody(''); setPriority('normal'); setShowForm(false);
  }

  function ts(iso) {
    return format(new Date(iso), 'MMM d, h:mm a');
  }

  return (
    <div className="card p-5 flex flex-col" style={{ minHeight: '420px' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bell size={18} className="text-blue-600" />
          <h2 className="font-semibold text-gray-800">Notice Board</h2>
        </div>
        {canPost && (
          <button
            onClick={() => setShowForm(f => !f)}
            className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${showForm ? 'bg-gray-100 text-gray-600' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
          >
            {showForm ? <X size={12} /> : <Plus size={12} />}
            {showForm ? 'Cancel' : 'Post'}
          </button>
        )}
      </div>

      {showForm && (
        <div className="mb-4 p-3 bg-blue-50 rounded-xl space-y-2">
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Notice title..."
            className="w-full text-sm px-3 py-2 border border-blue-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
          <textarea
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Write the announcement..."
            rows={2}
            className="w-full text-sm px-3 py-2 border border-blue-200 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-400 resize-none"
          />
          <div className="flex items-center justify-between">
            <select
              value={priority}
              onChange={e => setPriority(e.target.value)}
              className="text-xs px-2 py-1.5 border border-blue-200 rounded-lg bg-white"
            >
              <option value="normal">Normal</option>
              <option value="urgent">Urgent</option>
            </select>
            <button
              onClick={post}
              disabled={!title.trim() || !body.trim()}
              className="text-xs px-4 py-1.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-40 transition-colors"
            >
              Post
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2 overflow-y-auto flex-1">
        {pinned.length > 0 && (
          <>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide flex items-center gap-1">
              <Pin size={10} /> Pinned
            </p>
            {pinned.map(n => (
              <div key={n.id} className={`p-3 rounded-xl border ${n.priority === 'urgent' ? 'bg-red-50 border-red-200' : 'bg-blue-50 border-blue-100'}`}>
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm font-semibold leading-tight ${n.priority === 'urgent' ? 'text-red-800' : 'text-blue-800'}`}>{n.title}</p>
                  {n.priority === 'urgent' && <AlertTriangle size={14} className="text-red-500 flex-shrink-0 mt-0.5" />}
                </div>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{n.body}</p>
                <p className="text-xs text-gray-400 mt-1.5">{n.postedByName} · {ts(n.postedAt)}</p>
              </div>
            ))}
          </>
        )}
        {recent.length > 0 && (
          <>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mt-2">Announcements</p>
            {recent.map(n => (
              <div key={n.id} className="p-3 rounded-xl border border-gray-100 bg-gray-50">
                <p className="text-sm font-medium text-gray-800">{n.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{n.body}</p>
                <p className="text-xs text-gray-400 mt-1.5">{n.postedByName} · {ts(n.postedAt)}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function LoginForDay({ user }) {
  const [messages, setMessages] = useState(MOCK_CHAT_MESSAGES);
  const [input, setInput] = useState('');
  const [loggedOut, setLoggedOut] = useState(false);
  const chatRef = useRef(null);

  const alreadyIn = MOCK_CHAT_MESSAGES.some(m => m.userId === user?.id && m.isGoodMorning);
  const [checkedIn, setCheckedIn] = useState(alreadyIn);
  const [checkInTime, setCheckInTime] = useState(() => {
    const msg = MOCK_CHAT_MESSAGES.find(m => m.userId === user?.id && m.isGoodMorning);
    return msg ? format(new Date(msg.postedAt), 'hh:mm a') : null;
  });

  const now = new Date();
  const hour = now.getHours();
  const inLoginWindow = hour >= 9 && hour < 10;
  const inLogoutWindow = hour >= 10 && hour < 18;

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  function send() {
    const text = input.trim();
    if (!text) return;
    const isGM = text.toLowerCase().startsWith('good morning gps');
    setMessages(prev => [...prev, {
      id: Date.now(),
      userId: user.id,
      userName: user.name,
      message: text,
      postedAt: new Date().toISOString(),
      isGoodMorning: isGM,
      earnedEomPoint: false,
    }]);
    setInput('');
    if (isGM && !checkedIn) {
      setCheckedIn(true);
      setCheckInTime(format(new Date(), 'hh:mm a'));
    }
  }

  const presentToday = messages
    .filter(m => m.isGoodMorning)
    .reduce((acc, m) => {
      if (!acc.find(u => u.userId === m.userId)) acc.push({ userId: m.userId, name: m.userName });
      return acc;
    }, []);

  return (
    <div className="card p-5 flex flex-col" style={{ minHeight: '420px', maxHeight: '520px' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <MessageCircle size={18} className="text-green-600" />
          <h2 className="font-semibold text-gray-800">Login for the Day</h2>
        </div>
        <div className="flex items-center gap-2">
          {loggedOut ? (
            <span className="flex items-center gap-1 text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
              <LogOut size={11} /> Logged Out
            </span>
          ) : checkedIn ? (
            <>
              <span className="flex items-center gap-1 text-xs text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                <CheckCircle size={11} /> In · {checkInTime}
              </span>
              {inLogoutWindow && (
                <button
                  onClick={() => setLoggedOut(true)}
                  className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 px-2.5 py-1 rounded-full border border-red-200 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={11} /> Leave Early
                </button>
              )}
            </>
          ) : (
            <span className="flex items-center gap-1 text-xs text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-200">
              <Clock size={11} /> Not checked in
            </span>
          )}
        </div>
      </div>

      {/* Present today */}
      {presentToday.length > 0 && (
        <div className="flex items-center gap-1.5 mb-3 flex-wrap">
          <span className="text-xs text-gray-400">In today:</span>
          {presentToday.map(u => (
            <span key={u.userId} className="text-xs bg-green-50 text-green-700 border border-green-100 px-2 py-0.5 rounded-full">
              {u.name.split(' ')[0]}
            </span>
          ))}
        </div>
      )}

      {/* Time window hint */}
      {!checkedIn && !loggedOut && (
        <div className={`mb-3 px-3 py-2 rounded-lg text-xs flex items-center gap-2 ${inLoginWindow ? 'bg-green-50 text-green-700' : hour < 9 ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'}`}>
          <Clock size={12} />
          {inLoginWindow
            ? 'Login window is open! Post "Good Morning GPS" + a positive thought to log in.'
            : hour < 9
              ? `Login window opens at 9:00 AM (${9 - hour}h from now).`
              : 'The 9–10 AM login window has passed. Post now to be marked Late.'}
        </div>
      )}

      {/* Chat */}
      <div ref={chatRef} className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1 min-h-0">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 py-8">
            <MessageCircle size={28} className="mb-2 opacity-30" />
            <p className="text-sm">No messages yet today.</p>
            <p className="text-xs mt-0.5">Post "Good Morning GPS" to log in.</p>
          </div>
        ) : messages.map(msg => {
          const isMe = msg.userId === user?.id;
          const time = format(new Date(msg.postedAt), 'hh:mm a');
          return (
            <div key={msg.id} className={`flex gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
              {!isMe && <Avatar name={msg.userName} size="sm" />}
              <div className={`max-w-[80%] flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                {!isMe && <p className="text-xs text-gray-400 mb-0.5 ml-1">{msg.userName.split(' ')[0]}</p>}
                <div className={`px-3 py-2 rounded-2xl text-sm leading-relaxed break-words ${
                  msg.isGoodMorning
                    ? isMe ? 'bg-green-500 text-white rounded-tr-sm' : 'bg-green-50 border border-green-200 text-gray-800 rounded-tl-sm'
                    : isMe ? 'bg-blue-600 text-white rounded-tr-sm' : 'bg-gray-100 text-gray-800 rounded-tl-sm'
                }`}>
                  {msg.message}
                  {msg.isGoodMorning && (
                    <span className={`ml-1.5 text-xs ${isMe ? 'text-green-100' : 'text-green-600'}`}>✓ logged in</span>
                  )}
                  {msg.earnedEomPoint && (
                    <span className={`ml-1 text-xs ${isMe ? 'text-yellow-200' : 'text-yellow-600'}`}>⭐ +1 EOM</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-0.5 mx-1">{time}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      {!loggedOut && (
        <div className="flex gap-2 pt-2 border-t border-gray-100">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder={checkedIn ? 'Say something...' : '"Good Morning GPS" + a positive thought'}
            className="flex-1 text-sm px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:bg-white transition-colors"
          />
          <button
            onClick={send}
            disabled={!input.trim()}
            className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-40 transition-colors flex-shrink-0"
          >
            <Send size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  if (!user) return null;

  const now = new Date();
  const h = now.getHours();
  const greeting = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{greeting}, {user.name.split(' ')[0]}!</h1>
        <p className="text-gray-500 text-sm mt-0.5">{format(now, 'EEEE, MMMM d, yyyy')}</p>
      </div>

      <LiveRankings />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NoticeBoard user={user} />
        <LoginForDay user={user} />
      </div>
    </div>
  );
}

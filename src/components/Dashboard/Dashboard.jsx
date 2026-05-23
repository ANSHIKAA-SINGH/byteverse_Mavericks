import React from 'react';
import WelcomeCard from './WelcomeCard';
import Card from '../Common/Card';
import { MessageSquare, Users, AlertCircle, ShieldCheck, ArrowUpRight, Clock } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { title: 'Unread Posts', value: '5', icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+2 today' },
    { title: 'SOS Alerts', value: '0', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50', trend: 'All clear' },
  ];

  const recentActivity = [
    { title: 'Safety tips for night travel', author: 'Sarah J.', time: '2h ago', tag: 'Safety Tips', tagColor: 'bg-pink-50 text-pink-600' },
    { title: 'Looking for a study group', author: 'Emma W.', time: '5h ago', tag: 'Community', tagColor: 'bg-blue-50 text-blue-600' },
    { title: 'Self-defense class review', author: 'Priya K.', time: '1d ago', tag: 'Resources', tagColor: 'bg-emerald-50 text-emerald-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <WelcomeCard />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="flex items-center gap-4 p-5">
            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
              <stat.icon size={22} className={stat.color} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{stat.title}</p>
              <p className="text-2xl font-extrabold text-gray-900 leading-tight">{stat.value}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{stat.trend}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-gray-900">Recent Forum Activity</h3>
            <a href="/forum" className="text-xs font-semibold text-primary hover:text-pink-600 flex items-center gap-1 transition-colors">View all <ArrowUpRight size={12} /></a>
          </div>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{item.author.charAt(0)}</div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{item.title}</p>
                    <p className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10}/> {item.author} • {item.time}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${item.tagColor}`}>{item.tag}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

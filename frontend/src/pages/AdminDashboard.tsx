import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Users, Store, Star, TrendingUp, Calendar } from 'lucide-react';
import { toast } from 'sonner';

interface Stats {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
}

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        setStats(response.data);
      } catch (error) {
        toast.error('Failed to fetch dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
  );

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers, icon: Users, color: 'bg-blue-500', trend: '+12%' },
    { label: 'Total Stores', value: stats?.totalStores, icon: Store, color: 'bg-purple-500', trend: '+5%' },
    { label: 'Total Ratings', value: stats?.totalRatings, icon: Star, color: 'bg-yellow-500', trend: '+18%' },
    { label: 'Active Sessions', value: '12', icon: TrendingUp, color: 'bg-green-500', trend: 'Live' },
  ];

  // Dummy data for the graph
  const chartData = [30, 45, 35, 60, 55, 80, 95];
  const maxVal = Math.max(...chartData);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back, here's a snapshot of the platform.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-medium">
          <Calendar className="w-4 h-4 text-slate-400" />
          Last 7 Days
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 hover:border-primary/20 transition-all group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                  <span className="text-[10px] font-bold text-green-500">{stat.trend}</span>
                </div>
              </div>
              <div className={`${stat.color} p-3 rounded-xl text-white shadow-lg transition-transform group-hover:scale-110`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Platform Activity</h3>
            <p className="text-sm text-slate-500">Daily rating submissions and user signups</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="w-3 h-3 bg-primary rounded-full"></span>
              Ratings
            </div>
          </div>
        </div>

        {/* Custom SVG Graph */}
        <div className="relative h-64 w-full">
          <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 700 200">
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            
            {/* Grid Lines */}
            {[0, 50, 100, 150, 200].map((y) => (
              <line key={y} x1="0" y1={y} x2="700" y2={y} stroke="currentColor" className="text-slate-100 dark:text-slate-800" strokeWidth="1" />
            ))}

            {/* Area */}
            <path
              d={`M 0 200 ${chartData.map((val, i) => `L ${i * 116.6} ${200 - (val/maxVal) * 150}`).join(' ')} L 700 200 Z`}
              fill="url(#gradient)"
            />

            {/* Line */}
            <path
              d={`M 0 ${200 - (chartData[0]/maxVal) * 150} ${chartData.slice(1).map((val, i) => `L ${(i+1) * 116.6} ${200 - (val/maxVal) * 150}`).join(' ')}`}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Points */}
            {chartData.map((val, i) => (
              <circle
                key={i}
                cx={i * 116.6}
                cy={200 - (val/maxVal) * 150}
                r="4"
                className="fill-white stroke-primary"
                strokeWidth="2"
              />
            ))}
          </svg>
          
          <div className="flex justify-between mt-4 px-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <span key={day} className="text-xs font-medium text-slate-400">{day}</span>
            ))}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="text-md font-bold mb-4">Top Rated Stores</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {i}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Premium Store {i}</p>
                    <p className="text-[10px] text-slate-500">4.8 Average Rating</p>
                  </div>
                </div>
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <h3 className="text-md font-bold mb-4">Recent System Logs</h3>
          <div className="space-y-3">
            {[
              { msg: 'New store owner registered', time: '2m ago' },
              { msg: 'System update completed', time: '1h ago' },
              { msg: 'Backup performed successfully', time: '4h ago' },
            ].map((log, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">• {log.msg}</span>
                <span className="text-[10px] text-slate-400 font-mono">{log.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

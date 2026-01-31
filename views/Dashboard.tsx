
import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  ArrowUpRight, ArrowDownRight, DollarSign, Leaf, ShoppingCart, Users, Sparkles 
} from 'lucide-react';
import { getBusinessInsights } from '../services/geminiService';

const salesData = [
  { name: 'T2', value: 4000000 },
  { name: 'T3', value: 3000000 },
  { name: 'T4', value: 2000000 },
  { name: 'T5', value: 2780000 },
  { name: 'T6', value: 1890000 },
  { name: 'T7', value: 2390000 },
  { name: 'CN', value: 3490000 },
];

const Dashboard: React.FC = () => {
  const [insights, setInsights] = useState<string>('Đang phân tích dữ liệu bán hàng...');
  const [loadingInsights, setLoadingInsights] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      const result = await getBusinessInsights(JSON.stringify(salesData));
      setInsights(result);
      setLoadingInsights(false);
    };
    fetchInsights();
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <h2 className="text-xl md:text-2xl font-bold text-slate-800">Bảng Điều Khiển</h2>
        <div className="text-xs md:text-sm text-slate-500">Cập nhật lúc: {new Date().toLocaleTimeString()}</div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: 'Doanh Thu', value: '45.0M', fullValue: '45.000.000đ', icon: <DollarSign className="w-5 h-5 md:w-6 md:h-6" />, color: 'bg-emerald-500', trend: '+12%' },
          { label: 'Đơn Hàng', value: '128', fullValue: '128 đơn', icon: <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />, color: 'bg-blue-500', trend: '+5%' },
          { label: 'Tồn Kho', value: '1.2k', fullValue: '1,250 chậu', icon: <Leaf className="w-5 h-5 md:w-6 md:h-6" />, color: 'bg-amber-500', trend: '-2%' },
          { label: 'Khách', value: '852', fullValue: '852 người', icon: <Users className="w-5 h-5 md:w-6 md:h-6" />, color: 'bg-rose-500', trend: '+18%' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3 md:mb-4">
              <div className={`${stat.color} p-2 md:p-3 rounded-xl text-white shadow-lg shadow-${stat.color.split('-')[1]}-200`}>
                {stat.icon}
              </div>
              <span className={`text-[10px] md:text-xs font-bold px-1.5 py-0.5 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-[10px] md:text-sm text-slate-500 font-medium truncate">{stat.label}</p>
              <h3 className="text-lg md:text-2xl font-bold text-slate-800 truncate" title={stat.fullValue}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
            <h3 className="font-bold text-slate-800">Doanh Thu Tuần</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs md:text-sm outline-none w-full sm:w-auto">
              <option>Tuần này</option>
              <option>Tuần trước</option>
            </select>
          </div>
          <div className="h-[250px] md:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} tickFormatter={(val) => `${val/1000000}M`} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px'}}
                />
                <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Box */}
        <div className="bg-emerald-900 text-white p-5 md:p-6 rounded-2xl shadow-lg relative overflow-hidden flex flex-col">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold">Gợi Ý Từ AI</h3>
            </div>
            {loadingInsights ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-emerald-800 rounded w-3/4"></div>
                <div className="h-4 bg-emerald-800 rounded w-5/6"></div>
                <div className="h-4 bg-emerald-800 rounded w-1/2"></div>
              </div>
            ) : (
              <div className="text-xs md:text-sm leading-relaxed text-emerald-100 whitespace-pre-wrap">
                {insights}
              </div>
            )}
          </div>
          <div className="mt-6 md:mt-auto pt-4 border-t border-emerald-800">
             <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-2.5 rounded-xl transition-colors text-xs md:text-sm">
                Xem Báo Cáo Chi Tiết
             </button>
          </div>
          {/* Decorative circles */}
          <div className="absolute -right-12 -top-12 w-48 h-48 bg-emerald-800 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
          <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-emerald-700 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

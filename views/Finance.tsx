
import React from 'react';
import { 
  TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight,
  PieChart as PieIcon, CreditCard, Receipt
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const data = [
  { name: 'Cây Cảnh', value: 35000000 },
  { name: 'Chậu & Đất', value: 8000000 },
  { name: 'Phân Bón', value: 4000000 },
  { name: 'Dịch Vụ', value: 5000000 },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];

const Finance: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-2xl font-bold text-slate-800">Tài Chính & Doanh Thu</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-500 p-6 rounded-2xl text-white shadow-lg shadow-emerald-200">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 opacity-50" />
            <span className="bg-white/20 px-2 py-1 rounded text-xs font-bold">+15%</span>
          </div>
          <p className="text-emerald-100 text-sm font-medium">Tổng Thu Nhập</p>
          <h3 className="text-3xl font-bold">52.400.000đ</h3>
        </div>

        <div className="bg-rose-500 p-6 rounded-2xl text-white shadow-lg shadow-rose-200">
          <div className="flex items-center justify-between mb-4">
            <TrendingDown className="w-8 h-8 opacity-50" />
            <span className="bg-white/20 px-2 py-1 rounded text-xs font-bold">-2%</span>
          </div>
          <p className="text-rose-100 text-sm font-medium">Tổng Chi Phí</p>
          <h3 className="text-3xl font-bold">18.250.000đ</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <DollarSign className="w-6 h-6" />
             </div>
             <span className="text-emerald-600 text-sm font-bold">Dương 34M</span>
          </div>
          <p className="text-slate-500 text-sm font-medium">Lợi Nhuận Ròng</p>
          <h3 className="text-3xl font-bold text-slate-800">34.150.000đ</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <h3 className="font-bold text-slate-800 mb-6">Cơ Cấu Doanh Thu</h3>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: number) => `${val.toLocaleString()}đ`} />
                  <Legend />
                </PieChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800">Giao Dịch Gần Đây</h3>
            <button className="text-sm text-emerald-600 font-semibold hover:underline">Tất cả</button>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Nhập hàng - Sen đá vỉ', date: '25/11/2023', amount: -2400000, type: 'expense' },
              { title: 'Bán lẻ - Chị Huệ (Đơn #098)', date: '25/11/2023', amount: 850000, type: 'income' },
              { title: 'Tiền điện cửa hàng T11', date: '24/11/2023', amount: -1200000, type: 'expense' },
              { title: 'Bán sỉ - Dự án cà phê', date: '23/11/2023', amount: 15600000, type: 'income' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${item.type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                    {item.type === 'income' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{item.title}</p>
                    <p className="text-xs text-slate-400">{item.date}</p>
                  </div>
                </div>
                <p className={`font-bold ${item.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {item.amount > 0 ? '+' : ''}{item.amount.toLocaleString()}đ
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Finance;

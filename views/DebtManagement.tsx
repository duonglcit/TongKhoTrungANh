
import React from 'react';
import { INITIAL_CUSTOMERS } from '../constants';
import { AlertCircle, CreditCard, Download, Search, User } from 'lucide-react';

const DebtManagement: React.FC = () => {
  const customersWithDebt = INITIAL_CUSTOMERS.filter(c => c.debt > 0);
  const totalDebt = customersWithDebt.reduce((acc, curr) => acc + curr.debt, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Quản Lý Công Nợ</h2>
        <button className="bg-slate-800 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-semibold hover:bg-slate-700 transition-all">
          <Download className="w-5 h-5" />
          <span>Xuất Báo Cáo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-rose-50 border border-rose-100 p-6 rounded-2xl flex items-center gap-6">
          <div className="bg-rose-500 p-4 rounded-2xl text-white shadow-lg shadow-rose-200">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-rose-600 text-sm font-bold uppercase tracking-wider">Tổng Công Nợ Phải Thu</p>
            <h3 className="text-3xl font-extrabold text-slate-800">{totalDebt.toLocaleString()}đ</h3>
          </div>
        </div>
        
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex items-center gap-6">
          <div className="bg-emerald-500 p-4 rounded-2xl text-white shadow-lg shadow-emerald-200">
            <User className="w-8 h-8" />
          </div>
          <div>
            <p className="text-emerald-600 text-sm font-bold uppercase tracking-wider">Khách Nợ</p>
            <h3 className="text-3xl font-extrabold text-slate-800">{customersWithDebt.length} Khách hàng</h3>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100">
           <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Tìm khách hàng đang nợ..." 
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Khách Hàng</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Số Điện Thoại</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tổng Nợ</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Giao Dịch Cuối</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customersWithDebt.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold">
                        {customer.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-700">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-500 text-sm">{customer.phone}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-rose-600 font-bold">{customer.debt.toLocaleString()}đ</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-500 text-sm">{customer.lastOrder}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button className="bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center gap-2 ml-auto">
                      <CreditCard className="w-3 h-3" />
                      Trả Nợ
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DebtManagement;

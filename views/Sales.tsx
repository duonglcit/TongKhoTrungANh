
import React, { useState } from 'react';
import { INITIAL_SALES } from '../constants';
import { ShoppingBag, Eye, Printer, Filter, Search, Calendar, CalendarClock, Tag } from 'lucide-react';
import { SaleStatus } from '../types';

const Sales: React.FC = () => {
  const [sales] = useState(INITIAL_SALES);
  const [filter, setFilter] = useState<SaleStatus | 'All'>('All');

  const filteredSales = filter === 'All' ? sales : sales.filter(s => s.status === filter);

  const getStatusStyle = (status: SaleStatus) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-100 text-emerald-800';
      case 'PreOrder': return 'bg-amber-100 text-amber-800 border border-amber-200';
      case 'Pending': return 'bg-blue-100 text-blue-800';
      case 'Cancelled': return 'bg-rose-100 text-rose-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Quản Lý Đơn Hàng</h2>
          <p className="text-slate-500 text-sm">Quản lý bán lẻ và đặt hàng trước (Pre-orders)</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-amber-200 transition-all">
            <CalendarClock className="w-5 h-5" />
            <span>Tạo Đặt Trước</span>
          </button>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-emerald-200 transition-all">
            <ShoppingBag className="w-5 h-5" />
            <span>Bán Tại Quầy</span>
          </button>
        </div>
      </div>

      {/* Stats Summary for Pre-orders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div onClick={() => setFilter('All')} className={`p-4 rounded-2xl border cursor-pointer transition-all ${filter === 'All' ? 'bg-white border-emerald-500 ring-2 ring-emerald-50' : 'bg-white border-slate-200 hover:border-emerald-200'}`}>
          <p className="text-xs text-slate-500 font-bold uppercase">Tất Cả</p>
          <p className="text-2xl font-bold text-slate-800">{sales.length}</p>
        </div>
        <div onClick={() => setFilter('PreOrder')} className={`p-4 rounded-2xl border cursor-pointer transition-all ${filter === 'PreOrder' ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-50' : 'bg-white border-slate-200 hover:border-amber-200'}`}>
          <p className="text-xs text-amber-600 font-bold uppercase">Đang Đặt Trước</p>
          <p className="text-2xl font-bold text-slate-800">{sales.filter(s => s.status === 'PreOrder').length}</p>
        </div>
        <div onClick={() => setFilter('Completed')} className={`p-4 rounded-2xl border cursor-pointer transition-all ${filter === 'Completed' ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-50' : 'bg-white border-slate-200 hover:border-emerald-200'}`}>
          <p className="text-xs text-emerald-600 font-bold uppercase">Đã Hoàn Thành</p>
          <p className="text-2xl font-bold text-slate-800">{sales.filter(s => s.status === 'Completed').length}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
           <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Tìm theo mã đơn, khách..." 
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg outline-none"
            />
          </div>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 border border-slate-200"><Filter className="w-4 h-4" /></button>
            <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-500 border border-slate-200"><Printer className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Mã Đơn</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Khách Hàng</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Ngày/Hẹn Giao</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tổng Tiền</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Cọc/Nợ</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Trạng Thái</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSales.map((sale) => (
                <tr key={sale.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-bold text-emerald-600">#{sale.id}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-700">{sale.customerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm">
                      <p className="text-slate-600">{sale.date}</p>
                      {sale.expectedDate && (
                        <p className="text-amber-600 font-bold flex items-center gap-1 text-xs">
                          <CalendarClock className="w-3 h-3" />
                          Hẹn: {sale.expectedDate}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-bold text-slate-800">{sale.total.toLocaleString()}đ</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-xs">
                      {sale.deposit !== undefined ? (
                        <>
                          <p className="text-emerald-600 font-bold">Cọc: {sale.deposit.toLocaleString()}đ</p>
                          <p className="text-rose-500 font-bold">Còn: {(sale.total - sale.deposit).toLocaleString()}đ</p>
                        </>
                      ) : (
                        <span className="text-slate-400 italic">Thanh toán đủ</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${getStatusStyle(sale.status)}`}>
                      {sale.status === 'PreOrder' ? 'Đặt Trước' : sale.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-2">
                      {sale.status === 'PreOrder' && (
                        <button title="Hoàn thành đơn" className="p-1.5 text-amber-500 hover:bg-amber-50 rounded-lg">
                          <Tag className="w-4 h-4" />
                        </button>
                      )}
                      <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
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

export default Sales;

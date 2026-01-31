
import React, { useState } from 'react';
import { INITIAL_CUSTOMERS } from '../constants';
import { UserPlus, Search, Mail, Phone, ExternalLink, History, AlertCircle, MapPin } from 'lucide-react';

const Customers: React.FC = () => {
  const [customers] = useState(INITIAL_CUSTOMERS);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Danh Sách Khách Hàng</h2>
          <p className="text-slate-500 text-sm">Quản lý thông tin và lịch sử công nợ khách hàng</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-blue-200 transition-all">
          <UserPlus className="w-5 h-5" />
          <span>Thêm Khách Hàng</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {customers.map((customer) => (
          <div key={customer.id} className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow relative overflow-hidden flex flex-col h-full">
            {customer.debt > 0 && (
              <div className="absolute top-0 right-0 bg-rose-500 text-white px-3 py-1 text-[10px] font-bold rounded-bl-xl flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                CÔNG NỢ
              </div>
            )}
            
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-lg">
                {customer.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-800 truncate">{customer.name}</h3>
                <p className="text-xs text-slate-400">ID: {customer.id}</p>
              </div>
              <button className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 transition-colors">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-3 mb-6 flex-grow">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="truncate">{customer.email}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-slate-600">
                <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <span className="leading-tight">{customer.address}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3 mt-auto">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Tổng Chi Tiêu</p>
                  <p className="font-bold text-emerald-600">{customer.totalSpent.toLocaleString()}đ</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Công Nợ Hiện Tại</p>
                  <p className={`font-bold ${customer.debt > 0 ? 'text-rose-600 underline decoration-rose-200 decoration-2' : 'text-slate-400 italic font-normal'}`}>
                    {customer.debt > 0 ? `${customer.debt.toLocaleString()}đ` : 'Không có nợ'}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between text-[10px] font-medium text-slate-400">
                <span>Giao dịch cuối: {customer.lastOrder}</span>
                <button className="text-blue-600 hover:underline flex items-center gap-1 font-bold">
                  <History className="w-2.5 h-2.5" /> Lịch sử
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Customers;

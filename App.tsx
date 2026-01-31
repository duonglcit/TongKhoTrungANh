
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import Products from './views/Products';
import Sales from './views/Sales';
import Customers from './views/Customers';
import Finance from './views/Finance';
import DebtManagement from './views/DebtManagement';
import { ViewType } from './types';
import { Bell, Search, Settings as SettingsIcon, Menu } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'products': return <Products />;
      case 'sales': return <Sales />;
      case 'customers': return <Customers />;
      case 'finance': return <Finance />;
      case 'debt': return <DebtManagement />;
      case 'inventory': return <Products />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
      
      <main className="flex-1 lg:ml-64 p-4 md:p-8 overflow-y-auto w-full transition-all duration-300">
        {/* Top Header */}
        <header className="flex items-center justify-between mb-6 md:mb-8 sticky top-0 bg-slate-50/80 backdrop-blur z-30 py-2">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 shadow-sm"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative w-48 md:w-96 hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Tìm kiếm..." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all shadow-sm"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-2 md:p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-emerald-600 transition-colors shadow-sm relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="hidden md:block p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-emerald-600 transition-colors shadow-sm">
              <SettingsIcon className="w-5 h-5" />
            </button>
            <div className="h-8 md:h-10 w-px bg-slate-200 mx-1 md:mx-2"></div>
            <div className="flex items-center gap-2 md:gap-3">
               <div className="text-right hidden lg:block">
                  <p className="text-sm font-bold text-slate-800 leading-none">Trung Anh</p>
                  <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Admin</p>
               </div>
               <img src="https://picsum.photos/seed/admin/40/40" alt="Admin" className="w-8 h-8 md:w-10 md:h-10 rounded-xl object-cover ring-2 ring-emerald-100" />
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;

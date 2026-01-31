
import React from 'react';
import { MENU_ITEMS } from '../constants';
import { ViewType } from '../types';
import { X } from 'lucide-react';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isOpen, onClose }) => {
  const handleItemClick = (id: ViewType) => {
    setView(id);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 transition-opacity lg:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar Container */}
      <aside className={`w-64 bg-emerald-900 text-white flex flex-col h-screen fixed left-0 top-0 z-50 transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl shadow-lg shadow-emerald-500/20">
              <svg className="w-6 h-6 text-emerald-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12,22C12,22 4,16 4,10C4,5.58 7.58,2 12,2C16.42,2 20,5.58 20,10C20,16 12,22 12,22M12,4C8.69,4 6,6.69 6,10C6,13.75 9.5,18.17 12,20.42C14.5,18.17 18,13.75 18,10C18,6.69 15.31,4 12,4M12,13A3,3 0 0,1 9,10A3,3 0 0,1 12,7A3,3 0 0,1 15,10A3,3 0 0,1 12,13M12,8.5A1.5,1.5 0 0,0 10.5,10A1.5,1.5 0 0,0 12,11.5A1.5,1.5 0 0,0 13.5,10A1.5,1.5 0 0,0 12,8.5Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">Tổng kho</h1>
              <h2 className="text-emerald-400 font-extrabold text-xl leading-none">Trung Anh</h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-emerald-800 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id as ViewType)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                currentView === item.id 
                  ? 'bg-emerald-800 text-emerald-400 font-semibold shadow-inner' 
                  : 'hover:bg-emerald-800/50 text-emerald-100/70'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-emerald-800">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer">
            <img src="https://picsum.photos/seed/user/40/40" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-emerald-500" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Trung Anh Admin</p>
              <p className="text-xs text-emerald-400 truncate opacity-60">Chủ cửa hàng</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

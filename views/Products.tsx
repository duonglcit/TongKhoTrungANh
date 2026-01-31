
import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Edit2, Trash2, Sparkles, Wand2 } from 'lucide-react';
import { INITIAL_PRODUCTS } from '../constants';
import { Product } from '../types';
import { generatePlantDescription } from '../services/geminiService';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [loadingAI, setLoadingAI] = useState<string | null>(null);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSmartDescribe = async (id: string, name: string) => {
    setLoadingAI(id);
    const description = await generatePlantDescription(name);
    setProducts(prev => prev.map(p => p.id === id ? { ...p, description } : p));
    setLoadingAI(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Quản Lý Sản Phẩm</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-semibold shadow-lg shadow-emerald-200 transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Thêm Sản Phẩm</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Tìm kiếm cây cảnh, danh mục..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>
        <button className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-2 text-slate-600 hover:bg-slate-50 transition-colors">
          <Filter className="w-5 h-5" />
          <span>Lọc</span>
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:shadow-xl transition-all duration-300">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-lg px-2 py-1 text-xs font-bold text-emerald-600 shadow-sm">
                {product.category}
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-slate-800 text-lg truncate">{product.name}</h3>
                <div className="flex gap-1">
                   <button 
                    onClick={() => handleSmartDescribe(product.id, product.name)}
                    disabled={loadingAI === product.id}
                    title="Dùng AI mô tả"
                    className="p-1.5 hover:bg-emerald-50 rounded-lg text-emerald-500 transition-colors disabled:opacity-50"
                  >
                    <Sparkles className={`w-4 h-4 ${loadingAI === product.id ? 'animate-spin' : ''}`} />
                  </button>
                  <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-500 mb-4 line-clamp-2 h-8">
                {product.description || 'Chưa có mô tả cho sản phẩm này.'}
              </p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Giá Bán</p>
                  <p className="text-xl font-bold text-slate-800">{product.price.toLocaleString()}đ</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Tồn Kho</p>
                  <p className={`font-bold ${product.stock < 10 ? 'text-rose-500' : 'text-slate-700'}`}>
                    {product.stock} chậu
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="bg-white p-12 rounded-2xl border border-dashed border-slate-300 text-center">
          <Leaf className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-500">Không tìm thấy sản phẩm nào</h3>
          <p className="text-slate-400">Hãy thử từ khóa khác hoặc thêm sản phẩm mới</p>
        </div>
      )}
    </div>
  );
};

const Leaf = ({ className }: { className: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12c0 1.66-4 3-4 3s-1.34-1.34-3-3 3-4 3-4 1.34 1.34 4 3zM3 12c0-1.66 4-3 4-3s1.34 1.34 3 3-3 4-3 4-1.34-1.34-4-3zM12 21c-1.66 0-3-4-3-4s1.34-1.34 3-3 3 4 3 4 1.34 1.34 4 3V3" />
  </svg>
);

export default Products;


import React from 'react';
import { 
  LayoutDashboard, 
  Leaf, 
  ShoppingCart, 
  Users, 
  Warehouse, 
  Wallet, 
  Settings,
  Plus,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  MoreVertical,
  CheckCircle2,
  Clock,
  XCircle,
  Sparkles,
  History,
  CalendarClock
} from 'lucide-react';
import { Product, Customer, Sale, FinanceRecord } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Monstera Deliciosa', category: 'Trong Nhà', price: 450000, cost: 200000, stock: 15, image: 'https://picsum.photos/seed/plant1/400/400', description: 'Cây Trầu Bà Lá Xẻ đại diện cho sự may mắn.' },
  { id: '2', name: 'Ficus Lyrata', category: 'Trong Nhà', price: 850000, cost: 400000, stock: 8, image: 'https://picsum.photos/seed/plant2/400/400', description: 'Cây Bàng Singapore mang lại vẻ sang trọng.' },
  { id: '3', name: 'Snake Plant', category: 'Dễ Chăm Sóc', price: 150000, cost: 50000, stock: 42, image: 'https://picsum.photos/seed/plant3/400/400', description: 'Cây Lưỡi Hổ giúp thanh lọc không khí.' },
  { id: '4', name: 'Peace Lily', category: 'Trong Nhà', price: 220000, cost: 90000, stock: 20, image: 'https://picsum.photos/seed/plant4/400/400', description: 'Cây Lan Ý mang lại bình an cho gia chủ.' },
  { id: '5', name: 'Succulent Mix', category: 'Sen Đá', price: 75000, cost: 30000, stock: 100, image: 'https://picsum.photos/seed/plant5/400/400', description: 'Bộ sưu tập sen đá nhỏ nhắn dễ thương.' }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'c1', name: 'Nguyễn Văn An', phone: '0901234567', email: 'an.nguyen@email.com', address: '123 Đường Láng, Đống Đa, Hà Nội', totalSpent: 2450000, lastOrder: '2023-10-25', debt: 150000 },
  { id: 'c2', name: 'Trần Thị Bình', phone: '0912345678', email: 'binh.tran@email.com', address: '45 Võ Chí Công, Tây Hồ, Hà Nội', totalSpent: 850000, lastOrder: '2023-11-02', debt: 0 },
  { id: 'c3', name: 'Lê Hoàng Long', phone: '0933445566', email: 'long.le@email.com', address: 'Số 8 Mỹ Đình, Nam Từ Liêm, Hà Nội', totalSpent: 12000000, lastOrder: '2023-11-20', debt: 2400000 }
];

export const INITIAL_SALES: Sale[] = [
  { 
    id: 'S001', 
    date: '2023-11-15', 
    customerId: 'c1', 
    customerName: 'Nguyễn Văn An', 
    total: 450000, 
    status: 'Completed',
    items: [{ productId: '1', name: 'Monstera Deliciosa', quantity: 1, price: 450000 }]
  },
  { 
    id: 'S002', 
    date: '2023-11-16', 
    customerId: 'c2', 
    customerName: 'Trần Thị Bình', 
    total: 850000, 
    status: 'Completed',
    items: [{ productId: '2', name: 'Ficus Lyrata', quantity: 1, price: 850000 }]
  },
  {
    id: 'PO001',
    date: '2023-11-25',
    customerId: 'c3',
    customerName: 'Lê Hoàng Long',
    total: 3200000,
    status: 'PreOrder',
    expectedDate: '2023-12-05',
    deposit: 500000,
    items: [{ productId: '2', name: 'Ficus Lyrata', quantity: 4, price: 800000 }]
  }
];

export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Tổng Quan', icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: 'products', label: 'Sản Phẩm', icon: <Leaf className="w-5 h-5" /> },
  { id: 'sales', label: 'Bán Hàng', icon: <ShoppingCart className="w-5 h-5" /> },
  { id: 'inventory', label: 'Kho Hàng', icon: <Warehouse className="w-5 h-5" /> },
  { id: 'customers', label: 'Khách Hàng', icon: <Users className="w-5 h-5" /> },
  { id: 'debt', label: 'Công Nợ', icon: <History className="w-5 h-5" /> },
  { id: 'finance', label: 'Tài Chính', icon: <Wallet className="w-5 h-5" /> },
  { id: 'settings', label: 'Cài Đặt', icon: <Settings className="w-5 h-5" /> },
];

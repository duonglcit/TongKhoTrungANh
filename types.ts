
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  image: string;
  description: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  totalSpent: number;
  lastOrder: string;
  debt: number;
}

export type SaleStatus = 'Completed' | 'Pending' | 'Cancelled' | 'PreOrder';

export interface Sale {
  id: string;
  date: string;
  customerId: string;
  customerName: string;
  items: SaleItem[];
  total: number;
  status: SaleStatus;
  expectedDate?: string;
  deposit?: number;
}

export interface SaleItem {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface FinanceRecord {
  id: string;
  date: string;
  type: 'Income' | 'Expense';
  category: string;
  amount: number;
  note: string;
}

export type ViewType = 'dashboard' | 'products' | 'sales' | 'customers' | 'inventory' | 'finance' | 'debt' | 'settings';

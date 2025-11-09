import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
});

export interface Category {
  id: number;
  name: string;
  type: 'income' | 'expense';
}

export interface Transaction {
  id: number;
  amount: number;
  category_id: number;
  category: Category;
  description: string;
  date: string;
}

export interface Stats {
  total_income: number;
  total_expense: number;
  balance: number;
}

export const getCategories = () => api.get<Category[]>('/categories');
export const getTransactions = () => api.get<Transaction[]>('/transactions');
export const createTransaction = (data: any) => api.post<Transaction>('/transactions', data);
export const deleteTransaction = (id: number) => api.delete(`/transactions/${id}`);
export const getStats = () => api.get<Stats>('/stats');

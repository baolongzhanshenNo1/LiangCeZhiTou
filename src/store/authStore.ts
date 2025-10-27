/**
 * 认证状态管理
 * 
 * 使用 Zustand 进行轻量级状态管理
 * 
 * 职责：
 * - 管理用户登录状态
 * - 存储用户信息
 * - 处理认证相关操作
 */

import { create } from 'zustand';
import type { User } from '@/types';
import * as authService from '@/services/auth.service';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (account: string, password: string, remember?: boolean) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
  clearError: () => void;
}

/**
 * 认证状态存储
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  
  /**
   * 用户登录
   */
  login: async (account, password, remember = false) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await authService.login({ account, password, remember });
      
      set({
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error: any) {
      set({
        error: error.message || '登录失败',
        isLoading: false,
      });
      throw error;
    }
  },
  
  /**
   * 用户注册
   */
  register: async (data) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await authService.register(data);
      
      set({
        user: response.data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error: any) {
      set({
        error: error.message || '注册失败',
        isLoading: false,
      });
      throw error;
    }
  },
  
  /**
   * 用户登出
   */
  logout: async () => {
    try {
      await authService.logout();
      set({
        user: null,
        isAuthenticated: false,
        error: null,
      });
    } catch (error: any) {
      console.error('退出登录失败:', error);
    }
  },
  
  /**
   * 加载用户信息
   */
  loadUser: async () => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      set({ isAuthenticated: false });
      return;
    }
    
    set({ isLoading: true });
    
    try {
      const response = await authService.getCurrentUser();
      set({
        user: response.data,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },
  
  /**
   * 清除错误
   */
  clearError: () => {
    set({ error: null });
  },
}));


/**
 * 认证服务
 * 
 * 职责：
 * - 用户登录/注册
 * - Token 管理
 * - 用户信息获取
 */

import { get, post } from './api';
import type { User, LoginCredentials, RegisterData, ApiResponse } from '@/types';

/**
 * 用户登录
 */
export const login = async (credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> => {
  const response = await post<{ user: User; token: string }>('/auth/login', credentials);
  
  // 保存 token
  if (response.data.token) {
    localStorage.setItem('access_token', response.data.token);
  }
  
  return response;
};

/**
 * 用户注册
 */
export const register = async (data: RegisterData): Promise<ApiResponse<{ user: User; token: string }>> => {
  const response = await post<{ user: User; token: string }>('/auth/register', data);
  
  // 保存 token
  if (response.data.token) {
    localStorage.setItem('access_token', response.data.token);
  }
  
  return response;
};

/**
 * 用户登出
 */
export const logout = async (): Promise<void> => {
  await post('/auth/logout');
  localStorage.removeItem('access_token');
};

/**
 * 获取当前用户信息
 */
export const getCurrentUser = (): Promise<ApiResponse<User>> => {
  return get<User>('/auth/me');
};

/**
 * 发送密码重置邮件
 */
export const sendPasswordResetEmail = (email: string): Promise<ApiResponse<void>> => {
  return post<void>('/auth/password-reset', { email });
};

/**
 * 重置密码
 */
export const resetPassword = (token: string, newPassword: string): Promise<ApiResponse<void>> => {
  return post<void>('/auth/password-reset/confirm', { token, newPassword });
};

/**
 * 刷新 Token
 */
export const refreshToken = async (): Promise<ApiResponse<{ token: string }>> => {
  const response = await post<{ token: string }>('/auth/refresh');
  
  if (response.data.token) {
    localStorage.setItem('access_token', response.data.token);
  }
  
  return response;
};


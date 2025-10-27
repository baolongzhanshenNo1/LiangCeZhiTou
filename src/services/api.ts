/**
 * API 服务层
 * 
 * 架构设计：
 * - 使用 Axios 作为 HTTP 客户端
 * - 统一处理请求/响应拦截
 * - 错误处理和重试机制
 * - 请求取消支持
 */

import axios, { AxiosInstance, AxiosError, AxiosRequestConfig } from 'axios';
import type { ApiResponse } from '@/types';

// API 基础配置
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const API_TIMEOUT = 30000;

/**
 * 创建 Axios 实例
 */
const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: API_BASE_URL,
    timeout: API_TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // 请求拦截器
  client.interceptors.request.use(
    (config) => {
      // 添加认证令牌
      const token = localStorage.getItem('access_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // 响应拦截器
  client.interceptors.response.use(
    (response) => {
      const { data } = response;
      
      // 统一处理业务错误码
      if (data.code !== undefined && data.code !== 0 && data.code !== 200) {
        return Promise.reject(new Error(data.message || '请求失败'));
      }
      
      return data;
    },
    (error: AxiosError) => {
      // 处理 HTTP 错误
      if (error.response) {
        const status = error.response.status;
        
        switch (status) {
          case 401:
            // 未授权，清除令牌并跳转登录
            localStorage.removeItem('access_token');
            window.location.href = '/login';
            break;
          case 403:
            console.error('没有权限访问该资源');
            break;
          case 404:
            console.error('请求的资源不存在');
            break;
          case 500:
            console.error('服务器内部错误');
            break;
          default:
            console.error(`请求错误: ${status}`);
        }
      } else if (error.request) {
        console.error('网络错误，请检查网络连接');
      } else {
        console.error('请求配置错误');
      }
      
      return Promise.reject(error);
    }
  );

  return client;
};

// 创建全局 API 客户端实例
const apiClient = createApiClient();

/**
 * 通用 GET 请求
 */
export const get = <T = any>(
  url: string,
  config?: AxiosRequestConfig
): Promise<ApiResponse<T>> => {
  return apiClient.get(url, config);
};

/**
 * 通用 POST 请求
 */
export const post = <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<ApiResponse<T>> => {
  return apiClient.post(url, data, config);
};

/**
 * 通用 PUT 请求
 */
export const put = <T = any>(
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<ApiResponse<T>> => {
  return apiClient.put(url, data, config);
};

/**
 * 通用 DELETE 请求
 */
export const del = <T = any>(
  url: string,
  config?: AxiosRequestConfig
): Promise<ApiResponse<T>> => {
  return apiClient.delete(url, config);
};

/**
 * 文件上传
 */
export const upload = <T = any>(
  url: string,
  file: File,
  onProgress?: (percent: number) => void
): Promise<ApiResponse<T>> => {
  const formData = new FormData();
  formData.append('file', file);
  
  return apiClient.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      if (onProgress && progressEvent.total) {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress(percent);
      }
    },
  });
};

export default apiClient;


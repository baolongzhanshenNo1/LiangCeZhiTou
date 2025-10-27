/**
 * 市场行情服务
 * 
 * 职责：
 * - 获取股票行情数据
 * - 获取市场指数
 * - 获取行业板块数据
 */

import { get } from './api';
import type { Stock, MarketIndex, Sector, PaginatedResponse, PaginationParams, ApiResponse } from '@/types';

/**
 * 获取股票列表
 */
export const getStockList = (params: PaginationParams & { market?: string; sector?: string }): Promise<ApiResponse<PaginatedResponse<Stock>>> => {
  return get<PaginatedResponse<Stock>>('/market/stocks', { params });
};

/**
 * 获取股票详情
 */
export const getStockDetail = (code: string): Promise<ApiResponse<Stock>> => {
  return get<Stock>(`/market/stocks/${code}`);
};

/**
 * 获取市场指数列表
 */
export const getMarketIndices = (): Promise<ApiResponse<MarketIndex[]>> => {
  return get<MarketIndex[]>('/market/indices');
};

/**
 * 获取行业板块数据
 */
export const getSectors = (): Promise<ApiResponse<Sector[]>> => {
  return get<Sector[]>('/market/sectors');
};

/**
 * 获取涨幅榜
 */
export const getTopGainers = (limit = 10): Promise<ApiResponse<Stock[]>> => {
  return get<Stock[]>('/market/top-gainers', { params: { limit } });
};

/**
 * 获取跌幅榜
 */
export const getTopLosers = (limit = 10): Promise<ApiResponse<Stock[]>> => {
  return get<Stock[]>('/market/top-losers', { params: { limit } });
};

/**
 * 搜索股票
 */
export const searchStocks = (keyword: string): Promise<ApiResponse<Stock[]>> => {
  return get<Stock[]>('/market/search', { params: { q: keyword } });
};

/**
 * 获取资金流向数据
 */
export const getFundFlow = (period: '1D' | '1W' | '1M'): Promise<ApiResponse<any>> => {
  return get('/market/fund-flow', { params: { period } });
};


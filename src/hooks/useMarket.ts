/**
 * 市场行情 Hook
 * 
 * 职责：
 * - 封装市场数据获取逻辑
 * - 提供加载状态管理
 * - 错误处理
 */

import { useState, useEffect, useCallback } from 'react';
import * as marketService from '@/services/market.service';
import type { Stock, MarketIndex, Sector } from '@/types';

/**
 * 使用股票列表
 */
export const useStockList = (market?: string, sector?: string) => {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  
  const fetchStocks = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await marketService.getStockList({
        page,
        pageSize: 20,
        market,
        sector,
      });
      
      setStocks(response.data.items);
      setTotal(response.data.total);
    } catch (err: any) {
      setError(err.message || '获取股票列表失败');
    } finally {
      setIsLoading(false);
    }
  }, [page, market, sector]);
  
  useEffect(() => {
    fetchStocks();
  }, [fetchStocks]);
  
  return {
    stocks,
    isLoading,
    error,
    page,
    total,
    setPage,
    refresh: fetchStocks,
  };
};

/**
 * 使用股票详情
 */
export const useStockDetail = (code: string) => {
  const [stock, setStock] = useState<Stock | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchStock = useCallback(async () => {
    if (!code) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await marketService.getStockDetail(code);
      setStock(response.data);
    } catch (err: any) {
      setError(err.message || '获取股票详情失败');
    } finally {
      setIsLoading(false);
    }
  }, [code]);
  
  useEffect(() => {
    fetchStock();
  }, [fetchStock]);
  
  return {
    stock,
    isLoading,
    error,
    refresh: fetchStock,
  };
};

/**
 * 使用市场指数
 */
export const useMarketIndices = () => {
  const [indices, setIndices] = useState<MarketIndex[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchIndices = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await marketService.getMarketIndices();
      setIndices(response.data);
    } catch (err: any) {
      setError(err.message || '获取市场指数失败');
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  useEffect(() => {
    fetchIndices();
  }, [fetchIndices]);
  
  return {
    indices,
    isLoading,
    error,
    refresh: fetchIndices,
  };
};

/**
 * 使用行业板块
 */
export const useSectors = () => {
  const [sectors, setSectors] = useState<Sector[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const fetchSectors = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await marketService.getSectors();
      setSectors(response.data);
    } catch (err: any) {
      setError(err.message || '获取行业板块失败');
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  useEffect(() => {
    fetchSectors();
  }, [fetchSectors]);
  
  return {
    sectors,
    isLoading,
    error,
    refresh: fetchSectors,
  };
};


/**
 * 全局类型定义
 * 
 * 架构设计：
 * - 使用 TypeScript 提供类型安全
 * - 按业务领域组织类型定义
 * - 复用性和可维护性优先
 */

// ============ 用户相关类型 ============
export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  avatar?: string;
  isPro: boolean;
  createdAt: string;
}

export interface LoginCredentials {
  account: string; // 手机号或邮箱
  password: string;
  remember?: boolean;
}

export interface RegisterData {
  username: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreementAccepted: boolean;
}

// ============ 市场行情类型 ============
export interface Stock {
  code: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number; // 成交量（手）
  amount: number; // 成交额（元）
  open: number;
  high: number;
  low: number;
  close: number;
  pe?: number; // 市盈率
  sector?: string; // 行业板块
}

export interface MarketIndex {
  code: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  market: 'A股' | '港股' | '美股' | '基金';
}

export interface Sector {
  name: string;
  changePercent: number;
  fundFlow: number; // 资金流向（亿元）
  stockCount: number;
}

// ============ 交易相关类型 ============
export type OrderType = 'market' | 'limit' | 'conditional';
export type OrderDirection = 'buy' | 'sell';
export type OrderStatus = 'pending' | 'filled' | 'cancelled' | 'partial';

export interface Order {
  id: string;
  stockCode: string;
  stockName: string;
  type: OrderType;
  direction: OrderDirection;
  quantity: number;
  price?: number;
  triggerPrice?: number;
  expiresAt?: string;
  status: OrderStatus;
  filledQuantity?: number;
  averagePrice?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Position {
  stockCode: string;
  stockName: string;
  quantity: number;
  availableQuantity: number;
  costPrice: number;
  currentPrice: number;
  marketValue: number;
  profit: number;
  profitPercent: number;
}

export interface Account {
  totalAssets: number;
  availableCash: number;
  marketValue: number;
  todayProfit: number;
  todayProfitPercent: number;
  positions: Position[];
}

// ============ 资讯相关类型 ============
export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  source: string;
  author?: string;
  publishedAt: string;
  views: number;
  coverImage?: string;
}

export interface Report {
  id: string;
  title: string;
  type: 'research' | 'announcement';
  stockCode?: string;
  stockName?: string;
  summary: string;
  fileUrl: string;
  publishedAt: string;
  institution: string;
}

// ============ 社区相关类型 ============
export interface Post {
  id: string;
  author: {
    id: string;
    username: string;
    avatar?: string;
    isPro: boolean;
  };
  title: string;
  content: string;
  images?: string[];
  tags: string[];
  likes: number;
  comments: number;
  shares: number;
  createdAt: string;
  isLiked?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  author: {
    id: string;
    username: string;
    avatar?: string;
  };
  content: string;
  likes: number;
  replies: Comment[];
  createdAt: string;
}

// ============ 投资大赛类型 ============
export interface Competition {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  initialFund: number;
  prizePool: number;
  participants: number;
  maxParticipants?: number;
  status: 'upcoming' | 'ongoing' | 'ended';
  rules: string[];
  coverImage?: string;
}

export interface CompetitionRanking {
  rank: number;
  userId: string;
  username: string;
  avatar?: string;
  totalAssets: number;
  profitPercent: number;
  profit: number;
}

// ============ 辅助类型 ============
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}


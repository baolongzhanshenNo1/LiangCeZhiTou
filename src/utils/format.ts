/**
 * 格式化工具函数
 * 
 * 职责：提供数据格式化、数字处理等辅助功能
 */

/**
 * 格式化金额（添加千分位）
 */
export const formatCurrency = (value: number, precision = 2): string => {
  return value.toLocaleString('zh-CN', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  });
};

/**
 * 格式化百分比
 */
export const formatPercent = (value: number, precision = 2, includeSign = true): string => {
  const sign = includeSign && value > 0 ? '+' : '';
  return `${sign}${value.toFixed(precision)}%`;
};

/**
 * 获取涨跌颜色类名（中国股市：涨红跌绿）
 * @param value 数值（正数为涨，负数为跌）
 * @returns Tailwind CSS 类名
 */
export const getPriceChangeColor = (value: number): string => {
  if (value > 0) return 'text-error'; // 涨 = 红色
  if (value < 0) return 'text-success'; // 跌 = 绿色
  return 'text-base-content'; // 平 = 默认颜色
};

/**
 * 获取涨跌背景色类名（中国股市：涨红跌绿）
 * @param value 数值（正数为涨，负数为跌）
 * @returns Tailwind CSS 类名
 */
export const getPriceChangeBgColor = (value: number): string => {
  if (value > 0) return 'bg-error'; // 涨 = 红色背景
  if (value < 0) return 'bg-success'; // 跌 = 绿色背景
  return 'bg-base-300'; // 平 = 默认背景
};

/**
 * 获取涨跌徽章类名（中国股市：涨红跌绿）
 * @param value 数值（正数为涨，负数为跌）
 * @returns Tailwind CSS 类名
 */
export const getPriceChangeBadge = (value: number): string => {
  if (value > 0) return 'badge-error'; // 涨 = 红色徽章
  if (value < 0) return 'badge-success'; // 跌 = 绿色徽章
  return 'badge-ghost'; // 平 = 默认徽章
};

/**
 * 格式化涨跌额
 */
export const formatChange = (value: number, precision = 2): string => {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(precision)}`;
};

/**
 * 格式化大额数字（亿、万）
 */
export const formatLargeNumber = (value: number): string => {
  if (value >= 100000000) {
    return `${(value / 100000000).toFixed(2)}亿`;
  } else if (value >= 10000) {
    return `${(value / 10000).toFixed(2)}万`;
  }
  return value.toFixed(2);
};

/**
 * 格式化日期时间
 */
export const formatDateTime = (date: string | Date, format = 'datetime'): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');
  
  switch (format) {
    case 'date':
      return `${year}-${month}-${day}`;
    case 'time':
      return `${hours}:${minutes}:${seconds}`;
    case 'datetime':
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    case 'short':
      return `${month}-${day} ${hours}:${minutes}`;
    default:
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }
};

/**
 * 计算相对时间（如：3小时前）
 */
export const getRelativeTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (days > 0) {
    return `${days}天前`;
  } else if (hours > 0) {
    return `${hours}小时前`;
  } else if (minutes > 0) {
    return `${minutes}分钟前`;
  } else {
    return '刚刚';
  }
};

/**
 * 获取涨跌颜色类名（已废弃，请使用 getPriceChangeColor）
 * @deprecated 请使用 getPriceChangeColor 替代，确保涨红跌绿的中国股市标准
 */
export const getPriceColorClass = (value: number): string => {
  return getPriceChangeColor(value);
};

/**
 * 验证股票代码格式
 */
export const isValidStockCode = (code: string): boolean => {
  // A股代码：6位数字
  // 港股代码：5位数字
  // 美股代码：1-5位字母
  return /^(\d{6}|\d{5}|[A-Z]{1,5})$/.test(code);
};

/**
 * 验证邮箱格式
 */
export const isValidEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * 验证手机号格式
 */
export const isValidPhone = (phone: string): boolean => {
  return /^1[3-9]\d{9}$/.test(phone);
};

/**
 * 安全解析 JSON
 */
export const safeParse = <T = any>(json: string, defaultValue: T): T => {
  try {
    return JSON.parse(json);
  } catch {
    return defaultValue;
  }
};

/**
 * 防抖函数
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * 节流函数
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};


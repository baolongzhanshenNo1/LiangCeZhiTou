/**
 * 股票卡片组件
 * 
 * 职责：
 * - 展示股票基本信息
 * - 显示涨跌情况
 * - 提供点击交互
 */

import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatPercent, getPriceColorClass } from '@/utils/format';
import type { Stock } from '@/types';
import clsx from 'clsx';

interface StockCardProps {
  stock: Stock;
  onClick?: () => void;
}

const StockCard = ({ stock, onClick }: StockCardProps) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      navigate(`/market/${stock.code}`);
    }
  };
  
  return (
    <div 
      className="card bg-base-100 shadow-sm hover:shadow app-transition cursor-pointer"
      onClick={handleClick}
    >
      <div className="card-body p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-medium text-base">{stock.name}</h3>
            <p className="text-sm text-base-content/60 font-mono">{stock.code}</p>
          </div>
          {stock.sector && (
            <span className="badge badge-outline badge-sm">{stock.sector}</span>
          )}
        </div>
        
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-2xl font-bold font-mono">{formatCurrency(stock.price)}</span>
          <span className={clsx('text-sm font-mono', getPriceColorClass(stock.change))}>
            {formatPercent(stock.changePercent, 2, true)}
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-base-content/60">成交量：</span>
            <span className="font-mono">{(stock.volume / 10000).toFixed(2)}万</span>
          </div>
          <div>
            <span className="text-base-content/60">成交额：</span>
            <span className="font-mono">{(stock.amount / 10000).toFixed(2)}万</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockCard;


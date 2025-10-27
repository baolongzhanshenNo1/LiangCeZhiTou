/**
 * 下单结果页面
 * 
 * 功能：
 * - 显示订单提交成功/失败状态
 * - 展示订单详细信息
 * - 提供后续操作按钮（查看订单/继续交易/返回首页）
 */

import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getPriceChangeColor } from '@/utils/format';

interface OrderInfo {
  stockCode: string;
  stockName: string;
  orderType: string;
  direction: string;
  quantity: number;
  price: number;
  amount: number;
}

const OrderResultPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [orderInfo] = useState<OrderInfo | null>(location.state as OrderInfo || null);
  const [orderNumber] = useState(`ORD${Date.now()}`);
  const [submitTime] = useState(new Date().toLocaleString('zh-CN'));
  
  useEffect(() => {
    // 如果没有订单信息，3秒后跳转到交易页面
    if (!orderInfo) {
      const timer = setTimeout(() => {
        navigate('/trade');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [orderInfo, navigate]);
  
  // 格式化数字
  const formatNumber = (value: number): string => {
    return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  
  // 如果没有订单信息
  if (!orderInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <div className="card bg-base-100 shadow-xl p-8">
          <div className="text-center">
            <span className="iconify text-warning" data-icon="heroicons:exclamation-triangle" data-width="64"></span>
            <h2 className="text-2xl font-bold mt-4">未找到订单信息</h2>
            <p className="text-base-content/70 mt-2">正在跳转到交易页面...</p>
            <span className="loading loading-spinner loading-lg mt-4"></span>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-8">
      <div className="card bg-base-100 shadow-xl max-w-2xl w-full">
        <div className="card-body p-8">
          {/* 成功图标 */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-success/10 rounded-full mb-4">
              <span className="iconify text-success" data-icon="heroicons:check-circle" data-width="48"></span>
            </div>
            <h2 className="text-3xl font-bold">订单提交成功！</h2>
            <p className="text-base-content/70 mt-2">您的订单已成功提交，等待交易所确认</p>
          </div>
          
          {/* 订单信息 */}
          <div className="bg-base-200 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-bold mb-4 border-b border-base-300 pb-2">订单详情</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-base-content/70">订单编号</span>
                <span className="font-mono font-medium">{orderNumber}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-base-content/70">提交时间</span>
                <span className="font-medium">{submitTime}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-base-content/70">证券代码</span>
                <span className="font-medium">{orderInfo.stockCode}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-base-content/70">证券名称</span>
                <span className="font-medium">{orderInfo.stockName}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-base-content/70">委托类型</span>
                <span className="font-medium">
                  {{
                    market: '市价委托',
                    limit: '限价委托',
                    conditional: '条件委托'
                  }[orderInfo.orderType]}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-base-content/70">交易方向</span>
                <span className={`font-medium ${orderInfo.direction === 'buy' ? 'text-error' : 'text-success'}`}>
                  {orderInfo.direction === 'buy' ? '买入' : '卖出'}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-base-content/70">委托数量</span>
                <span className="font-mono font-medium">{orderInfo.quantity} 股</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-base-content/70">委托价格</span>
                <span className="font-mono font-medium">¥ {formatNumber(orderInfo.price)}</span>
              </div>
              
              <div className="flex justify-between items-center pt-3 border-t border-base-300">
                <span className="text-base-content/70 text-lg">预估金额</span>
                <span className="font-mono font-bold text-xl text-primary">
                  ¥ {formatNumber(orderInfo.amount)}
                </span>
              </div>
            </div>
          </div>
          
          {/* 温馨提示 */}
          <div className="alert alert-info mb-6">
            <span className="iconify" data-icon="heroicons:information-circle" data-width="24"></span>
            <div className="text-sm">
              <p className="font-medium mb-1">温馨提示：</p>
              <ul className="list-disc list-inside space-y-1 text-base-content/70">
                <li>订单已提交至交易所，等待确认</li>
                <li>您可以在"账户总览"中查看订单状态</li>
                <li>成交结果将以站内信或短信方式通知您</li>
              </ul>
            </div>
          </div>
          
          {/* 操作按钮 */}
          <div className="card-actions justify-center gap-3">
            <button 
              className="btn btn-outline"
              onClick={() => navigate('/account')}
            >
              <span className="iconify" data-icon="heroicons:document-text" data-width="20"></span>
              <span>查看订单</span>
            </button>
            
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/trade')}
            >
              <span className="iconify" data-icon="heroicons:arrow-path" data-width="20"></span>
              <span>继续交易</span>
            </button>
            
            <button 
              className="btn btn-outline"
              onClick={() => navigate('/dashboard')}
            >
              <span className="iconify" data-icon="heroicons:home" data-width="20"></span>
              <span>返回首页</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Custom Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .card {
          animation: fadeInUp 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default OrderResultPage;

/**
 * 下单交易页面
 * 
 * 功能：
 * - 证券代码搜索和选择
 * - 3种委托类型（市价/限价/条件）
 * - 买入/卖出方向选择
 * - 委托数量和价格输入
 * - 预估金额和可用余额显示
 * - 实时行情数据展示
 * - 分时走势图表
 * - 盘口深度（买卖5档）
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// 委托类型
type OrderType = 'market' | 'limit' | 'conditional';

// 交易方向
type Direction = 'buy' | 'sell';

// 股票信息
interface StockInfo {
  code: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  open: number;
  high: number;
  low: number;
}

// 盘口数据
interface DepthItem {
  label: string;
  price: number;
  volume: number;
  amount: number;
}

const TradePage = () => {
  const navigate = useNavigate();
  
  // 表单状态
  const [stockCode, setStockCode] = useState('000001');
  const [orderType, setOrderType] = useState<OrderType>('market');
  const [direction, setDirection] = useState<Direction>('buy');
  const [quantity, setQuantity] = useState(100);
  const [limitPrice, setLimitPrice] = useState('');
  const [triggerCondition, setTriggerCondition] = useState('gt');
  const [triggerPrice, setTriggerPrice] = useState('');
  const [conditionPrice, setConditionPrice] = useState('');
  const [expiresDate, setExpiresDate] = useState('');
  
  // 股票信息
  const [stockInfo] = useState<StockInfo>({
    code: '000001',
    name: '平安银行',
    price: 9.87,
    change: 0.23,
    changePercent: 2.36,
    open: 9.65,
    high: 9.93,
    low: 9.58
  });
  
  // 账户信息
  const [availableBalance] = useState(52380.00);
  
  // 盘口数据
  const [sellDepth] = useState<DepthItem[]>([
    { label: '卖5', price: 9.92, volume: 1235, amount: 122.51 },
    { label: '卖4', price: 9.91, volume: 1842, amount: 182.54 },
    { label: '卖3', price: 9.90, volume: 2510, amount: 248.49 },
    { label: '卖2', price: 9.89, volume: 3127, amount: 309.26 },
    { label: '卖1', price: 9.88, volume: 4566, amount: 451.12 }
  ]);
  
  const [buyDepth] = useState<DepthItem[]>([
    { label: '买1', price: 9.86, volume: 4872, amount: 480.38 },
    { label: '买2', price: 9.85, volume: 3354, amount: 330.37 },
    { label: '买3', price: 9.84, volume: 2786, amount: 274.14 },
    { label: '买4', price: 9.83, volume: 1935, amount: 190.21 },
    { label: '买5', price: 9.82, volume: 1228, amount: 120.59 }
  ]);
  
  // 计算预估金额
  const estimatedAmount = () => {
    let price = stockInfo.price;
    if (orderType === 'limit' && limitPrice) {
      price = parseFloat(limitPrice);
    } else if (orderType === 'conditional' && conditionPrice) {
      price = parseFloat(conditionPrice);
    }
    return (quantity * price).toFixed(2);
  };
  
  // 格式化数字
  const formatNumber = (value: number): string => {
    return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  
  // 获取涨跌颜色
  const getChangeClass = (value: number): string => {
    if (value > 0) return 'text-success';
    if (value < 0) return 'text-error';
    return '';
  };
  
  // 重置表单
  const handleReset = () => {
    setQuantity(100);
    setLimitPrice('');
    setTriggerPrice('');
    setConditionPrice('');
    setExpiresDate('');
  };
  
  // 提交订单
  const handleSubmit = () => {
    // 表单验证
    if (quantity < 100) {
      alert('委托数量不能小于100股');
      return;
    }
    
    if (orderType === 'limit' && !limitPrice) {
      alert('请输入委托价格');
      return;
    }
    
    if (orderType === 'conditional') {
      if (!triggerPrice || !conditionPrice) {
        alert('请输入触发价格和委托价格');
        return;
      }
    }
    
    // 跳转到订单结果页
    navigate('/trade/result', {
      state: {
        stockCode,
        stockName: stockInfo.name,
        orderType,
        direction,
        quantity,
        price: orderType === 'market' ? stockInfo.price : parseFloat(limitPrice || conditionPrice),
        amount: parseFloat(estimatedAmount())
      }
    });
  };
  
  return (
    <div className="flex-1 overflow-y-auto">
      {/* 面包屑 */}
      <div className="bg-base-200 py-2 px-8">
        <div className="text-sm breadcrumbs">
          <ul>
            <li>
              <button onClick={() => navigate('/dashboard')} className="flex items-center gap-1">
                <span className="iconify" data-icon="heroicons:document-text" data-width="16"></span>
                <span>交易与账户</span>
              </button>
            </li>
            <li>
              <span className="flex items-center gap-1">
                <span className="iconify" data-icon="heroicons:currency-dollar" data-width="16"></span>
                <span>下单交易</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
      
      {/* 主要内容 */}
      <div className="p-8">
        <div className="flex flex-wrap lg:flex-nowrap gap-8">
          {/* 左侧：下单表单 */}
          <div className="card bg-base-200 shadow-md w-full lg:w-1/2">
            <div className="card-body p-6">
              <h2 className="card-title text-xl font-bold mb-6">下单交易</h2>
              
              {/* 证券代码 */}
              <div className="form-control w-full mb-6">
                <label className="label">
                  <span className="label-text font-medium">证券代码</span>
                </label>
                <div className="join w-full">
                  <input
                    type="text"
                    placeholder="输入证券代码/名称"
                    className="input input-bordered join-item w-full"
                    value={stockCode}
                    onChange={(e) => setStockCode(e.target.value)}
                  />
                  <button className="btn btn-primary join-item">
                    <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="20"></span>
                  </button>
                </div>
                <div className="text-sm mt-2">
                  <span className="font-medium">{stockInfo.name} ({stockInfo.code})</span>
                  <div className="flex items-center gap-4 mt-1">
                    <span className={`font-bold ${getChangeClass(stockInfo.change)}`}>
                      ¥{formatNumber(stockInfo.price)}
                    </span>
                    <span className={`flex items-center text-xs ${getChangeClass(stockInfo.change)}`}>
                      <span className="iconify mr-1" data-icon={stockInfo.change >= 0 ? 'heroicons:arrow-up' : 'heroicons:arrow-down'} data-width="16"></span>
                      {stockInfo.change >= 0 ? '+' : ''}{stockInfo.change} ({stockInfo.changePercent >= 0 ? '+' : ''}{stockInfo.changePercent}%)
                    </span>
                  </div>
                </div>
              </div>
              
              {/* 委托类型 */}
              <div className="tabs tabs-boxed bg-base-300 mb-6">
                <button
                  className={`tab ${orderType === 'market' ? 'tab-active' : ''}`}
                  onClick={() => setOrderType('market')}
                >
                  市价委托
                </button>
                <button
                  className={`tab ${orderType === 'limit' ? 'tab-active' : ''}`}
                  onClick={() => setOrderType('limit')}
                >
                  限价委托
                </button>
                <button
                  className={`tab ${orderType === 'conditional' ? 'tab-active' : ''}`}
                  onClick={() => setOrderType('conditional')}
                >
                  条件委托
                </button>
              </div>
              
              {/* 交易方向 */}
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text font-medium">交易方向</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`label cursor-pointer border rounded-lg p-4 transition-all ${direction === 'buy' ? 'border-primary bg-primary/10' : 'border-base-300 hover:bg-base-300'}`}>
                    <span className="label-text font-medium">买入</span>
                    <input
                      type="radio"
                      name="direction"
                      className="radio radio-primary"
                      checked={direction === 'buy'}
                      onChange={() => setDirection('buy')}
                    />
                  </label>
                  <label className={`label cursor-pointer border rounded-lg p-4 transition-all ${direction === 'sell' ? 'border-primary bg-primary/10' : 'border-base-300 hover:bg-base-300'}`}>
                    <span className="label-text font-medium">卖出</span>
                    <input
                      type="radio"
                      name="direction"
                      className="radio radio-primary"
                      checked={direction === 'sell'}
                      onChange={() => setDirection('sell')}
                    />
                  </label>
                </div>
              </div>
              
              {/* 委托数量 */}
              <div className="form-control w-full mb-4">
                <label className="label">
                  <span className="label-text font-medium">委托数量（股）</span>
                </label>
                <input
                  type="number"
                  min="100"
                  step="100"
                  className="input input-bordered w-full"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                />
                <label className="label">
                  <span className="label-text-alt">最小下单单位：100股</span>
                </label>
              </div>
              
              {/* 限价委托字段 */}
              {orderType === 'limit' && (
                <div className="form-control w-full mb-4">
                  <label className="label">
                    <span className="label-text font-medium">委托价格（元）</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="输入委托价格"
                    className="input input-bordered w-full"
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(e.target.value)}
                  />
                </div>
              )}
              
              {/* 条件委托字段 */}
              {orderType === 'conditional' && (
                <div className="space-y-4 mb-4">
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text font-medium">触发条件</span>
                    </label>
                    <select
                      className="select select-bordered w-full"
                      value={triggerCondition}
                      onChange={(e) => setTriggerCondition(e.target.value)}
                    >
                      <option value="gt">价格高于</option>
                      <option value="lt">价格低于</option>
                    </select>
                  </div>
                  
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text font-medium">触发价格（元）</span>
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="输入触发价格"
                      className="input input-bordered w-full"
                      value={triggerPrice}
                      onChange={(e) => setTriggerPrice(e.target.value)}
                    />
                  </div>
                  
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text font-medium">委托价格（元）</span>
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="输入委托价格"
                      className="input input-bordered w-full"
                      value={conditionPrice}
                      onChange={(e) => setConditionPrice(e.target.value)}
                    />
                  </div>
                  
                  <div className="form-control w-full">
                    <label className="label">
                      <span className="label-text font-medium">有效期至</span>
                    </label>
                    <input
                      type="date"
                      className="input input-bordered w-full"
                      value={expiresDate}
                      onChange={(e) => setExpiresDate(e.target.value)}
                    />
                  </div>
                </div>
              )}
              
              {/* 预估金额 */}
              <div className="bg-base-300 p-4 rounded-lg mb-6">
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <div className="text-sm text-base-content/70 mb-1">可用余额</div>
                    <div className="text-lg font-bold font-mono">¥ {formatNumber(availableBalance)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-base-content/70 mb-1">预估成交金额</div>
                    <div className="text-lg font-bold font-mono">¥ {estimatedAmount()}</div>
                  </div>
                </div>
              </div>
              
              {/* 提交按钮 */}
              <div className="card-actions justify-end mt-2 gap-2">
                <button className="btn btn-outline" onClick={handleReset}>
                  重置
                </button>
                <button className="btn btn-accent" onClick={handleSubmit}>
                  提交订单
                </button>
              </div>
            </div>
          </div>
          
          {/* 右侧：市场数据 */}
          <div className="w-full lg:w-1/2">
            {/* 市场统计 */}
            <div className="card bg-base-200 shadow-md mb-8">
              <div className="card-body p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="stat p-2">
                    <div className="stat-title text-xs">最新价</div>
                    <div className={`stat-value text-xl ${getChangeClass(stockInfo.change)}`}>
                      ¥{formatNumber(stockInfo.price)}
                    </div>
                    <div className={`stat-desc ${getChangeClass(stockInfo.changePercent)}`}>
                      {stockInfo.changePercent >= 0 ? '+' : ''}{stockInfo.changePercent}%
                    </div>
                  </div>
                  <div className="stat p-2">
                    <div className="stat-title text-xs">今开</div>
                    <div className="stat-value text-xl">¥{formatNumber(stockInfo.open)}</div>
                    <div className="stat-desc">较昨收 +0.01</div>
                  </div>
                  <div className="stat p-2">
                    <div className="stat-title text-xs">最高</div>
                    <div className={`stat-value text-xl ${getChangeClass(stockInfo.high - stockInfo.open)}`}>
                      ¥{formatNumber(stockInfo.high)}
                    </div>
                    <div className="stat-desc">10:32:45</div>
                  </div>
                  <div className="stat p-2">
                    <div className="stat-title text-xs">最低</div>
                    <div className={`stat-value text-xl ${getChangeClass(stockInfo.low - stockInfo.open)}`}>
                      ¥{formatNumber(stockInfo.low)}
                    </div>
                    <div className="stat-desc">09:45:13</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 图表区域 */}
            <div className="card bg-base-200 shadow-md mb-8">
              <div className="card-body p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold">分时走势</h3>
                  <div className="join">
                    <button className="btn btn-xs join-item btn-active">分时</button>
                    <button className="btn btn-xs join-item">5分钟</button>
                    <button className="btn btn-xs join-item">日K</button>
                    <button className="btn btn-xs join-item">周K</button>
                  </div>
                </div>
                
                <div className="w-full h-64 bg-base-300 rounded flex items-center justify-center">
                  <div className="text-center">
                    <span className="iconify text-base-content/30" data-icon="heroicons:chart-bar" data-width="64"></span>
                    <p className="text-base-content/50 mt-2">分时走势图（待集成）</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 盘口深度 */}
            <div className="card bg-base-200 shadow-md">
              <div className="card-body p-6">
                <h3 className="font-bold mb-4">盘口深度</h3>
                
                <div className="overflow-x-auto">
                  <table className="table table-xs w-full">
                    <thead>
                      <tr>
                        <th>序号</th>
                        <th className="text-right">价格(元)</th>
                        <th className="text-right">数量(手)</th>
                        <th className="text-right">总额(万元)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sellDepth.map((item, index) => (
                        <tr key={index} className="text-success">
                          <td>{item.label}</td>
                          <td className="text-right font-mono">{formatNumber(item.price)}</td>
                          <td className="text-right font-mono">{formatNumber(item.volume)}</td>
                          <td className="text-right font-mono">{formatNumber(item.amount)}</td>
                        </tr>
                      ))}
                      <tr className="border-t-2 border-base-300 font-bold">
                        <td>现价</td>
                        <td className="text-right font-mono">{formatNumber(stockInfo.price)}</td>
                        <td className="text-right">--</td>
                        <td className="text-right">--</td>
                      </tr>
                      {buyDepth.map((item, index) => (
                        <tr key={index} className="text-error">
                          <td>{item.label}</td>
                          <td className="text-right font-mono">{formatNumber(item.price)}</td>
                          <td className="text-right font-mono">{formatNumber(item.volume)}</td>
                          <td className="text-right font-mono">{formatNumber(item.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="text-xs text-base-content/70 mt-4">
                  更新时间: 2025-06-26 10:45:32 · 数据延迟15秒
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradePage;

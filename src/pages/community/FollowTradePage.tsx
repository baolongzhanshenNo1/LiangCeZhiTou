/**
 * 跟单交易页面
 * 
 * 功能：
 * - 专家信号列表
 * - 筛选功能
 * - 跟单操作
 * - 专家排行
 * - 历史跟单记录
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPriceChangeColor } from '@/utils/format';

interface TradeSignal {
  id: number;
  time: string;
  expert: string;
  avatar: string;
  stock: string;
  stockCode: string;
  action: 'buy' | 'sell';
  price: number;
  targetPrice?: number;
  stopLoss?: number;
  reason: string;
  followers: number;
}

const FollowTradePage = () => {
  const navigate = useNavigate();
  
  const [expertFilter, setExpertFilter] = useState('');
  const [stockFilter, setStockFilter] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');
  
  // 交易信号列表
  const [signals] = useState<TradeSignal[]>([
    {
      id: 1,
      time: '2024-10-19 14:32',
      expert: '王分析',
      avatar: 'https://placehold.co/40x40',
      stock: '宁德时代',
      stockCode: '300750',
      action: 'buy',
      price: 248.50,
      targetPrice: 268.00,
      stopLoss: 238.00,
      reason: '技术面突破，成交量放大，建议适量买入',
      followers: 128
    },
    {
      id: 2,
      time: '2024-10-19 13:15',
      expert: '林大师',
      avatar: 'https://placehold.co/40x40',
      stock: '贵州茅台',
      stockCode: '600519',
      action: 'sell',
      price: 1685.00,
      reason: '短期涨幅过大，建议获利了结',
      followers: 95
    },
    {
      id: 3,
      time: '2024-10-19 11:20',
      expert: '张证券',
      avatar: 'https://placehold.co/40x40',
      stock: '比亚迪',
      stockCode: '002594',
      action: 'buy',
      price: 252.30,
      targetPrice: 270.00,
      stopLoss: 245.00,
      reason: '新能源板块反弹，基本面向好',
      followers: 156
    },
    {
      id: 4,
      time: '2024-10-19 10:05',
      expert: '李投资',
      avatar: 'https://placehold.co/40x40',
      stock: '隆基绿能',
      stockCode: '601012',
      action: 'buy',
      price: 18.45,
      targetPrice: 21.00,
      stopLoss: 17.50,
      reason: '光伏行业复苏迹象明显，估值合理',
      followers: 87
    }
  ]);
  
  // 专家排行
  const expertRankings = [
    { name: '王分析', winRate: 87, followers: 2456, returns: '+42.5%' },
    { name: '张证券', winRate: 82, followers: 1890, returns: '+38.2%' },
    { name: '李投资', winRate: 79, followers: 1634, returns: '+35.7%' },
    { name: '林大师', winRate: 76, followers: 1423, returns: '+31.8%' }
  ];
  
  // 跟单操作
  const handleFollowTrade = (signalId: number) => {
    const signal = signals.find(s => s.id === signalId);
    if (signal) {
      navigate('/trade', {
        state: {
          stockCode: signal.stockCode,
          stockName: signal.stock,
          direction: signal.action,
          price: signal.price
        }
      });
    }
  };
  
  return (
    <div className="flex-1 overflow-y-auto p-8">
      {/* 面包屑 */}
      <div className="text-sm breadcrumbs mb-4">
        <ul>
          <li>
            <button onClick={() => navigate('/community')} className="flex items-center gap-1">
              <span className="iconify" data-icon="heroicons:home" data-width="16"></span>
              <span>社区</span>
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/community/post/1')} className="flex items-center gap-1">
              <span className="iconify" data-icon="heroicons:document-text" data-width="16"></span>
              <span>帖子详情</span>
            </button>
          </li>
          <li className="flex items-center gap-1">
            <span className="iconify" data-icon="heroicons:document-duplicate" data-width="16"></span>
            <span>跟单交易</span>
          </li>
        </ul>
      </div>
      
      {/* 标题 */}
      <div className="flex justify-between items-center mb-6 py-2 border-b border-base-300">
        <h1 className="text-2xl font-bold">跟单交易</h1>
        <button
          onClick={() => navigate('/community/post/1')}
          className="btn btn-outline btn-secondary gap-2"
        >
          <span className="iconify" data-icon="heroicons:arrow-left" data-width="18"></span>
          <span>返回帖子</span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧主内容 */}
        <div className="lg:col-span-2">
          {/* 筛选区域 */}
          <div className="bg-base-200 rounded-lg p-4 mb-6">
            <div className="flex flex-wrap gap-4 items-end">
              {/* 专家选择 */}
              <div className="form-control flex-1 min-w-[200px]">
                <label className="label">
                  <span className="label-text font-medium">专家选择</span>
                </label>
                <select
                  className="select select-bordered w-full"
                  value={expertFilter}
                  onChange={(e) => setExpertFilter(e.target.value)}
                >
                  <option value="">全部专家</option>
                  <option value="1">王分析 (胜率 87%)</option>
                  <option value="2">林大师 (胜率 76%)</option>
                  <option value="3">张证券 (胜率 82%)</option>
                  <option value="4">李投资 (胜率 79%)</option>
                </select>
              </div>
              
              {/* 标的名称 */}
              <div className="form-control flex-1 min-w-[200px]">
                <label className="label">
                  <span className="label-text font-medium">标的名称</span>
                </label>
                <input
                  type="text"
                  placeholder="输入股票代码或名称"
                  className="input input-bordered w-full"
                  value={stockFilter}
                  onChange={(e) => setStockFilter(e.target.value)}
                />
              </div>
              
              {/* 日期范围 */}
              <div className="form-control flex-1 min-w-[200px]">
                <label className="label">
                  <span className="label-text font-medium">日期范围</span>
                </label>
                <div className="join w-full">
                  <input type="date" className="input input-bordered join-item w-1/2" />
                  <input type="date" className="input input-bordered join-item w-1/2" />
                </div>
              </div>
              
              {/* 操作按钮 */}
              <div className="flex gap-2">
                <button type="reset" className="btn">重置</button>
                <button type="submit" className="btn btn-primary">
                  <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="18"></span>
                  <span>筛选</span>
                </button>
              </div>
            </div>
          </div>
          
          {/* 信号列表 */}
          <div className="bg-base-100 rounded-lg shadow-sm border border-base-300 mb-6">
            {/* 表格视图切换 */}
            <div className="flex justify-between items-center p-4 border-b border-base-300">
              <h2 className="text-lg font-bold">高手信号列表</h2>
              <div className="join">
                <button
                  className={`join-item btn btn-sm ${viewMode === 'table' ? 'btn-active' : ''}`}
                  onClick={() => setViewMode('table')}
                >
                  <span className="iconify" data-icon="heroicons:table-cells" data-width="16"></span>
                  <span>表格视图</span>
                </button>
                <button
                  className={`join-item btn btn-sm ${viewMode === 'card' ? 'btn-active' : ''}`}
                  onClick={() => setViewMode('card')}
                >
                  <span className="iconify" data-icon="heroicons:squares-2x2" data-width="16"></span>
                  <span>卡片视图</span>
                </button>
              </div>
            </div>
            
            {/* 信号表格 */}
            {viewMode === 'table' ? (
              <div className="overflow-x-auto">
                <table className="table w-full">
                  <thead>
                    <tr>
                      <th>时间</th>
                      <th>专家</th>
                      <th>标的</th>
                      <th>操作</th>
                      <th>价格</th>
                      <th>目标价/止损</th>
                      <th>跟单人数</th>
                      <th>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {signals.map((signal) => (
                      <tr key={signal.id} className="hover">
                        <td className="text-sm">{signal.time}</td>
                        <td>
                          <div className="flex items-center gap-2">
                            <div className="avatar">
                              <div className="w-8 h-8 rounded-full">
                                <img alt={signal.expert} src={signal.avatar} />
                              </div>
                            </div>
                            <span className="font-medium">{signal.expert}</span>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="font-medium">{signal.stock}</div>
                            <div className="text-xs text-base-content/60">{signal.stockCode}</div>
                          </div>
                        </td>
                        <td>
                          <div className={`badge ${signal.action === 'buy' ? 'badge-success' : 'badge-error'}`}>
                            {signal.action === 'buy' ? '买入' : '卖出'}
                          </div>
                        </td>
                        <td className="font-mono">¥{signal.price.toFixed(2)}</td>
                        <td className="text-sm">
                          {signal.targetPrice && (
                            <div className="text-info">目标: ¥{signal.targetPrice.toFixed(2)}</div>
                          )}
                          {signal.stopLoss && (
                            <div className="text-warning">止损: ¥{signal.stopLoss.toFixed(2)}</div>
                          )}
                        </td>
                        <td>{signal.followers} 人</td>
                        <td>
                          <button
                            className="btn btn-primary btn-xs"
                            onClick={() => handleFollowTrade(signal.id)}
                          >
                            立即跟单
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
                {signals.map((signal) => (
                  <div key={signal.id} className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="card-body p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="avatar">
                            <div className="w-10 h-10 rounded-full">
                              <img alt={signal.expert} src={signal.avatar} />
                            </div>
                          </div>
                          <div>
                            <div className="font-bold">{signal.expert}</div>
                            <div className="text-xs text-base-content/60">{signal.time}</div>
                          </div>
                        </div>
                        <div className={`badge ${signal.action === 'buy' ? 'badge-success' : 'badge-error'}`}>
                          {signal.action === 'buy' ? '买入' : '卖出'}
                        </div>
                      </div>
                      <div className="mb-2">
                        <div className="font-bold text-lg">{signal.stock}</div>
                        <div className="text-sm text-base-content/60">{signal.stockCode}</div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 mb-3 text-sm">
                        <div>
                          <div className="text-base-content/60">价格</div>
                          <div className="font-mono font-bold">¥{signal.price.toFixed(2)}</div>
                        </div>
                        {signal.targetPrice && (
                          <div>
                            <div className="text-base-content/60">目标价</div>
                            <div className="font-mono text-info">¥{signal.targetPrice.toFixed(2)}</div>
                          </div>
                        )}
                        {signal.stopLoss && (
                          <div>
                            <div className="text-base-content/60">止损</div>
                            <div className="font-mono text-warning">¥{signal.stopLoss.toFixed(2)}</div>
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-base-content/70 mb-3">{signal.reason}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-base-content/60">{signal.followers} 人跟单</span>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => handleFollowTrade(signal.id)}
                        >
                          立即跟单
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        {/* 右侧边栏 */}
        <div className="lg:col-span-1">
          {/* 专家排行 */}
          <div className="card bg-base-100 shadow-lg mb-6">
            <div className="card-body">
              <h3 className="font-bold mb-4">专家排行榜</h3>
              <div className="space-y-3">
                {expertRankings.map((expert, index) => (
                  <div
                    key={index}
                    className="card bg-base-200 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <div className="card-body p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`badge ${index === 0 ? 'badge-warning' : index === 1 ? 'badge-neutral' : 'badge-ghost'}`}>
                            {index + 1}
                          </div>
                          <span className="font-bold">{expert.name}</span>
                        </div>
                        <div className="badge badge-success">
                          胜率 {expert.winRate}%
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-base-content/60">{expert.followers} 关注</span>
                        <span className={`font-bold ${getPriceChangeColor(parseFloat(expert.returns))}`}>{expert.returns}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* 风险提示 */}
          <div className="alert alert-warning shadow-lg">
            <span className="iconify" data-icon="heroicons:exclamation-triangle" data-width="20"></span>
            <div className="text-sm">
              <h4 className="font-bold">风险提示</h4>
              <p className="text-xs mt-1">
                跟单交易存在风险，过往业绩不代表未来表现。请根据自身风险承受能力谨慎决策。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FollowTradePage;

/**
 * 账户总览页面
 * 
 * 功能：
 * - 账户资金概览（可用资金、持仓市值、总资产）
 * - 账户风险提示
 * - 持仓列表（可展开详情）
 * - 历史盈亏图表
 * - 交易明细记录
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPriceChangeColor, getPriceChangeBadge } from '@/utils/format';

// 持仓数据
interface Position {
  id: string;
  code: string;
  name: string;
  quantity: number;
  currentPrice: number;
  costPrice: number;
  profitLoss: number;
  marketValue: number;
  ratio: number;
  todayChange: number;
  buyDate: string;
}

// 交易记录
interface Transaction {
  id: string;
  time: string;
  type: 'buy' | 'sell' | 'dividend' | 'transfer';
  symbol: string;
  name: string;
  quantity: number;
  price: number;
  amount: number;
  status: string;
}

const AccountOverviewPage = () => {
  const navigate = useNavigate();
  
  // 账户资金
  const [availableFunds] = useState(128560.42);
  const [frozenFunds] = useState(2500.00);
  const [positionValue] = useState(356782.18);
  const [totalFloatPL] = useState(15230.50);
  const [totalAssets] = useState(485342.60);
  const [dailyChange] = useState(3256.42);
  
  // 持仓列表
  const [positions] = useState<Position[]>([
    {
      id: '1',
      code: 'SH603585',
      name: '浮石科技',
      quantity: 5000,
      currentPrice: 28.64,
      costPrice: 24.32,
      profitLoss: 21600.00,
      marketValue: 143200.00,
      ratio: 38.43,
      todayChange: 2.35,
      buyDate: '2025-03-12'
    },
    {
      id: '2',
      code: 'SH600519',
      name: '贵州茅台',
      quantity: 50,
      currentPrice: 1680.00,
      costPrice: 1732.50,
      profitLoss: -2625.00,
      marketValue: 84000.00,
      ratio: 22.64,
      todayChange: -0.82,
      buyDate: '2025-01-23'
    },
    {
      id: '3',
      code: 'SZ300750',
      name: '宁德时代',
      quantity: 500,
      currentPrice: 132.45,
      costPrice: 126.80,
      profitLoss: 2825.00,
      marketValue: 66225.00,
      ratio: 17.82,
      todayChange: 1.25,
      buyDate: '2025-04-02'
    }
  ]);
  
  // 交易记录
  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      time: '2025-06-26 14:32:10',
      type: 'buy',
      symbol: 'SH603585',
      name: '浮石科技',
      quantity: 1000,
      price: 28.60,
      amount: 28600.00,
      status: '已成交'
    },
    {
      id: '2',
      time: '2025-06-25 10:15:30',
      type: 'sell',
      symbol: 'SZ300750',
      name: '宁德时代',
      quantity: 200,
      price: 131.80,
      amount: 26360.00,
      status: '已成交'
    },
    {
      id: '3',
      time: '2025-06-24 09:45:22',
      type: 'dividend',
      symbol: 'SH600519',
      name: '贵州茅台',
      quantity: 50,
      price: 20.00,
      amount: 1000.00,
      status: '已到账'
    }
  ]);
  
  // 展开的行
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  
  // 历史盈亏时间范围
  const [plPeriod, setPlPeriod] = useState<'day' | 'week' | 'month' | 'year'>('day');
  
  // 交易类型筛选
  const [transactionType, setTransactionType] = useState('all');
  
  // 格式化数字
  const formatNumber = (value: number): string => {
    return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  
  // 获取盈亏颜色
  // 使用统一的涨跌配色函数（中国股市：涨红跌绿）
  const getPLClass = (value: number): string => {
    return getPriceChangeColor(value);
  };
  
  // 切换行详情
  const toggleRowDetails = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };
  
  // 交易类型标签
  const getTransactionTypeLabel = (type: string): { label: string; className: string } => {
    const types = {
    buy: { label: '买入', className: 'badge-error' },  // 买入用红色（积极动作）
    sell: { label: '卖出', className: 'badge-success' },  // 卖出用绿色（保守动作）
    dividend: { label: '分红', className: 'badge-info' },
      transfer: { label: '转账', className: 'badge-warning' }
    };
    return types[type as keyof typeof types] || { label: type, className: '' };
  };
  
  return (
    <div className="flex-1 overflow-y-auto">
      {/* 面包屑 */}
      <div className="bg-base-200 py-2 px-8">
        <div className="text-sm breadcrumbs">
          <ul>
            <li>
              <button onClick={() => navigate('/trade')} className="flex items-center gap-1">
                <span className="iconify" data-icon="heroicons:home" data-width="16"></span>
                <span>交易与开户</span>
              </button>
            </li>
            <li>
              <span className="flex items-center gap-1">
                <span className="iconify" data-icon="heroicons:chart-bar" data-width="16"></span>
                <span>账户总览</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
      
      {/* 主要内容 */}
      <div className="p-8">
        {/* 账户概览卡片 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
            <div className="card-body p-6">
              <h3 className="text-base font-medium text-base-content/70">可用资金</h3>
              <div className="stat-value text-3xl font-bold text-primary">
                ¥{formatNumber(availableFunds)}
              </div>
              <p className="text-sm text-base-content/60 mt-1">
                冻结资金：<span className="font-mono">¥{formatNumber(frozenFunds)}</span>
              </p>
            </div>
          </div>
          
          <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
            <div className="card-body p-6">
              <h3 className="text-base font-medium text-base-content/70">持仓市值</h3>
              <div className="stat-value text-3xl font-bold text-secondary">
                ¥{formatNumber(positionValue)}
              </div>
              <p className="text-sm text-base-content/60 mt-1">
                浮动盈亏：<span className={`font-mono ${getPLClass(totalFloatPL)}`}>
                  {totalFloatPL >= 0 ? '+' : ''}¥{formatNumber(totalFloatPL)}
                </span>
              </p>
            </div>
          </div>
          
          <div className="card bg-base-100 shadow-sm border border-base-200 hover:shadow-md transition-shadow">
            <div className="card-body p-6">
              <h3 className="text-base font-medium text-base-content/70">总资产</h3>
              <div className="stat-value text-3xl font-bold text-accent">
                ¥{formatNumber(totalAssets)}
              </div>
              <p className="text-sm text-base-content/60 mt-1">
                较昨日：<span className={`font-mono ${getPLClass(dailyChange)}`}>
                  {dailyChange >= 0 ? '+' : ''}¥{formatNumber(dailyChange)}
                </span>
              </p>
            </div>
          </div>
        </div>
        
        {/* 风险提示 */}
        <div className="alert alert-warning mb-8 shadow-sm">
          <span className="iconify" data-icon="heroicons:exclamation-triangle" data-width="24"></span>
          <div>
            <h3 className="font-bold">账户风险提示</h3>
            <p className="text-sm">您的账户中{positions[0].name}({positions[0].code})持仓占比已超过30%，建议适当分散投资降低风险。</p>
          </div>
        </div>
        
        {/* 操作按钮 */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button className="btn btn-primary">
            <span className="iconify" data-icon="heroicons:banknotes" data-width="20"></span>
            <span>银证转账</span>
          </button>
          <button className="btn btn-outline" onClick={() => navigate('/trade')}>
            <span className="iconify" data-icon="heroicons:shopping-cart" data-width="20"></span>
            <span>返回交易</span>
          </button>
        </div>
        
        {/* 持仓列表 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">持仓列表</h2>
            <div className="flex items-center gap-3">
              <button className="btn btn-sm btn-outline">
                <span className="iconify" data-icon="heroicons:funnel" data-width="16"></span>
                <span>筛选</span>
              </button>
              <button className="btn btn-sm btn-outline">
                <span className="iconify" data-icon="heroicons:arrow-path" data-width="16"></span>
                <span>刷新</span>
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto border border-base-200 rounded-box">
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>标的代码</th>
                  <th>名称</th>
                  <th className="text-right">持仓数量</th>
                  <th className="text-right">最新价</th>
                  <th className="text-right">成本价</th>
                  <th className="text-right">浮动盈亏</th>
                  <th className="text-center">操作</th>
                </tr>
              </thead>
              <tbody>
                {positions.map((position) => (
                  <>
                    <tr key={position.id} className="hover">
                      <td><span className="font-mono">{position.code}</span></td>
                      <td>{position.name}</td>
                      <td className="text-right font-mono">{formatNumber(position.quantity)}</td>
                      <td className={`text-right font-mono ${getPLClass(position.currentPrice - position.costPrice)}`}>
                        {formatNumber(position.currentPrice)}
                      </td>
                      <td className="text-right font-mono">{formatNumber(position.costPrice)}</td>
                      <td className={`text-right font-mono ${getPLClass(position.profitLoss)}`}>
                        {position.profitLoss >= 0 ? '+' : ''}¥{formatNumber(position.profitLoss)}
                      </td>
                      <td className="text-center">
                        <div className="flex justify-center gap-1">
                          <button
                            className="btn btn-xs btn-ghost"
                            onClick={() => toggleRowDetails(position.id)}
                          >
                            <span className="iconify" data-icon={expandedRows.has(position.id) ? 'heroicons:chevron-up' : 'heroicons:chevron-down'} data-width="16"></span>
                          </button>
                          <button className="btn btn-xs btn-ghost" onClick={() => navigate('/trade')}>
                            <span className="iconify" data-icon="heroicons:shopping-cart" data-width="16"></span>
                          </button>
                        </div>
                      </td>
                    </tr>
                    {expandedRows.has(position.id) && (
                      <tr>
                        <td colSpan={7}>
                          <div className="p-4 bg-base-200">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                              <div>
                                <p className="text-sm text-base-content/60">市值</p>
                                <p className="font-mono">¥{formatNumber(position.marketValue)}</p>
                              </div>
                              <div>
                                <p className="text-sm text-base-content/60">持仓占比</p>
                                <p className="font-mono">{position.ratio}%</p>
                              </div>
                              <div>
                                <p className="text-sm text-base-content/60">今日涨跌</p>
                                <p className={`font-mono ${getPLClass(position.todayChange)}`}>
                                  {position.todayChange >= 0 ? '+' : ''}{position.todayChange}%
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-base-content/60">买入日期</p>
                                <p className="font-mono">{position.buyDate}</p>
                              </div>
                            </div>
                            <div className="flex gap-2 justify-end">
                              <button className="btn btn-sm btn-outline" onClick={() => navigate('/trade')}>
                                买入
                              </button>
                              <button className="btn btn-sm btn-outline btn-error" onClick={() => navigate('/trade')}>
                                卖出
                              </button>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        {/* 历史盈亏 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">历史盈亏</h2>
            <div className="tabs tabs-boxed">
              {(['day', 'week', 'month', 'year'] as const).map((period) => (
                <button
                  key={period}
                  className={`tab ${plPeriod === period ? 'tab-active' : ''}`}
                  onClick={() => setPlPeriod(period)}
                >
                  {{ day: '1天', week: '1周', month: '1月', year: '1年' }[period]}
                </button>
              ))}
            </div>
          </div>
          
          <div className="card bg-base-100 border border-base-200 shadow-sm">
            <div className="card-body p-6">
              <div className="flex items-center gap-8 mb-6">
                <div>
                  <p className="text-sm text-base-content/60 mb-1">当前收益</p>
                  <p className={`text-xl font-bold ${getPLClass(totalFloatPL)}`}>
                    {totalFloatPL >= 0 ? '+' : ''}¥{formatNumber(totalFloatPL)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-base-content/60 mb-1">当前收益率</p>
                  <p className={`text-xl font-bold ${getPLClass(4.26)}`}>+4.26%</p>
                </div>
              </div>
              <div className="w-full h-64 bg-base-200 rounded flex items-center justify-center">
                <div className="text-center">
                  <span className="iconify text-base-content/30" data-icon="heroicons:chart-bar" data-width="64"></span>
                  <p className="text-base-content/50 mt-2">历史盈亏图表（待集成）</p>
                  <p className="text-sm text-base-content/30 mt-1">时间范围: {plPeriod}</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm text-base-content/60 mt-4">
                <span>2025-06-19</span>
                <span>2025-06-26</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* 交易明细 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">交易明细</h2>
            <div className="flex items-center gap-3">
              <div className="join">
                <input type="date" className="input input-sm input-bordered join-item w-40" />
                <span className="join-item flex items-center px-2 bg-base-200 border-y border-base-300">
                  <span className="iconify" data-icon="heroicons:minus" data-width="16"></span>
                </span>
                <input type="date" className="input input-sm input-bordered join-item w-40" />
              </div>
              <select 
                className="select select-sm select-bordered"
                value={transactionType}
                onChange={(e) => setTransactionType(e.target.value)}
              >
                <option value="all">全部类型</option>
                <option value="buy">买入</option>
                <option value="sell">卖出</option>
                <option value="dividend">分红</option>
                <option value="transfer">转账</option>
              </select>
            </div>
          </div>
          
          <div className="overflow-x-auto border border-base-200 rounded-box">
            <table className="table table-zebra">
              <thead>
                <tr>
                  <th>时间</th>
                  <th>交易类型</th>
                  <th>标的</th>
                  <th className="text-right">数量</th>
                  <th className="text-right">价格</th>
                  <th className="text-right">金额</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => {
                  const typeInfo = getTransactionTypeLabel(transaction.type);
                  return (
                    <tr key={transaction.id} className="hover">
                      <td className="font-mono">{transaction.time}</td>
                      <td>
                        <span className={`badge ${typeInfo.className}`}>
                          {typeInfo.label}
                        </span>
                      </td>
                      <td>
                        <div>
                          <div className="font-medium">{transaction.name}</div>
                          <div className="text-sm text-base-content/60 font-mono">{transaction.symbol}</div>
                        </div>
                      </td>
                      <td className="text-right font-mono">{formatNumber(transaction.quantity)}</td>
                      <td className="text-right font-mono">¥{formatNumber(transaction.price)}</td>
                      <td className="text-right font-mono">¥{formatNumber(transaction.amount)}</td>
                      <td>
                        <span className="badge badge-outline">{transaction.status}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Custom Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .stat-value {
          animation: fadeInUp 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AccountOverviewPage;

/**
 * 市场行情总览页面
 * 
 * 功能：
 * - 市场切换Tab（A股/港股/美股/基金）
 * - 市场概况卡片（4个统计数据）
 * - 行业板块热力图
 * - 实时行情表格（带筛选、排序、导出）
 * - 涨跌榜单
 * - 资金流向
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPriceChangeColor, getPriceChangeBgColor } from '@/utils/format';

// 市场类型
type MarketType = 'a-share' | 'hk-share' | 'us-share' | 'fund';

// 统计数据
interface MarketSummary {
  riseCount: number;
  risePercent: number;
  riseChange: number;
  fallCount: number;
  fallPercent: number;
  fallChange: number;
  volume: string;
  volumeChange: number;
  indexValue: number;
  indexChange: number;
  indexChangePercent: number;
}

// 行业板块
interface Sector {
  name: string;
  changePercent: number;
  fundFlow: number;
}

// 股票数据
interface Stock {
  code: string;
  name: string;
  price: number;
  changePercent: number;
  change: number;
  volume: number;
  amount: number;
}

const MarketOverviewPage = () => {
  const navigate = useNavigate();
  
  // 当前市场
  const [currentMarket, setCurrentMarket] = useState<MarketType>('a-share');
  
  // 市场概况
  const [marketSummary] = useState<MarketSummary>({
    riseCount: 1824,
    risePercent: 56,
    riseChange: 87,
    fallCount: 1408,
    fallPercent: 43,
    fallChange: -92,
    volume: '7,652.4亿',
    volumeChange: 3.8,
    indexValue: 3147.52,
    indexChange: 38.62,
    indexChangePercent: 1.24
  });
  
  // 行业板块数据
  const [sectors] = useState<Sector[]>([
    { name: '医药生物', changePercent: 3.24, fundFlow: 42.8 },
    { name: '电子元器件', changePercent: 2.86, fundFlow: 36.2 },
    { name: '计算机', changePercent: 2.72, fundFlow: 28.5 },
    { name: '电力设备', changePercent: 1.95, fundFlow: 17.3 },
    { name: '通信', changePercent: 1.48, fundFlow: 14.2 },
    { name: '机械设备', changePercent: 0.32, fundFlow: 5.6 },
    { name: '汽车', changePercent: 0.18, fundFlow: 3.2 },
    { name: '建筑材料', changePercent: -0.64, fundFlow: -7.5 },
    { name: '房地产', changePercent: -1.86, fundFlow: -14.8 },
    { name: '银行', changePercent: -2.34, fundFlow: -22.6 }
  ]);
  
  // 股票数据
  const [stocks] = useState<Stock[]>([
    { code: '600519', name: '贵州茅台', price: 1786.00, changePercent: 2.74, change: 47.65, volume: 42.83, amount: 765295.62 },
    { code: '000858', name: '五粮液', price: 195.43, changePercent: 1.86, change: 3.57, volume: 146.92, amount: 286758.45 },
    { code: '601318', name: '中国平安', price: 42.75, changePercent: -1.45, change: -0.63, volume: 694.21, amount: 296775.34 },
    { code: '600036', name: '招商银行', price: 36.27, changePercent: -2.05, change: -0.76, volume: 528.46, amount: 191671.42 },
    { code: '300750', name: '宁德时代', price: 186.82, changePercent: 3.24, change: 5.87, volume: 258.34, amount: 482642.76 },
    { code: '601857', name: '中国石油', price: 7.84, changePercent: -0.38, change: -0.03, volume: 364.56, amount: 28581.50 }
  ]);
  
  // 筛选面板显示状态
  const [showFilter, setShowFilter] = useState(false);
  
  // 市场切换
  const handleMarketChange = (market: MarketType) => {
    setCurrentMarket(market);
    // TODO: 加载对应市场数据
  };
  
  // 格式化数字
  const formatNumber = (value: number): string => {
    return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  
  // 使用统一的涨跌配色函数（中国股市：涨红跌绿）
  const getChangeClass = (value: number): string => {
    return getPriceChangeColor(value);
  };
  
  // 根据涨跌幅获取热力图颜色深度（中国股市：涨红跌绿）
  const getHeatmapColor = (changePercent: number): string => {
    if (changePercent >= 3) return 'bg-error/50';    // 大涨 = 深红
    if (changePercent >= 2) return 'bg-error/40';    // 中涨 = 中红
    if (changePercent >= 1) return 'bg-error/30';    // 小涨 = 浅红
    if (changePercent > 0) return 'bg-error/20';     // 微涨 = 淡红
    if (changePercent === 0) return 'bg-base-200';   // 平盘 = 灰色
    if (changePercent > -1) return 'bg-success/10';  // 微跌 = 淡绿
    if (changePercent > -2) return 'bg-success/30';  // 小跌 = 浅绿
    return 'bg-success/50';                          // 大跌 = 深绿
  };
  
  // 市场名称映射
  const marketNames = {
    'a-share': 'A股市场',
    'hk-share': '港股市场',
    'us-share': '美股市场',
    'fund': '基金市场'
  };
  
  return (
    <div className="flex-1 overflow-y-auto p-6">
      {/* 市场切换Tab */}
      <div className="mb-6">
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body p-4">
            <div className="tabs tabs-boxed market-tabs bg-base-200">
              {(Object.keys(marketNames) as MarketType[]).map((market) => (
                <button
                  key={market}
                  className={`tab ${currentMarket === market ? 'tab-active' : ''}`}
                  onClick={() => handleMarketChange(market)}
                >
                  {marketNames[market]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* 市场概况卡片 */}
      <div className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 涨家数 */}
          <div className="card bg-base-100 shadow-sm summary-card">
            <div className="card-body p-4">
              <h3 className="text-sm text-base-content/70">涨家数</h3>
              <div className="flex items-end justify-between mt-2">
                <div className="text-2xl font-bold text-error font-mono">
                  {marketSummary.riseCount.toLocaleString()}
                </div>
                <div className="flex items-center text-error">
                  <span className="iconify mr-1" data-icon="heroicons:arrow-up" data-width="16"></span>
                  <span className="text-sm font-mono">{marketSummary.risePercent}%</span>
                </div>
              </div>
              <div className="mt-2 text-xs text-base-content/50">
                较前一交易日增加 {marketSummary.riseChange} 家
              </div>
            </div>
          </div>
          
          {/* 跌家数 */}
          <div className="card bg-base-100 shadow-sm summary-card">
            <div className="card-body p-4">
              <h3 className="text-sm text-base-content/70">跌家数</h3>
              <div className="flex items-end justify-between mt-2">
                <div className="text-2xl font-bold text-error font-mono">
                  {marketSummary.fallCount.toLocaleString()}
                </div>
                <div className="flex items-center text-error">
                  <span className="iconify mr-1" data-icon="heroicons:arrow-down" data-width="16"></span>
                  <span className="text-sm font-mono">{marketSummary.fallPercent}%</span>
                </div>
              </div>
              <div className="mt-2 text-xs text-base-content/50">
                较前一交易日减少 {Math.abs(marketSummary.fallChange)} 家
              </div>
            </div>
          </div>
          
          {/* 净成交额 */}
          <div className="card bg-base-100 shadow-sm summary-card">
            <div className="card-body p-4">
              <h3 className="text-sm text-base-content/70">净成交额</h3>
              <div className="flex items-end justify-between mt-2">
                <div className="text-2xl font-bold font-mono">{marketSummary.volume}</div>
                <div className={`flex items-center ${getChangeClass(marketSummary.volumeChange)}`}>
                  <span 
                    className="iconify mr-1" 
                    data-icon={marketSummary.volumeChange >= 0 ? 'heroicons:arrow-up' : 'heroicons:arrow-down'}
                    data-width="16"
                  ></span>
                  <span className="text-sm font-mono">{marketSummary.volumeChange}%</span>
                </div>
              </div>
              <div className="mt-2 text-xs text-base-content/50">
                较前一交易日增加 282.6亿
              </div>
            </div>
          </div>
          
          {/* 上证指数 */}
          <div 
            className="card bg-base-100 shadow-sm summary-card cursor-pointer"
            onClick={() => navigate('/market/SH000001')}
          >
            <div className="card-body p-4">
              <h3 className="text-sm text-base-content/70 flex items-center">
                上证指数
                <span className="iconify ml-1" data-icon="heroicons:information-circle" data-width="16"></span>
              </h3>
              <div className="flex items-end justify-between mt-2">
                <div className="text-2xl font-bold font-mono">{formatNumber(marketSummary.indexValue)}</div>
                <div className={`flex items-center ${getChangeClass(marketSummary.indexChangePercent)}`}>
                  <span 
                    className="iconify mr-1" 
                    data-icon={marketSummary.indexChangePercent >= 0 ? 'heroicons:arrow-up' : 'heroicons:arrow-down'}
                    data-width="16"
                  ></span>
                  <span className="text-sm font-mono">{marketSummary.indexChangePercent}%</span>
                </div>
              </div>
              <div className="mt-2 text-xs text-base-content/50">
                较前一交易日 +{marketSummary.indexChange} 点
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 行业板块热力图 */}
      <div className="mb-6">
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body p-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="card-title text-lg">行业板块热力图</h2>
              <div className="flex items-center gap-2">
                <span className="text-sm text-base-content/70">颜色表示: </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-error/20 rounded-sm"></div>
                    <span className="text-xs ml-1">下跌</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-error/50 rounded-sm"></div>
                    <span className="text-xs ml-1">大跌</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-success/20 rounded-sm"></div>
                    <span className="text-xs ml-1">上涨</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-success/50 rounded-sm"></div>
                    <span className="text-xs ml-1">大涨</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2">
              {sectors.map((sector) => (
                <div
                  key={sector.name}
                  className={`heatmap-cell ${getHeatmapColor(sector.changePercent)} rounded p-3 cursor-pointer shadow-sm`}
                  onClick={() => navigate(`/market/sector/${sector.name}`)}
                >
                  <div className="text-sm font-medium mb-1">{sector.name}</div>
                  <div className={`text-lg font-bold font-mono ${getChangeClass(sector.changePercent)}`}>
                    {sector.changePercent >= 0 ? '+' : ''}{sector.changePercent}%
                  </div>
                  <div className="text-xs text-base-content/70">
                    {sector.fundFlow >= 0 ? '流入' : '流出'}: {Math.abs(sector.fundFlow)}亿
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* 实时行情表格 */}
      <div className="mb-6">
        <div className="card bg-base-100 shadow-sm overflow-hidden">
          <div className="card-body p-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
              <h2 className="card-title text-lg">实时行情</h2>
              <div className="flex items-center gap-2 flex-wrap">
                <button 
                  className="btn btn-sm btn-primary btn-outline"
                  onClick={() => setShowFilter(!showFilter)}
                >
                  <span className="iconify" data-icon="heroicons:funnel" data-width="16"></span>
                  <span>筛选</span>
                </button>
                <div className="dropdown dropdown-end">
                  <button tabIndex={0} className="btn btn-sm btn-ghost">
                    <span className="iconify" data-icon="heroicons:adjustments-vertical" data-width="16"></span>
                    <span>列设置</span>
                  </button>
                  <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
                    <li>
                      <label className="label cursor-pointer justify-between">
                        <span>代码</span>
                        <input type="checkbox" defaultChecked className="checkbox checkbox-sm checkbox-primary" />
                      </label>
                    </li>
                    <li>
                      <label className="label cursor-pointer justify-between">
                        <span>名称</span>
                        <input type="checkbox" defaultChecked className="checkbox checkbox-sm checkbox-primary" />
                      </label>
                    </li>
                    <li>
                      <label className="label cursor-pointer justify-between">
                        <span>最新价</span>
                        <input type="checkbox" defaultChecked className="checkbox checkbox-sm checkbox-primary" />
                      </label>
                    </li>
                  </ul>
                </div>
                <div className="dropdown dropdown-end">
                  <button tabIndex={0} className="btn btn-sm btn-ghost">
                    <span className="iconify" data-icon="heroicons:arrow-down" data-width="16"></span>
                    <span>导出</span>
                  </button>
                  <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
                    <li><a>导出为Excel</a></li>
                    <li><a>导出为CSV</a></li>
                  </ul>
                </div>
              </div>
            </div>
            
            {/* 筛选面板 */}
            {showFilter && (
              <div className="bg-base-200 p-4 rounded-box mb-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">行业板块</span>
                    </label>
                    <select className="select select-bordered select-sm w-full">
                      <option>全部</option>
                      <option>银行</option>
                      <option>医药生物</option>
                      <option>计算机</option>
                    </select>
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">涨跌幅区间</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <input type="number" placeholder="最小值" className="input input-bordered input-sm w-full" />
                      <span>至</span>
                      <input type="number" placeholder="最大值" className="input input-bordered input-sm w-full" />
                      <span className="text-xs">%</span>
                    </div>
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">成交量(万手)</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <input type="number" placeholder="最小值" className="input input-bordered input-sm w-full" />
                      <span>至</span>
                      <input type="number" placeholder="最大值" className="input input-bordered input-sm w-full" />
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-end mt-4 gap-2">
                  <button className="btn btn-sm btn-ghost">重置</button>
                  <button className="btn btn-sm btn-primary">应用筛选</button>
                </div>
              </div>
            )}
            
            {/* 表格 */}
            <div className="overflow-x-auto">
              <table className="table table-sm market-table">
                <thead>
                  <tr>
                    <th className="cursor-pointer hover:bg-base-200">
                      <div className="flex items-center gap-1">
                        <span>代码</span>
                        <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                      </div>
                    </th>
                    <th className="cursor-pointer hover:bg-base-200">
                      <div className="flex items-center gap-1">
                        <span>名称</span>
                        <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                      </div>
                    </th>
                    <th className="cursor-pointer hover:bg-base-200 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <span>最新价</span>
                        <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                      </div>
                    </th>
                    <th className="cursor-pointer hover:bg-base-200 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <span>涨跌幅</span>
                        <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                      </div>
                    </th>
                    <th className="cursor-pointer hover:bg-base-200 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <span>涨跌额</span>
                        <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                      </div>
                    </th>
                    <th className="cursor-pointer hover:bg-base-200 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <span>成交量(万手)</span>
                        <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                      </div>
                    </th>
                    <th className="cursor-pointer hover:bg-base-200 text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <span>成交额(万元)</span>
                        <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stocks.map((stock) => (
                    <tr 
                      key={stock.code}
                      className="hover cursor-pointer"
                      onClick={() => navigate(`/market/${stock.code}`)}
                    >
                      <td><span className="font-mono">{stock.code}</span></td>
                      <td><span>{stock.name}</span></td>
                      <td className="text-right font-mono">{formatNumber(stock.price)}</td>
                      <td className={`text-right font-mono ${getChangeClass(stock.changePercent)}`}>
                        {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent}%
                      </td>
                      <td className={`text-right font-mono ${getChangeClass(stock.change)}`}>
                        {stock.change >= 0 ? '+' : ''}{formatNumber(stock.change)}
                      </td>
                      <td className="text-right font-mono">{formatNumber(stock.volume)}</td>
                      <td className="text-right font-mono">{formatNumber(stock.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* 分页 */}
            <div className="flex justify-between items-center mt-4">
              <div className="text-sm text-base-content/70">
                显示 1-{stocks.length} 条，共 {stocks.length} 条
              </div>
              <div className="join">
                <button className="join-item btn btn-sm">«</button>
                <button className="join-item btn btn-sm btn-active">1</button>
                <button className="join-item btn btn-sm">2</button>
                <button className="join-item btn btn-sm">3</button>
                <button className="join-item btn btn-sm">»</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Custom Styles */}
      <style>{`
        .summary-card {
          transition: all 0.15s ease-in-out;
        }
        
        .summary-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .market-table th {
          white-space: nowrap;
          font-weight: 500;
        }
        
        .market-table tbody tr {
          transition: background-color 0.15s ease-in-out;
        }
        
        .market-table tbody tr:hover {
          background-color: var(--color-base-200);
        }
        
        .heatmap-cell {
          transition: transform 0.15s ease-in-out;
        }
        
        .heatmap-cell:hover {
          transform: scale(1.05);
          z-index: 2;
        }
        
        .market-tabs .tab {
          font-weight: 500;
        }
        
        .market-tabs .tab-active {
          position: relative;
        }
        
        .market-tabs .tab-active::after {
          content: "";
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2px;
          background-color: var(--color-primary);
        }
      `}</style>
    </div>
  );
};

export default MarketOverviewPage;

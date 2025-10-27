/**
 * 仪表盘/主界面页面
 * 
 * 功能：
 * - 账户概览卡片（4个统计卡片）
 * - 大盘指数图表区域（3个主要指数）
 * - 自选股实时表格
 * - 最新资讯列表
 * - 底部行情走马灯
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPriceChangeColor } from '@/utils/format';

// 模拟数据类型
interface AccountSummary {
  totalAssets: number;
  availableFunds: number;
  positionValue: number;
  todayProfit: number;
  todayProfitPercent: number;
  totalProfitPercent: number;
  positionCount: number;
}

interface MarketIndex {
  name: string;
  code: string;
  value: number;
  change: number;
  changePercent: number;
  chartUrl: string;
}

interface WatchlistStock {
  code: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
}

interface NewsItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  source: string;
  time: string;
}

interface TickerItem {
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

const DashboardPage = () => {
  const navigate = useNavigate();
  
  // 账户数据
  const [accountSummary] = useState<AccountSummary>({
    totalAssets: 1285621.43,
    availableFunds: 342871.25,
    positionValue: 942750.18,
    todayProfit: 15742.36,
    todayProfitPercent: 1.69,
    totalProfitPercent: 2.37,
    positionCount: 16
  });
  
  // 大盘指数数据
  const [marketIndices] = useState<MarketIndex[]>([
    { name: '上证指数', code: 'SH000001', value: 3521.63, change: 28.64, changePercent: 0.82, chartUrl: 'placehold.co/600x240.png?text=Shanghai+Index' },
    { name: '深证成指', code: 'SZ399001', value: 11746.24, change: -16.32, changePercent: -0.14, chartUrl: 'placehold.co/600x240.png?text=Shenzhen+Index' },
    { name: '创业板指', code: 'SZ399006', value: 2342.87, change: 7.25, changePercent: 0.31, chartUrl: 'placehold.co/600x240.png?text=ChiNext+Index' }
  ]);
  
  // 自选股数据
  const [watchlist] = useState<WatchlistStock[]>([
    { code: '600519', name: '贵州茅台', price: 1742.50, change: 23.50, changePercent: 1.37, volume: 45623 },
    { code: '00700', name: '腾讯控股', price: 342.80, change: -5.20, changePercent: -1.49, volume: 87234 },
    { code: '300750', name: '宁德时代', price: 208.64, change: 4.75, changePercent: 2.33, volume: 32568 },
    { code: '601318', name: '中国平安', price: 42.82, change: 0.42, changePercent: 0.99, volume: 156723 },
    { code: '09988', name: '阿里巴巴', price: 86.35, change: 1.35, changePercent: 1.59, volume: 94257 }
  ]);
  
  // 新闻数据
  const [newsList] = useState<NewsItem[]>([
    {
      id: '1',
      category: '财经要闻',
      title: '央行发布2025年货币政策执行报告，重点强调稳增长与通胀平衡',
      summary: '央行公布的最新货币政策执行报告显示，二季度国内经济延续稳步恢复态势，货币政策将继续发挥总量和结构双重功能，保持流动性合理充裕...',
      source: '央行官网',
      time: '1小时前'
    },
    {
      id: '2',
      category: '公司研报',
      title: '【研报】光伏行业供应链价格持续走低，三季度或迎来反弹',
      summary: '多家券商发布光伏行业深度研报，指出随着海外光伏需求复苏，组件价格已企稳，硅料价格触底，产业链价格有望随需求回暖迎来上涨通道...',
      source: '中金研究',
      time: '2小时前'
    },
    {
      id: '3',
      category: '行业分析',
      title: '半导体行业景气度显著回升，AI芯片需求成为增长新引擎',
      summary: '全球半导体行业正步入新一轮上行周期，全球半导体设备出货量连续5个月同比正增长，预计2025年行业收入同比增长约15%，AI芯片持续供不应求...',
      source: '国泰君安',
      time: '3小时前'
    },
    {
      id: '4',
      category: '投资策略',
      title: '港股估值处历史低位，多项政策加持下配置价值凸显',
      summary: '恒生指数当前估值处于历史底部区域，在政策利好与业绩回暖双重因素推动下，港股市场配置性价比提升。建议关注互联网龙头、新能源汽车及金融板块...',
      source: '华泰证券',
      time: '昨天'
    }
  ]);
  
  // 行情走马灯数据
  const [tickerItems] = useState<TickerItem[]>([
    { name: '上证指数', value: 3521.63, change: 28.64, changePercent: 0.82 },
    { name: '深证成指', value: 11746.24, change: -16.32, changePercent: -0.14 },
    { name: '创业板指', value: 2342.87, change: 7.25, changePercent: 0.31 },
    { name: '贵州茅台', value: 1742.50, change: 23.50, changePercent: 1.37 },
    { name: '腾讯控股', value: 342.80, change: -5.20, changePercent: -1.49 },
    { name: '宁德时代', value: 208.64, change: 4.75, changePercent: 2.33 },
    { name: '中国平安', value: 42.82, change: 0.42, changePercent: 0.99 }
  ]);
  
  // 走马灯状态
  const [showTicker, setShowTicker] = useState(true);
  const [tickerPaused, setTickerPaused] = useState(false);
  
  // 图表时间范围
  const [chartRange, setChartRange] = useState<'1d' | '1w' | '1m'>('1d');
  
  // 格式化货币
  const formatCurrency = (value: number): string => {
    return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  
  // 格式化数字
  const formatNumber = (value: number): string => {
    return value.toLocaleString('zh-CN');
  };
  
  // 获取涨跌颜色类名
  // 使用统一的涨跌配色函数（中国股市：涨红跌绿）
  const getChangeClass = (value: number): string => {
    return getPriceChangeColor(value);
  };
  
  // 刷新数据
  const handleRefresh = () => {
    // TODO: 实际刷新数据
    console.log('刷新数据');
  };
  
  return (
    <div className="flex-1 overflow-y-auto relative pb-20">
      {/* 账户概览卡片 */}
      <div className="p-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-medium">账户概览</h2>
            <div className="flex items-center gap-2">
              <button className="btn btn-sm btn-ghost" onClick={handleRefresh}>
                <span className="iconify" data-icon="heroicons:arrow-path" data-width="18"></span>
                <span>刷新数据</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 总资产 */}
            <div 
              className="card card-dashboard bg-base-100 shadow-sm hover:shadow cursor-pointer"
              onClick={() => navigate('/account')}
            >
              <div className="card-body p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-normal text-base-content/70">总资产</h3>
                  <span className="iconify text-primary" data-icon="heroicons:banknotes" data-width="20"></span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-medium">¥</span>
                  <span className="text-2xl font-medium font-mono">{formatCurrency(accountSummary.totalAssets)}</span>
                </div>
                <div className="flex items-center text-sm mt-2">
                  <span className={`${getChangeClass(accountSummary.totalProfitPercent)} font-medium mr-2`}>
                    +{accountSummary.totalProfitPercent}%
                  </span>
                  <span className="text-base-content/50">较昨日</span>
                </div>
              </div>
            </div>
            
            {/* 可用资金 */}
            <div 
              className="card card-dashboard bg-base-100 shadow-sm hover:shadow cursor-pointer"
              onClick={() => navigate('/account')}
            >
              <div className="card-body p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-normal text-base-content/70">可用资金</h3>
                  <span className="iconify text-secondary" data-icon="heroicons:currency-yen" data-width="20"></span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-medium">¥</span>
                  <span className="text-2xl font-medium font-mono">{formatCurrency(accountSummary.availableFunds)}</span>
                </div>
                <div className="flex items-center text-sm mt-2">
                  <span className="text-base-content/50">可买入约 ¥</span>
                  <span className="font-mono text-base-content/50">{formatNumber(accountSummary.availableFunds * 3)}</span>
                </div>
              </div>
            </div>
            
            {/* 持仓市值 */}
            <div 
              className="card card-dashboard bg-base-100 shadow-sm hover:shadow cursor-pointer"
              onClick={() => navigate('/account')}
            >
              <div className="card-body p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-normal text-base-content/70">持仓市值</h3>
                  <span className="iconify text-accent" data-icon="heroicons:chart-pie" data-width="20"></span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-medium">¥</span>
                  <span className="text-2xl font-medium font-mono">{formatCurrency(accountSummary.positionValue)}</span>
                </div>
                <div className="flex items-center text-sm mt-2">
                  <span className="text-base-content/50">共</span>
                  <span className="font-mono text-base-content/50 mx-1">{accountSummary.positionCount}</span>
                  <span className="text-base-content/50">支股票</span>
                </div>
              </div>
            </div>
            
            {/* 今日盈亏 */}
            <div 
              className="card card-dashboard bg-base-100 shadow-sm hover:shadow cursor-pointer"
              onClick={() => navigate('/account')}
            >
              <div className="card-body p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-normal text-base-content/70">今日盈亏</h3>
                  <span className={`iconify ${getPriceChangeColor(accountSummary.todayProfit)}`} data-icon="heroicons:arrow-trending-up" data-width="20"></span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className={`text-2xl font-medium ${getChangeClass(accountSummary.todayProfit)}`}>¥</span>
                  <span className={`text-2xl font-medium font-mono ${getChangeClass(accountSummary.todayProfit)}`}>
                    +{formatCurrency(accountSummary.todayProfit)}
                  </span>
                </div>
                <div className="flex items-center text-sm mt-2">
                  <span className={`${getChangeClass(accountSummary.todayProfitPercent)} font-medium mr-2`}>
                    +{accountSummary.todayProfitPercent}%
                  </span>
                  <span className="text-base-content/50">较昨日收盘</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 大盘指数图表 */}
      <div className="px-8 pb-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-medium">大盘指数</h2>
            <div className="flex items-center gap-2">
              <div className="tabs tabs-boxed chart-tabs bg-base-200">
                <button 
                  className={`tab ${chartRange === '1d' ? 'tab-active' : ''}`}
                  onClick={() => setChartRange('1d')}
                >
                  1天
                </button>
                <button 
                  className={`tab ${chartRange === '1w' ? 'tab-active' : ''}`}
                  onClick={() => setChartRange('1w')}
                >
                  1周
                </button>
                <button 
                  className={`tab ${chartRange === '1m' ? 'tab-active' : ''}`}
                  onClick={() => setChartRange('1m')}
                >
                  1月
                </button>
              </div>
            </div>
          </div>
          
          <div className="market-index-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketIndices.map((index) => (
              <div 
                key={index.code}
                className="card bg-base-100 shadow-sm hover:shadow cursor-pointer"
                onClick={() => navigate('/market')}
              >
                <div className="card-body p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                      <h3 className="font-medium">{index.name}</h3>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="text-lg font-medium font-mono">{formatNumber(index.value)}</span>
                        <span className={`text-sm font-medium font-mono ${getChangeClass(index.change)}`}>
                          {index.change >= 0 ? '+' : ''}{formatNumber(index.change)} ({index.changePercent >= 0 ? '+' : ''}{index.changePercent}%)
                        </span>
                      </div>
                    </div>
                    <span className="badge bg-base-200">A股</span>
                  </div>
                  <div className="h-40">
                    <img 
                      src={`https://${index.chartUrl}`}
                      alt={`${index.name}走势图`}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* 自选股 */}
      <div className="px-8 pb-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-medium">自选股</h2>
            <div className="flex items-center gap-4">
              <div className="join">
                <input 
                  type="text" 
                  placeholder="搜索代码/名称" 
                  className="input input-sm input-bordered join-item w-48"
                />
                <button className="btn btn-sm join-item">
                  <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="16"></span>
                </button>
              </div>
              <button className="btn btn-sm btn-primary">
                <span className="iconify" data-icon="heroicons:plus" data-width="16"></span>
                <span>添加</span>
              </button>
            </div>
          </div>
          
          <div className="overflow-x-auto border border-base-300 rounded-lg">
            <table className="table table-zebra custom-table">
              <thead>
                <tr>
                  <th>代码</th>
                  <th>名称</th>
                  <th className="text-right">最新价</th>
                  <th className="text-right">涨跌额</th>
                  <th className="text-right">涨跌幅</th>
                  <th className="text-right">成交量(手)</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {watchlist.map((stock) => (
                  <tr 
                    key={stock.code}
                    className="watchlist-row hover cursor-pointer"
                    onClick={() => navigate(`/market/${stock.code}`)}
                  >
                    <td>
                      <div className="font-mono font-medium">{stock.code}</div>
                    </td>
                    <td>
                      <div className="font-medium">{stock.name}</div>
                    </td>
                    <td className="text-right">
                      <div className="font-mono font-medium">{formatNumber(stock.price)}</div>
                    </td>
                    <td className="text-right">
                      <div className={`font-mono font-medium ${getChangeClass(stock.change)}`}>
                        {stock.change >= 0 ? '+' : ''}{formatNumber(stock.change)}
                      </div>
                    </td>
                    <td className="text-right">
                      <div className={`font-mono font-medium ${getChangeClass(stock.changePercent)}`}>
                        {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent}%
                      </div>
                    </td>
                    <td className="text-right">
                      <div className="font-mono">{formatNumber(stock.volume)}</div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1 justify-end" onClick={(e) => e.stopPropagation()}>
                        <button 
                          className="btn btn-xs btn-success"
                          onClick={() => navigate('/trade')}
                        >
                          买入
                        </button>
                        <button 
                          className="btn btn-xs btn-error"
                          onClick={() => navigate('/trade')}
                        >
                          卖出
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="text-sm text-base-content/70">显示 1-{watchlist.length} 条，共 {watchlist.length} 条</div>
          </div>
        </div>
      </div>
      
      {/* 最新资讯 */}
      <div className="px-8 pb-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-medium">最新资讯</h2>
            <button 
              className="text-primary flex items-center gap-1"
              onClick={() => navigate('/news')}
            >
              <span>查看更多</span>
              <span className="iconify" data-icon="heroicons:arrow-long-right" data-width="16"></span>
            </button>
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            {newsList.map((news) => (
              <div 
                key={news.id}
                className="news-item p-4 rounded-lg bg-base-100 cursor-pointer"
                onClick={() => navigate(`/news/${news.id}`)}
              >
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="news-tag bg-base-300 px-2 py-1 rounded text-xs">{news.category}</span>
                    <span className="text-sm text-base-content/60">{news.time}</span>
                  </div>
                  <h3 className="text-lg font-medium news-title mb-2">{news.title}</h3>
                  <p className="text-base-content/70 text-sm">{news.summary}</p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-base-content/60">
                    <span>来源：{news.source}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* 底部行情走马灯 */}
      {showTicker && (
        <div className="fixed bottom-0 left-0 right-0 z-40 market-ticker-dock">
          <div className="bg-base-100 border-t border-base-300 shadow-lg p-2">
            <div className="flex items-center px-4 py-1">
              <div className="flex items-center gap-2 pr-4 border-r border-base-300">
                <button 
                  className="btn btn-sm btn-ghost"
                  onClick={() => setTickerPaused(!tickerPaused)}
                >
                  <span 
                    className="iconify" 
                    data-icon={tickerPaused ? 'heroicons:play' : 'heroicons:pause'}
                    data-width="16"
                  ></span>
                </button>
              </div>
              
              <div className="flex-1 overflow-hidden relative">
                <div className={`flex items-center gap-8 ${!tickerPaused ? 'animate-marquee' : ''}`}>
                  {tickerItems.map((item, index) => (
                    <div 
                      key={index}
                      className="ticker-item flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-base-200 cursor-pointer"
                      onClick={() => navigate('/market')}
                    >
                      <div className="text-sm font-medium">{item.name}</div>
                      <div className="font-mono font-medium">{formatNumber(item.value)}</div>
                      <div className={`font-mono text-sm font-medium ${getChangeClass(item.change)}`}>
                        {item.change >= 0 ? '+' : ''}{formatNumber(item.change)}
                      </div>
                      <div className={`font-mono text-sm font-medium ${getChangeClass(item.changePercent)}`}>
                        {item.changePercent >= 0 ? '+' : ''}{item.changePercent}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-2 pl-4 border-l border-base-300">
                <button 
                  className="btn btn-sm btn-ghost"
                  onClick={() => setShowTicker(false)}
                >
                  <span className="iconify" data-icon="heroicons:x-mark" data-width="16"></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Custom Styles */}
      <style>{`
        .card-dashboard {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .card-dashboard:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .news-item {
          transition: background-color 0.15s ease;
        }
        
        .news-item:hover {
          background-color: var(--color-base-300);
        }
        
        .news-title {
          transition: text-decoration 0.2s ease;
        }
        
        .news-item:hover .news-title {
          text-decoration: underline;
        }
        
        .market-ticker-dock {
          animation: fadeInUp 0.3s ease-out;
        }
        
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
        
        .ticker-item {
          transition: opacity 0.3s ease, transform 0.3s ease;
          white-space: nowrap;
        }
        
        .ticker-item:hover {
          transform: translateY(-2px);
        }
        
        .chart-tabs .tab.tab-active {
          animation: tabActive 0.2s ease-out;
        }
        
        @keyframes tabActive {
          0% { transform: scale(0.95); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        
        .watchlist-row {
          transition: background-color 0.15s ease;
        }
        
        .watchlist-row:hover {
          background-color: var(--color-base-300);
        }
        
        .custom-table th {
          background-color: var(--color-base-200);
          font-weight: 500;
        }
        
        .news-tag {
          display: inline-block;
          font-size: 12px;
          font-weight: 500;
        }
        
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default DashboardPage;

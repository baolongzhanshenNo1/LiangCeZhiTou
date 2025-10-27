/**
 * K线分析页面
 * 
 * 功能：
 * - 股票搜索和选择
 * - K线图表展示区域
 * - 多种技术指标
 * - 画线工具
 * - 时间周期切换
 * - 图表布局管理
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPriceChangeColor } from '@/utils/format';

type ChartPeriod = '1m' | '5m' | '15m' | '30m' | '1h' | '1d' | '1w' | '1M';
type ChartType = 'candle' | 'line' | 'bar';

const AnalysisPage = () => {
  const navigate = useNavigate();
  
  // 当前股票
  const [stockCode, setStockCode] = useState('SH600519');
  const [stockName] = useState('贵州茅台');
  const [stockPrice] = useState(1680.00);
  const [stockChange] = useState(2.35);
  
  // 图表设置
  const [period, setPeriod] = useState<ChartPeriod>('1d');
  const [chartType, setChartType] = useState<ChartType>('candle');
  
  // 技术指标
  const [indicators, setIndicators] = useState({
    MA: true,
    MACD: false,
    RSI: false,
    KDJ: false,
    BOLL: false
  });
  
  // 切换指标
  const toggleIndicator = (name: keyof typeof indicators) => {
    setIndicators({ ...indicators, [name]: !indicators[name] });
  };
  
  return (
    <div className="flex-1 overflow-y-auto">
      {/* 面包屑 */}
      <div className="bg-base-200 py-2 px-8">
        <div className="text-sm breadcrumbs">
          <ul>
            <li>
              <button onClick={() => navigate('/dashboard')}>
                <span className="iconify" data-icon="heroicons:home" data-width="16"></span>
                <span>首页</span>
              </button>
            </li>
            <li>
              <span>K线分析</span>
            </li>
          </ul>
        </div>
      </div>
      
      {/* 工具栏 */}
      <div className="bg-base-100 border-b border-base-300 p-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          {/* 股票搜索 */}
          <div className="flex items-center gap-4">
            <div className="join">
              <input
                type="text"
                className="input input-bordered input-sm join-item w-48"
                placeholder="输入股票代码"
                value={stockCode}
                onChange={(e) => setStockCode(e.target.value)}
              />
              <button className="btn btn-primary btn-sm join-item">
                <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="16"></span>
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="font-bold">{stockName}</span>
              <span className="font-mono">{stockCode}</span>
              <span className={`font-mono font-bold ${getPriceChangeColor(stockChange)}`}>
                ¥{stockPrice.toFixed(2)} {stockChange >= 0 ? '+' : ''}{stockChange}%
              </span>
            </div>
          </div>
          
          {/* 图表类型 */}
          <div className="btn-group btn-group-sm">
            <button
              className={`btn ${chartType === 'candle' ? 'btn-active' : ''}`}
              onClick={() => setChartType('candle')}
            >
              K线
            </button>
            <button
              className={`btn ${chartType === 'line' ? 'btn-active' : ''}`}
              onClick={() => setChartType('line')}
            >
              分时
            </button>
            <button
              className={`btn ${chartType === 'bar' ? 'btn-active' : ''}`}
              onClick={() => setChartType('bar')}
            >
              柱状
            </button>
          </div>
          
          {/* 时间周期 */}
          <div className="btn-group btn-group-sm">
            {(['1m', '5m', '15m', '30m', '1h', '1d', '1w', '1M'] as ChartPeriod[]).map((p) => (
              <button
                key={p}
                className={`btn ${period === p ? 'btn-active' : ''}`}
                onClick={() => setPeriod(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* 主要内容 */}
      <div className="flex h-[calc(100vh-200px)]">
        {/* 图表区域 */}
        <div className="flex-1 p-4">
          <div className="card bg-base-100 shadow h-full">
            <div className="card-body p-4">
              {/* 图表占位 */}
              <div className="w-full h-full bg-base-200 rounded flex items-center justify-center">
                <div className="text-center">
                  <span className="iconify text-base-content/30" data-icon="heroicons:chart-bar-square" data-width="64"></span>
                  <p className="text-base-content/50 mt-2">K线图表（待集成 TradingView 或 ECharts）</p>
                  <p className="text-sm text-base-content/30 mt-1">
                    类型: {chartType} | 周期: {period}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* 右侧工具栏 */}
        <div className="w-80 border-l border-base-300 p-4 overflow-y-auto">
          {/* 技术指标 */}
          <div className="mb-6">
            <h3 className="font-bold mb-3">技术指标</h3>
            <div className="space-y-2">
              {Object.keys(indicators).map((key) => (
                <div key={key} className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text">{key}</span>
                    <input
                      type="checkbox"
                      className="checkbox checkbox-sm checkbox-primary"
                      checked={indicators[key as keyof typeof indicators]}
                      onChange={() => toggleIndicator(key as keyof typeof indicators)}
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          {/* 画线工具 */}
          <div className="mb-6">
            <h3 className="font-bold mb-3">画线工具</h3>
            <div className="grid grid-cols-2 gap-2">
              {['趋势线', '水平线', '矩形', '斐波那契', '文字', '箭头'].map((tool) => (
                <button key={tool} className="btn btn-sm btn-outline">
                  {tool}
                </button>
              ))}
            </div>
          </div>
          
          {/* 快捷功能 */}
          <div>
            <h3 className="font-bold mb-3">快捷功能</h3>
            <div className="space-y-2">
              <button className="btn btn-sm btn-outline w-full" onClick={() => navigate('/trade')}>
                <span className="iconify" data-icon="heroicons:shopping-cart" data-width="16"></span>
                <span>快速交易</span>
              </button>
              <button className="btn btn-sm btn-outline w-full">
                <span className="iconify" data-icon="heroicons:star" data-width="16"></span>
                <span>添加自选</span>
              </button>
              <button className="btn btn-sm btn-outline w-full">
                <span className="iconify" data-icon="heroicons:share" data-width="16"></span>
                <span>分享图表</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPage;

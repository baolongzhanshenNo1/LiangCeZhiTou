/**
 * 标的详情页面
 * 
 * 功能：
 * - 股票基本信息展示（名称、代码、价格、涨跌）
 * - K线图表区域（分时图、日K、周K、月K）
 * - 技术指标控制（均线、MACD、RSI等）
 * - 资金流向和成交量
 * - F10深度信息（公司概况、财务、股本等）
 * - 相关资讯和快捷交易
 */

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPriceChangeColor } from '@/utils/format';

// 图表类型
type ChartType = 'timeline' | 'day' | 'week' | 'month';

// 时间范围
type TimeRange = '1d' | '5d' | '1m' | '6m' | '1y' | 'all';

// 资金流向时间
type FlowTime = 'daily' | 'weekly' | 'monthly';

// F10标签页
type F10Tab = 'company-info' | 'financials' | 'shareholders' | 'dividends' | 'news' | 'institutions';

// 股票详情
interface InstrumentDetail {
  code: string;
  name: string;
  market: string;
  price: number;
  change: number;
  changePercent: number;
  open: number;
  high: number;
  low: number;
  prevClose: number;
  volume: string;
  updateTime: string;
}

// 资金流向
interface FundFlow {
  mainNetInflow: number;
  retailNetInflow: number;
  northBound: number;
  fiveDayTotal: number;
}

const InstrumentDetailPage = () => {
  const navigate = useNavigate();
  const { symbol } = useParams<{ symbol: string }>();
  
  // 股票详情
  const [instrument] = useState<InstrumentDetail>({
    code: symbol || '00700.HK',
    name: '腾讯控股',
    market: '港股',
    price: 370.80,
    change: 5.20,
    changePercent: 1.42,
    open: 368.60,
    high: 372.40,
    low: 365.20,
    prevClose: 365.60,
    volume: '12.56万',
    updateTime: '2025-06-26 15:30:00'
  });
  
  // 图表类型
  const [chartType, setChartType] = useState<ChartType>('timeline');
  
  // 时间范围
  const [timeRange, setTimeRange] = useState<TimeRange>('5d');
  
  // 资金流向时间
  const [flowTime, setFlowTime] = useState<FlowTime>('daily');
  
  // F10当前标签
  const [f10Tab, setF10Tab] = useState<F10Tab>('company-info');
  
  // 自动刷新
  const [autoRefresh, setAutoRefresh] = useState(true);
  
  // 技术指标折叠
  const [indicatorsCollapsed, setIndicatorsCollapsed] = useState(false);
  
  // 资金流向数据
  const [fundFlow] = useState<FundFlow>({
    mainNetInflow: 2.56,
    retailNetInflow: -0.78,
    northBound: 1.23,
    fiveDayTotal: 4.92
  });
  
  // 格式化数字
  const formatNumber = (value: number): string => {
    return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };
  
  // 获取涨跌颜色
  // 使用统一的涨跌配色函数（中国股市：涨红跌绿）
  const getChangeClass = (value: number): string => {
    return getPriceChangeColor(value);
  };
  
  // 添加自选
  const handleAddToFavorites = () => {
    // TODO: 实现添加自选逻辑
    alert('已添加到自选股');
  };
  
  // 刷新数据
  const handleRefresh = () => {
    // TODO: 实现刷新逻辑
    console.log('刷新数据');
  };
  
  return (
    <div className="flex-1 overflow-y-auto">
      {/* 面包屑导航 */}
      <div className="bg-base-200 py-2 px-8">
        <div className="text-sm breadcrumbs">
          <ul>
            <li>
              <button onClick={() => navigate('/market')} className="flex items-center gap-1">
                <span className="iconify" data-icon="heroicons:home" data-width="16"></span>
                <span>行情</span>
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/market')}>市场行情总览</button>
            </li>
            <li>标的详情</li>
          </ul>
        </div>
      </div>
      
      {/* 股票基本信息 */}
      <div className="bg-base-100 py-6 px-8 border-b border-base-300">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{instrument.name}</h1>
              <span className="text-xl font-mono font-medium">{instrument.code}</span>
              <div className="badge badge-secondary">{instrument.market}</div>
            </div>
            
            <div className="mt-4 flex items-end gap-4">
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-bold font-mono ${getChangeClass(instrument.change)}`}>
                  {formatNumber(instrument.price)}
                </span>
                <span className={`text-lg font-mono ${getChangeClass(instrument.change)}`}>
                  {instrument.change >= 0 ? '+' : ''}{formatNumber(instrument.change)}
                </span>
                <span className={`text-lg font-mono ${getChangeClass(instrument.changePercent)}`}>
                  ({instrument.changePercent >= 0 ? '+' : ''}{instrument.changePercent}%)
                </span>
              </div>
              
              <div className="text-sm text-base-content/70">
                更新于: {instrument.updateTime}
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button className="btn btn-outline btn-primary" onClick={handleAddToFavorites}>
              <span className="iconify" data-icon="heroicons:star" data-width="20"></span>
              <span>添加自选</span>
            </button>
            
            <button className="btn btn-outline" onClick={() => navigate('/market')}>
              <span className="iconify" data-icon="heroicons:arrow-left" data-width="20"></span>
              <span>返回</span>
            </button>
          </div>
        </div>
        
        {/* 行情数据 */}
        <div className="grid grid-cols-5 gap-6 mt-6">
          <div className="stat bg-base-200 p-4 rounded-box">
            <div className="stat-title">今开</div>
            <div className="stat-value text-xl font-mono">{formatNumber(instrument.open)}</div>
          </div>
          
          <div className="stat bg-base-200 p-4 rounded-box">
            <div className="stat-title">最高</div>
            <div className={`stat-value text-xl font-mono ${getChangeClass(instrument.high - instrument.prevClose)}`}>
              {formatNumber(instrument.high)}
            </div>
          </div>
          
          <div className="stat bg-base-200 p-4 rounded-box">
            <div className="stat-title">最低</div>
            <div className={`stat-value text-xl font-mono ${getChangeClass(instrument.low - instrument.prevClose)}`}>
              {formatNumber(instrument.low)}
            </div>
          </div>
          
          <div className="stat bg-base-200 p-4 rounded-box">
            <div className="stat-title">昨收</div>
            <div className="stat-value text-xl font-mono">{formatNumber(instrument.prevClose)}</div>
          </div>
          
          <div className="stat bg-base-200 p-4 rounded-box">
            <div className="stat-title">成交量</div>
            <div className="stat-value text-xl font-mono">{instrument.volume}</div>
          </div>
        </div>
      </div>
      
      {/* K线图表 */}
      <div className="bg-base-100 py-4 px-8 border-b border-base-300">
        <div className="flex items-center justify-between mb-4">
          <div className="tabs chart-tabs">
            {(['timeline', 'day', 'week', 'month'] as ChartType[]).map((type) => (
              <button
                key={type}
                className={`tab tab-bordered px-6 py-2 ${chartType === type ? 'tab-active' : ''}`}
                onClick={() => setChartType(type)}
              >
                {{
                  timeline: '分时图',
                  day: '日K',
                  week: '周K',
                  month: '月K'
                }[type]}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-3">
            <div className="btn-group">
              {(['1d', '5d', '1m', '6m', '1y', 'all'] as TimeRange[]).map((range) => (
                <button
                  key={range}
                  className={`btn btn-sm btn-outline ${timeRange === range ? 'btn-active' : ''}`}
                  onClick={() => setTimeRange(range)}
                >
                  {{
                    '1d': '1日',
                    '5d': '5日',
                    '1m': '1月',
                    '6m': '6月',
                    '1y': '1年',
                    'all': '全部'
                  }[range]}
                </button>
              ))}
            </div>
            
            <button className="btn btn-sm btn-outline" onClick={handleRefresh}>
              <span className="iconify" data-icon="heroicons:arrow-path" data-width="16"></span>
              <span>刷新</span>
            </button>
          </div>
        </div>
        
        {/* 图表占位 */}
        <div className="chart-container bg-base-200 rounded-box p-4 relative" style={{ height: '480px' }}>
          <div className="kline-chart-container w-full h-full flex items-center justify-center">
            <div className="text-center">
              <span className="iconify text-base-content/30" data-icon="heroicons:chart-bar-square" data-width="64"></span>
              <p className="text-base-content/50 mt-2">K线图表（需集成 ECharts 或 TradingView）</p>
              <p className="text-sm text-base-content/30 mt-1">当前图表类型: {chartType} | 时间范围: {timeRange}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* 技术指标控制 */}
      <div className="bg-base-100 py-4 px-8 border-t border-base-300">
        <div className="collapse collapse-arrow">
          <input 
            type="checkbox" 
            checked={!indicatorsCollapsed}
            onChange={() => setIndicatorsCollapsed(!indicatorsCollapsed)}
          />
          <div className="collapse-title font-medium text-lg flex items-center gap-2">
            <span className="iconify" data-icon="heroicons:chart-bar" data-width="20"></span>
            <span>技术指标控制</span>
          </div>
          <div className="collapse-content">
            <div className="grid grid-cols-3 gap-4">
              {/* 均线指标 */}
              <div className="card bg-base-200 p-4 rounded-box">
                <h3 className="text-base font-medium mb-3">均线指标</h3>
                <div className="flex flex-wrap gap-2">
                  {['MA5', 'MA10', 'MA30', 'MA60', 'MA120'].map((ma) => (
                    <button key={ma} className="btn btn-sm">
                      {ma}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* 动量指标 */}
              <div className="card bg-base-200 p-4 rounded-box">
                <h3 className="text-base font-medium mb-3">动量指标</h3>
                <div className="flex flex-wrap gap-2">
                  {['MACD', 'RSI', 'KDJ', 'BOLL'].map((indicator) => (
                    <button key={indicator} className="btn btn-sm">
                      {indicator}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* 自定义组合 */}
              <div className="card bg-base-200 p-4 rounded-box">
                <h3 className="text-base font-medium mb-3">自定义组合</h3>
                <div className="flex flex-col gap-3">
                  <div className="flex gap-2">
                    <button className="btn btn-sm btn-primary">
                      <span className="iconify" data-icon="heroicons:plus" data-width="16"></span>
                      <span>新建</span>
                    </button>
                    <select className="select select-sm select-bordered">
                      <option>选择组合</option>
                      <option>组合1: MACD+RSI</option>
                      <option>组合2: BOLL+KDJ</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end mt-4 gap-2">
              <button className="btn btn-sm btn-outline">重置默认</button>
              <button className="btn btn-sm btn-primary">应用</button>
            </div>
          </div>
        </div>
      </div>
      
      {/* 资金流向和成交量 */}
      <div className="bg-base-100 py-4 px-8 border-t border-base-300">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium">资金流向与成交量</h2>
          <div className="flex items-center gap-3">
            <div className="btn-group">
              {(['daily', 'weekly', 'monthly'] as FlowTime[]).map((time) => (
                <button
                  key={time}
                  className={`btn btn-sm btn-outline ${flowTime === time ? 'btn-active' : ''}`}
                  onClick={() => setFlowTime(time)}
                >
                  {{
                    daily: '日内',
                    weekly: '周',
                    monthly: '月'
                  }[time]}
                </button>
              ))}
            </div>
            
            <div className="form-control">
              <label className="label cursor-pointer flex gap-2">
                <input 
                  type="checkbox" 
                  className="toggle toggle-sm toggle-primary"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                />
                <span className="label-text">自动刷新</span>
              </label>
            </div>
          </div>
        </div>
        
        {/* 资金流向图表 */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-base-200 rounded-box p-4" style={{ height: '320px' }}>
            <h3 className="text-base font-medium mb-2">主力资金流向</h3>
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <span className="iconify text-base-content/30" data-icon="heroicons:chart-pie" data-width="48"></span>
                <p className="text-sm text-base-content/50 mt-2">资金流向热力图占位</p>
              </div>
            </div>
          </div>
          
          <div className="bg-base-200 rounded-box p-4" style={{ height: '320px' }}>
            <h3 className="text-base font-medium mb-2">大盘成交量对比</h3>
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <span className="iconify text-base-content/30" data-icon="heroicons:chart-bar" data-width="48"></span>
                <p className="text-sm text-base-content/50 mt-2">成交量对比图占位</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* 资金流向统计 */}
        <div className="mt-4 grid grid-cols-4 gap-4">
          <div className="stat bg-base-200 p-4 rounded-box">
            <div className="stat-title">主力净流入</div>
            <div className={`stat-value text-lg font-mono ${getChangeClass(fundFlow.mainNetInflow)}`}>
              {fundFlow.mainNetInflow >= 0 ? '+' : ''}{fundFlow.mainNetInflow}亿
            </div>
            <div className="stat-desc">较昨日 <span className={getChangeClass(14.2)}>+14.2%</span></div>
          </div>
          
          <div className="stat bg-base-200 p-4 rounded-box">
            <div className="stat-title">散户净流入</div>
            <div className={`stat-value text-lg font-mono ${getChangeClass(fundFlow.retailNetInflow)}`}>
              {fundFlow.retailNetInflow >= 0 ? '+' : ''}{fundFlow.retailNetInflow}亿
            </div>
            <div className="stat-desc">较昨日 <span className={getChangeClass(-3.6)}>-3.6%</span></div>
          </div>
          
          <div className="stat bg-base-200 p-4 rounded-box">
            <div className="stat-title">北向资金</div>
            <div className={`stat-value text-lg font-mono ${getChangeClass(fundFlow.northBound)}`}>
              {fundFlow.northBound >= 0 ? '+' : ''}{fundFlow.northBound}亿
            </div>
            <div className="stat-desc">较昨日 <span className={getChangeClass(5.8)}>+5.8%</span></div>
          </div>
          
          <div className="stat bg-base-200 p-4 rounded-box">
            <div className="stat-title">5日累计</div>
            <div className={`stat-value text-lg font-mono ${getChangeClass(fundFlow.fiveDayTotal)}`}>
              {fundFlow.fiveDayTotal >= 0 ? '+' : ''}{fundFlow.fiveDayTotal}亿
            </div>
            <div className="stat-desc">占流通市值 <span>0.52%</span></div>
          </div>
        </div>
      </div>
      
      {/* F10深度信息 */}
      <div className="bg-base-100 py-4 px-8 border-t border-base-300 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium">F10深度信息</h2>
          <button className="btn btn-primary btn-sm">
            <span className="iconify" data-icon="heroicons:document-arrow-down" data-width="20"></span>
            <span>下载F10</span>
          </button>
        </div>
        
        {/* F10标签 */}
        <div className="tabs f10-nav mb-4">
          {([
            { key: 'company-info', label: '公司概况' },
            { key: 'financials', label: '财务分析' },
            { key: 'shareholders', label: '股本结构' },
            { key: 'dividends', label: '分红配送' },
            { key: 'news', label: '重大事件' },
            { key: 'institutions', label: '机构持仓' }
          ] as Array<{ key: F10Tab; label: string }>).map((tab) => (
            <button
              key={tab.key}
              className={`tab tab-bordered ${f10Tab === tab.key ? 'tab-active' : ''}`}
              onClick={() => setF10Tab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* F10内容 */}
        <div className="card bg-base-200 p-6 rounded-box">
          {f10Tab === 'company-info' && (
            <div className="grid grid-cols-3 gap-8">
              <div>
                <h3 className="text-base font-medium mb-3 border-l-4 border-primary pl-2">基本信息</h3>
                <table className="table table-sm w-full">
                  <tbody>
                    <tr><td className="font-medium">公司名称</td><td>腾讯控股有限公司</td></tr>
                    <tr><td className="font-medium">英文名称</td><td>Tencent Holdings Ltd.</td></tr>
                    <tr><td className="font-medium">成立日期</td><td>1998年11月11日</td></tr>
                    <tr><td className="font-medium">上市日期</td><td>2004年6月16日</td></tr>
                    <tr><td className="font-medium">总市值</td><td>3.56万亿港元</td></tr>
                    <tr><td className="font-medium">所属行业</td><td>互联网与直销零售业</td></tr>
                  </tbody>
                </table>
              </div>
              
              <div>
                <h3 className="text-base font-medium mb-3 border-l-4 border-primary pl-2">主营业务</h3>
                <p className="text-sm leading-relaxed">
                  腾讯是一家互联网公司，主要提供增值服务、网络广告、金融科技及企业服务。
                  主要产品包括微信、QQ、腾讯视频、腾讯云等。
                </p>
              </div>
              
              <div>
                <h3 className="text-base font-medium mb-3 border-l-4 border-primary pl-2">联系方式</h3>
                <table className="table table-sm w-full">
                  <tbody>
                    <tr><td className="font-medium">公司地址</td><td>深圳市南山区</td></tr>
                    <tr><td className="font-medium">公司电话</td><td>0755-86013388</td></tr>
                    <tr><td className="font-medium">公司网址</td><td>www.tencent.com</td></tr>
                    <tr><td className="font-medium">电子邮箱</td><td>ir@tencent.com</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {f10Tab !== 'company-info' && (
            <div className="text-center py-12">
              <span className="iconify text-base-content/30" data-icon="heroicons:document-text" data-width="64"></span>
              <p className="text-base-content/50 mt-4">
                {f10Tab === 'financials' && '财务分析数据'}
                {f10Tab === 'shareholders' && '股本结构数据'}
                {f10Tab === 'dividends' && '分红配送数据'}
                {f10Tab === 'news' && '重大事件数据'}
                {f10Tab === 'institutions' && '机构持仓数据'}
              </p>
            </div>
          )}
        </div>
      </div>
      
      {/* Custom Styles */}
      <style>{`
        .chart-tabs .tab-active {
          border-bottom: 2px solid var(--color-primary) !important;
          color: var(--color-primary);
          font-weight: 500;
        }
        
        .f10-nav .tab.tab-active {
          border-bottom-color: var(--color-primary);
        }
        
        .stat-value {
          font-size: 1.25rem;
        }
      `}</style>
    </div>
  );
};

export default InstrumentDetailPage;

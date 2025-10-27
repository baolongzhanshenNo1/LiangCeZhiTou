/**
 * 高级选股器页面
 * 
 * 功能：
 * - 多维度筛选条件
 * - 技术指标筛选
 * - 财务指标筛选
 * - 实时结果展示
 * - 选股方案保存
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPriceChangeColor } from '@/utils/format';

interface FilterCondition {
  type: string;
  operator: string;
  value: string;
}

interface Stock {
  code: string;
  name: string;
  price: number;
  change: number;
  pe: number;
  pb: number;
  score: number;
}

const StockSelectorPage = () => {
  const navigate = useNavigate();
  
  // 筛选条件
  const [conditions, setConditions] = useState<FilterCondition[]>([
    { type: 'price', operator: '>', value: '10' }
  ]);
  
  // 结果列表
  const [results] = useState<Stock[]>([
    { code: 'SH600519', name: '贵州茅台', price: 1680.00, change: 2.35, pe: 35.2, pb: 9.8, score: 92 },
    { code: 'SZ000858', name: '五粮液', price: 158.50, change: 1.85, pe: 28.5, pb: 6.2, score: 88 },
    { code: 'SH603259', name: '药明康德', price: 82.30, change: -0.45, pe: 42.1, pb: 7.5, score: 85 }
  ]);
  
  // 添加条件
  const addCondition = () => {
    setConditions([...conditions, { type: 'price', operator: '>', value: '' }]);
  };
  
  // 删除条件
  const removeCondition = (index: number) => {
    setConditions(conditions.filter((_, i) => i !== index));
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
            <li>分析工具</li>
            <li>高级选股器</li>
          </ul>
        </div>
      </div>
      
      {/* 主要内容 */}
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 筛选条件 */}
          <div className="lg:col-span-1">
            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title">筛选条件</h2>
                
                {/* 条件列表 */}
                <div className="space-y-3">
                  {conditions.map((condition, index) => (
                    <div key={index} className="flex gap-2">
                      <select className="select select-sm select-bordered flex-1">
                        <option value="price">价格</option>
                        <option value="change">涨跌幅</option>
                        <option value="volume">成交量</option>
                        <option value="pe">市盈率</option>
                        <option value="pb">市净率</option>
                      </select>
                      <select className="select select-sm select-bordered w-20">
                        <option>&gt;</option>
                        <option>&lt;</option>
                        <option>=</option>
                      </select>
                      <input type="text" className="input input-sm input-bordered w-24" placeholder="值" />
                      <button
                        className="btn btn-sm btn-ghost btn-circle"
                        onClick={() => removeCondition(index)}
                      >
                        <span className="iconify" data-icon="heroicons:x-mark" data-width="16"></span>
                      </button>
                    </div>
                  ))}
                </div>
                
                {/* 添加条件 */}
                <button className="btn btn-sm btn-outline btn-primary" onClick={addCondition}>
                  <span className="iconify" data-icon="heroicons:plus" data-width="16"></span>
                  <span>添加条件</span>
                </button>
                
                {/* 快捷策略 */}
                <div className="divider">快捷策略</div>
                <div className="grid grid-cols-2 gap-2">
                  <button className="btn btn-sm btn-outline">价值投资</button>
                  <button className="btn btn-sm btn-outline">成长股</button>
                  <button className="btn btn-sm btn-outline">低估值</button>
                  <button className="btn btn-sm btn-outline">高ROE</button>
                </div>
                
                {/* 执行按钮 */}
                <button className="btn btn-primary w-full mt-4">
                  <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="20"></span>
                  <span>开始选股</span>
                </button>
              </div>
            </div>
          </div>
          
          {/* 结果列表 */}
          <div className="lg:col-span-2">
            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="card-title">选股结果 ({results.length})</h2>
                  <button className="btn btn-sm btn-outline">
                    <span className="iconify" data-icon="heroicons:arrow-down-tray" data-width="16"></span>
                    <span>导出</span>
                  </button>
                </div>
                
                {/* 结果表格 */}
                <div className="overflow-x-auto">
                  <table className="table table-zebra">
                    <thead>
                      <tr>
                        <th>代码</th>
                        <th>名称</th>
                        <th className="text-right">价格</th>
                        <th className="text-right">涨跌幅</th>
                        <th className="text-right">市盈率</th>
                        <th className="text-right">市净率</th>
                        <th className="text-right">评分</th>
                        <th>操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((stock) => (
                        <tr key={stock.code} className="hover">
                          <td className="font-mono">{stock.code}</td>
                          <td>{stock.name}</td>
                          <td className="text-right font-mono">¥{stock.price.toFixed(2)}</td>
                          <td className={`text-right font-mono ${getPriceChangeColor(stock.change)}`}>
                            {stock.change >= 0 ? '+' : ''}{stock.change}%
                          </td>
                          <td className="text-right font-mono">{stock.pe}</td>
                          <td className="text-right font-mono">{stock.pb}</td>
                          <td className="text-right">
                            <div className="badge badge-primary">{stock.score}</div>
                          </td>
                          <td>
                            <div className="flex gap-1">
                              <button
                                className="btn btn-xs btn-ghost"
                                onClick={() => navigate(`/market/${stock.code}`)}
                              >
                                详情
                              </button>
                              <button
                                className="btn btn-xs btn-ghost"
                                onClick={() => navigate('/trade')}
                              >
                                交易
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockSelectorPage;

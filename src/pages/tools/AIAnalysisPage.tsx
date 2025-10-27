/**
 * AI智能诊股页面
 * 
 * 功能：
 * - 股票搜索
 * - AI分析报告
 * - 多维度评分
 * - 风险提示
 * - 投资建议
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface AIReport {
  stock: {
    code: string;
    name: string;
    price: number;
    change: number;
  };
  scores: {
    technical: number;
    fundamental: number;
    sentiment: number;
    overall: number;
  };
  analysis: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  suggestion: string;
  riskLevel: 'low' | 'medium' | 'high';
}

const AIAnalysisPage = () => {
  const navigate = useNavigate();
  
  const [stockCode, setStockCode] = useState('SH600519');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  // AI分析报告
  const [report] = useState<AIReport>({
    stock: {
      code: 'SH600519',
      name: '贵州茅台',
      price: 1680.00,
      change: 2.35
    },
    scores: {
      technical: 85,
      fundamental: 92,
      sentiment: 78,
      overall: 85
    },
    analysis: {
      strengths: [
        '品牌价值强劲，市场地位稳固',
        '财务状况优秀，ROE持续保持高位',
        '现金流充沛，分红能力强'
      ],
      weaknesses: [
        '估值偏高，PE达到35倍以上',
        '增长速度放缓，面临行业天花板',
        '对宏观经济较为敏感'
      ],
      opportunities: [
        '国际化进程加速，海外市场空间大',
        '高端消费升级趋势明显',
        '数字化转型带来新机遇'
      ],
      threats: [
        '行业监管政策不确定性',
        '消费降级风险',
        '竞争对手加大投入'
      ]
    },
    suggestion: '基于当前分析，建议长期持有，适合作为核心配置。短期可能面临波动，建议分批建仓。',
    riskLevel: 'medium'
  });
  
  // 执行分析
  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 2000);
  };
  
  // 获取评分颜色
  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };
  
  // 获取风险等级颜色
  const getRiskColor = (level: string): string => {
    if (level === 'low') return 'badge-success';
    if (level === 'medium') return 'badge-warning';
    return 'badge-error';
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
            <li>AI智能诊股</li>
          </ul>
        </div>
      </div>
      
      {/* 主要内容 */}
      <div className="p-8">
        {/* 搜索区域 */}
        <div className="card bg-base-100 shadow mb-6">
          <div className="card-body">
            <div className="flex items-center gap-4">
              <div className="flex-1 join">
                <input
                  type="text"
                  className="input input-bordered join-item flex-1"
                  placeholder="输入股票代码或名称"
                  value={stockCode}
                  onChange={(e) => setStockCode(e.target.value)}
                />
                <button
                  className="btn btn-primary join-item"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <span className="loading loading-spinner loading-sm"></span>
                      <span>分析中...</span>
                    </>
                  ) : (
                    <>
                      <span className="iconify" data-icon="heroicons:sparkles" data-width="20"></span>
                      <span>AI诊股</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* 分析报告 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 综合评分 */}
          <div className="lg:col-span-1">
            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title mb-4">综合评分</h2>
                
                {/* 总分 */}
                <div className="text-center mb-6">
                  <div className={`text-6xl font-bold ${getScoreColor(report.scores.overall)}`}>
                    {report.scores.overall}
                  </div>
                  <div className="text-base-content/60 mt-2">综合得分</div>
                </div>
                
                {/* 分项评分 */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>技术面</span>
                      <span className={`font-bold ${getScoreColor(report.scores.technical)}`}>
                        {report.scores.technical}
                      </span>
                    </div>
                    <progress
                      className="progress progress-primary w-full"
                      value={report.scores.technical}
                      max="100"
                    ></progress>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>基本面</span>
                      <span className={`font-bold ${getScoreColor(report.scores.fundamental)}`}>
                        {report.scores.fundamental}
                      </span>
                    </div>
                    <progress
                      className="progress progress-secondary w-full"
                      value={report.scores.fundamental}
                      max="100"
                    ></progress>
                  </div>
                  
                  <div>
                    <div className="flex justify-between mb-1">
                      <span>市场情绪</span>
                      <span className={`font-bold ${getScoreColor(report.scores.sentiment)}`}>
                        {report.scores.sentiment}
                      </span>
                    </div>
                    <progress
                      className="progress progress-accent w-full"
                      value={report.scores.sentiment}
                      max="100"
                    ></progress>
                  </div>
                </div>
                
                {/* 风险等级 */}
                <div className="mt-6 text-center">
                  <div className="text-sm text-base-content/60 mb-2">风险等级</div>
                  <div className={`badge ${getRiskColor(report.riskLevel)} badge-lg`}>
                    {{
                      low: '低风险',
                      medium: '中等风险',
                      high: '高风险'
                    }[report.riskLevel]}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* SWOT分析 */}
          <div className="lg:col-span-2">
            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title mb-4">SWOT分析</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 优势 */}
                  <div className="card bg-success/10 border border-success/20">
                    <div className="card-body p-4">
                      <h3 className="font-bold text-success mb-2">优势 (Strengths)</h3>
                      <ul className="space-y-1 text-sm">
                        {report.analysis.strengths.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="iconify text-success" data-icon="heroicons:check-circle" data-width="16"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {/* 劣势 */}
                  <div className="card bg-error/10 border border-error/20">
                    <div className="card-body p-4">
                      <h3 className="font-bold text-error mb-2">劣势 (Weaknesses)</h3>
                      <ul className="space-y-1 text-sm">
                        {report.analysis.weaknesses.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="iconify text-error" data-icon="heroicons:x-circle" data-width="16"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {/* 机会 */}
                  <div className="card bg-info/10 border border-info/20">
                    <div className="card-body p-4">
                      <h3 className="font-bold text-info mb-2">机会 (Opportunities)</h3>
                      <ul className="space-y-1 text-sm">
                        {report.analysis.opportunities.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="iconify text-info" data-icon="heroicons:arrow-trending-up" data-width="16"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  {/* 威胁 */}
                  <div className="card bg-warning/10 border border-warning/20">
                    <div className="card-body p-4">
                      <h3 className="font-bold text-warning mb-2">威胁 (Threats)</h3>
                      <ul className="space-y-1 text-sm">
                        {report.analysis.threats.map((item, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="iconify text-warning" data-icon="heroicons:exclamation-triangle" data-width="16"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                {/* 投资建议 */}
                <div className="alert alert-info mt-4">
                  <span className="iconify" data-icon="heroicons:light-bulb" data-width="24"></span>
                  <div>
                    <h3 className="font-bold">AI投资建议</h3>
                    <p className="text-sm">{report.suggestion}</p>
                  </div>
                </div>
                
                {/* 操作按钮 */}
                <div className="flex gap-2 mt-4">
                  <button
                    className="btn btn-primary"
                    onClick={() => navigate('/trade')}
                  >
                    <span className="iconify" data-icon="heroicons:shopping-cart" data-width="20"></span>
                    <span>立即交易</span>
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={() => navigate(`/market/${report.stock.code}`)}
                  >
                    <span className="iconify" data-icon="heroicons:chart-bar" data-width="20"></span>
                    <span>查看详情</span>
                  </button>
                  <button className="btn btn-outline">
                    <span className="iconify" data-icon="heroicons:share" data-width="20"></span>
                    <span>分享报告</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalysisPage;

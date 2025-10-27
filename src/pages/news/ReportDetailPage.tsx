/**
 * 研报/公告详情页面
 * 
 * 功能：
 * - 研报标题和评级
 * - 分析师信息
 * - 研报内容展示
 * - 核心观点提取
 * - PDF下载
 */

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

interface Report {
  id: string;
  title: string;
  type: 'research' | 'announcement';
  stock: { code: string; name: string };
  institution: string;
  analyst: string;
  rating: string;
  targetPrice: number;
  publishTime: string;
  views: number;
  summary: string;
  keyPoints: string[];
  content: string;
  pdfUrl?: string;
}

const ReportDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  // 研报详情
  const [report] = useState<Report>({
    id: id || '1',
    title: '贵州茅台：业绩稳健增长，维持买入评级',
    type: 'research',
    stock: { code: 'SH600519', name: '贵州茅台' },
    institution: '中信证券',
    analyst: '张三',
    rating: '买入',
    targetPrice: 1850.00,
    publishTime: '2024-10-19',
    views: 5678,
    summary: '公司2024年业绩表现稳健，营收和利润均实现双位数增长。品牌价值持续提升，渠道布局不断优化。我们维持买入评级，目标价1850元。',
    keyPoints: [
      '2024年营收预计增长15%，净利润增长18%',
      '高端白酒需求稳定，公司市场份额持续提升',
      '国际化战略推进顺利，海外市场增长潜力大',
      '分红率稳定在50%以上，具有较高投资价值'
    ],
    content: `
      <h2>投资要点</h2>
      <p>贵州茅台作为A股白酒龙头企业，品牌价值和市场地位稳固。2024年公司业绩表现稳健，我们预计全年营收增长15%，净利润增长18%。</p>
      
      <h2>业绩分析</h2>
      <p>公司前三季度实现营收1012亿元，同比增长16.2%；净利润530亿元，同比增长19.1%。业绩增长主要来自：</p>
      <ul>
        <li>产品结构优化，高端产品占比提升</li>
        <li>渠道管理加强，经销商盈利能力改善</li>
        <li>品牌力持续提升，产品溢价能力强</li>
      </ul>
      
      <h2>盈利预测</h2>
      <p>我们预计公司2024-2026年营收分别为1350/1550/1780亿元，净利润分别为705/830/970亿元，对应EPS为56/66/77元。</p>
      
      <h2>估值与投资建议</h2>
      <p>给予公司2025年28倍PE，目标价1850元，维持买入评级。</p>
      
      <h2>风险提示</h2>
      <p>宏观经济下行风险，行业政策变化风险，食品安全风险。</p>
    `,
    pdfUrl: '/reports/report-1.pdf'
  });
  
  // 获取评级颜色
  const getRatingColor = (rating: string): string => {
    if (rating === '买入' || rating === '强烈推荐') return 'badge-success';
    if (rating === '增持' || rating === '推荐') return 'badge-info';
    if (rating === '中性' || rating === '持有') return 'badge-warning';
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
            <li>
              <button onClick={() => navigate('/news')}>财经资讯</button>
            </li>
            <li>{report.type === 'research' ? '研究报告' : '公司公告'}</li>
          </ul>
        </div>
      </div>
      
      {/* 主要内容 */}
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 左侧主内容 */}
          <div className="lg:col-span-3">
            <div className="card bg-base-100 shadow">
              <div className="card-body p-8">
                {/* 报告头部 */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="badge badge-primary">
                      {report.type === 'research' ? '研报' : '公告'}
                    </div>
                    <div className={`badge ${getRatingColor(report.rating)}`}>
                      {report.rating}
                    </div>
                  </div>
                  <h1 className="text-3xl font-bold mb-4">{report.title}</h1>
                  
                  {/* 股票信息 */}
                  <button
                    className="btn btn-outline btn-sm mb-4"
                    onClick={() => navigate(`/market/${report.stock.code}`)}
                  >
                    {report.stock.name} ({report.stock.code})
                  </button>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-base-content/60">机构</div>
                      <div className="font-medium">{report.institution}</div>
                    </div>
                    <div>
                      <div className="text-base-content/60">分析师</div>
                      <div className="font-medium">{report.analyst}</div>
                    </div>
                    <div>
                      <div className="text-base-content/60">目标价</div>
                      <div className="font-medium text-success">¥{report.targetPrice.toFixed(2)}</div>
                    </div>
                    <div>
                      <div className="text-base-content/60">发布日期</div>
                      <div className="font-medium">{report.publishTime}</div>
                    </div>
                  </div>
                </div>
                
                {/* 摘要 */}
                <div className="alert alert-info mb-6">
                  <span className="iconify" data-icon="heroicons:information-circle" data-width="24"></span>
                  <div>
                    <h3 className="font-bold">研报摘要</h3>
                    <p className="text-sm">{report.summary}</p>
                  </div>
                </div>
                
                {/* 核心观点 */}
                <div className="mb-6">
                  <h3 className="font-bold mb-3">核心观点</h3>
                  <div className="space-y-2">
                    {report.keyPoints.map((point, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <span className="badge badge-primary badge-sm mt-1">{index + 1}</span>
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* 正文内容 */}
                <div className="divider"></div>
                <div
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: report.content }}
                />
                
                {/* 操作按钮 */}
                <div className="flex gap-2 mt-6 pt-6 border-t border-base-300">
                  {report.pdfUrl && (
                    <button className="btn btn-primary">
                      <span className="iconify" data-icon="heroicons:arrow-down-tray" data-width="20"></span>
                      <span>下载PDF</span>
                    </button>
                  )}
                  <button className="btn btn-outline">
                    <span className="iconify" data-icon="heroicons:share" data-width="20"></span>
                    <span>分享</span>
                  </button>
                  <button className="btn btn-outline">
                    <span className="iconify" data-icon="heroicons:bookmark" data-width="20"></span>
                    <span>收藏</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* 右侧边栏 */}
          <div className="lg:col-span-1">
            {/* 快捷操作 */}
            <div className="card bg-base-100 shadow mb-6">
              <div className="card-body p-4">
                <h3 className="font-bold mb-3">快捷操作</h3>
                <div className="space-y-2">
                  <button
                    className="btn btn-sm btn-outline w-full"
                    onClick={() => navigate(`/market/${report.stock.code}`)}
                  >
                    <span className="iconify" data-icon="heroicons:chart-bar" data-width="16"></span>
                    <span>查看行情</span>
                  </button>
                  <button
                    className="btn btn-sm btn-outline w-full"
                    onClick={() => navigate('/trade')}
                  >
                    <span className="iconify" data-icon="heroicons:shopping-cart" data-width="16"></span>
                    <span>立即交易</span>
                  </button>
                  <button className="btn btn-sm btn-outline w-full">
                    <span className="iconify" data-icon="heroicons:bell" data-width="16"></span>
                    <span>订阅更新</span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* 免责声明 */}
            <div className="card bg-base-100 shadow">
              <div className="card-body p-4">
                <h3 className="font-bold mb-2 text-sm">免责声明</h3>
                <p className="text-xs text-base-content/60 leading-relaxed">
                  本报告仅供参考，不构成投资建议。投资者据此操作，风险自担。过往业绩不代表未来表现。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportDetailPage;

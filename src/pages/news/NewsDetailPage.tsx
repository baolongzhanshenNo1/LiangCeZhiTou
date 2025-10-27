/**
 * 新闻详情页面
 * 
 * 功能：
 * - 新闻标题和元信息
 * - 新闻正文内容
 * - 相关股票
 * - 相关新闻推荐
 * - 评论功能
 */

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

interface NewsDetail {
  id: string;
  title: string;
  category: string;
  source: string;
  time: string;
  views: number;
  content: string;
  relatedStocks: Array<{ code: string; name: string }>;
  tags: string[];
}

const NewsDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  // 新闻详情
  const [news] = useState<NewsDetail>({
    id: id || '1',
    title: 'A股三大指数集体收涨，创业板指涨超2%',
    category: '市场要闻',
    source: '财联社',
    time: '2024-10-19 14:30:00',
    views: 15234,
    content: `
      <p>今日A股市场表现强劲，三大指数全线上涨。截至收盘，上证指数涨1.23%，报3456.78点；深证成指涨1.85%，报11234.56点；创业板指涨2.15%，报2345.67点。</p>
      
      <p>市场成交额达到9876亿元，较前一交易日明显放量。两市共有超过3000只个股上涨，涨停个股数量达到50余只。</p>
      
      <h3>板块表现</h3>
      <p>从板块来看，科技股领涨市场，人工智能、半导体、新能源等板块涨幅居前。其中，AI概念股集体爆发，多只个股涨停。</p>
      
      <p>传统板块中，金融、地产等板块表现平稳，煤炭、钢铁等周期股有所回调。</p>
      
      <h3>机构观点</h3>
      <p>多家券商表示，市场情绪明显回暖，资金流入趋势明显。建议投资者关注业绩确定性强、估值合理的优质标的。</p>
      
      <p>分析师认为，当前市场处于震荡上行阶段，短期可能面临获利回吐压力，但中长期向好趋势不变。</p>
    `,
    relatedStocks: [
      { code: 'SH600519', name: '贵州茅台' },
      { code: 'SZ000858', name: '五粮液' },
      { code: 'SZ300750', name: '宁德时代' }
    ],
    tags: ['A股', '大盘', '上涨', '创业板']
  });
  
  // 相关新闻
  const [relatedNews] = useState([
    { id: '2', title: '机构：A股有望延续反弹走势', time: '1小时前' },
    { id: '3', title: '北向资金净流入超50亿元', time: '2小时前' },
    { id: '4', title: '多只科技股创年内新高', time: '3小时前' }
  ]);
  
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
            <li>新闻详情</li>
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
                {/* 文章头部 */}
                <div className="mb-6">
                  <div className="badge badge-primary mb-3">{news.category}</div>
                  <h1 className="text-3xl font-bold mb-4">{news.title}</h1>
                  <div className="flex items-center gap-6 text-sm text-base-content/60">
                    <span>来源：{news.source}</span>
                    <span>{news.time}</span>
                    <span className="flex items-center gap-1">
                      <span className="iconify" data-icon="heroicons:eye" data-width="16"></span>
                      {news.views.toLocaleString()} 阅读
                    </span>
                  </div>
                </div>
                
                {/* 文章内容 */}
                <div
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: news.content }}
                />
                
                {/* 标签 */}
                <div className="flex items-center gap-2 mt-6 pt-6 border-t border-base-300">
                  <span className="text-sm text-base-content/60">标签：</span>
                  {news.tags.map((tag) => (
                    <button key={tag} className="badge badge-outline">
                      #{tag}
                    </button>
                  ))}
                </div>
                
                {/* 相关股票 */}
                {news.relatedStocks.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-base-300">
                    <h3 className="font-bold mb-3">相关股票</h3>
                    <div className="flex flex-wrap gap-2">
                      {news.relatedStocks.map((stock) => (
                        <button
                          key={stock.code}
                          className="btn btn-sm btn-outline"
                          onClick={() => navigate(`/market/${stock.code}`)}
                        >
                          {stock.name} ({stock.code})
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* 操作按钮 */}
                <div className="flex gap-2 mt-6">
                  <button className="btn btn-outline btn-sm">
                    <span className="iconify" data-icon="heroicons:hand-thumb-up" data-width="16"></span>
                    <span>点赞</span>
                  </button>
                  <button className="btn btn-outline btn-sm">
                    <span className="iconify" data-icon="heroicons:share" data-width="16"></span>
                    <span>分享</span>
                  </button>
                  <button className="btn btn-outline btn-sm">
                    <span className="iconify" data-icon="heroicons:bookmark" data-width="16"></span>
                    <span>收藏</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* 右侧边栏 */}
          <div className="lg:col-span-1">
            {/* 相关新闻 */}
            <div className="card bg-base-100 shadow">
              <div className="card-body p-4">
                <h3 className="font-bold mb-3">相关新闻</h3>
                <div className="space-y-3">
                  {relatedNews.map((item) => (
                    <div
                      key={item.id}
                      className="cursor-pointer hover:text-primary transition-colors"
                      onClick={() => navigate(`/news/${item.id}`)}
                    >
                      <div className="text-sm font-medium line-clamp-2 mb-1">
                        {item.title}
                      </div>
                      <div className="text-xs text-base-content/60">
                        {item.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailPage;

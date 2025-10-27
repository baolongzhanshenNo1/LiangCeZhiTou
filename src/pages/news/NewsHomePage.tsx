/**
 * 资讯首页
 * 
 * 功能：
 * - 热点资讯轮播
 * - 资讯分类Tab
 * - 资讯列表
 * - 热门标签
 * - 搜索功能
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type NewsCategory = 'all' | 'market' | 'policy' | 'company' | 'industry';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  source: string;
  time: string;
  views: number;
  image?: string;
  isHot?: boolean;
}

const NewsHomePage = () => {
  const navigate = useNavigate();
  
  const [category, setCategory] = useState<NewsCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // 热点资讯
  const [hotNews] = useState<NewsItem[]>([
    {
      id: '1',
      title: 'A股三大指数集体收涨，创业板指涨超2%',
      summary: '今日A股市场表现强劲，三大指数全线上涨...',
      category: '市场要闻',
      source: '财联社',
      time: '2小时前',
      views: 15234,
      image: 'https://placehold.co/400x250',
      isHot: true
    },
    {
      id: '2',
      title: '央行宣布降准0.25个百分点，释放长期资金约5000亿元',
      summary: '为支持实体经济发展，中国人民银行决定...',
      category: '政策解读',
      source: '新华社',
      time: '4小时前',
      views: 12890,
      isHot: true
    }
  ]);
  
  // 资讯列表
  const [newsList] = useState<NewsItem[]>([
    {
      id: '3',
      title: '科技股领涨，人工智能板块表现亮眼',
      summary: '今日科技股表现强劲，多只AI概念股涨停...',
      category: '行业动态',
      source: '证券时报',
      time: '1小时前',
      views: 8765
    },
    {
      id: '4',
      title: '贵州茅台发布2024年度业绩快报',
      summary: '公司实现营业收入1350亿元，同比增长15%...',
      category: '公司公告',
      source: '上交所',
      time: '3小时前',
      views: 9234
    },
    {
      id: '5',
      title: '新能源汽车销量创新高，板块持续受关注',
      summary: '3月新能源汽车销量达到80万辆，同比增长35%...',
      category: '行业动态',
      source: '第一财经',
      time: '5小时前',
      views: 7123
    }
  ]);
  
  // 热门标签
  const hotTags = ['降准', 'AI概念', '新能源', '芯片', '军工', '医药', '消费'];
  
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
            <li>财经资讯</li>
          </ul>
        </div>
      </div>
      
      {/* 主要内容 */}
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 左侧主内容 */}
          <div className="lg:col-span-3">
            {/* 热点资讯轮播 */}
            <div className="card bg-base-100 shadow mb-6">
              <div className="card-body p-0">
                <div className="carousel w-full h-64 rounded-box">
                  {hotNews.map((news, index) => (
                    <div
                      key={news.id}
                      id={`slide${index}`}
                      className="carousel-item relative w-full cursor-pointer"
                      onClick={() => navigate(`/news/${news.id}`)}
                    >
                      <div className="w-full bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center p-8">
                        <div className="flex-1">
                          <div className="badge badge-error mb-2">热点</div>
                          <h2 className="text-2xl font-bold mb-2">{news.title}</h2>
                          <p className="text-base-content/70 mb-4">{news.summary}</p>
                          <div className="flex items-center gap-4 text-sm text-base-content/60">
                            <span>{news.source}</span>
                            <span>{news.time}</span>
                            <span className="flex items-center gap-1">
                              <span className="iconify" data-icon="heroicons:eye" data-width="16"></span>
                              {news.views.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* 分类Tab */}
            <div className="tabs tabs-boxed bg-base-100 shadow mb-6 p-2">
              {([
                { key: 'all', label: '全部' },
                { key: 'market', label: '市场要闻' },
                { key: 'policy', label: '政策解读' },
                { key: 'company', label: '公司公告' },
                { key: 'industry', label: '行业动态' }
              ] as Array<{ key: NewsCategory; label: string }>).map((cat) => (
                <button
                  key={cat.key}
                  className={`tab ${category === cat.key ? 'tab-active' : ''}`}
                  onClick={() => setCategory(cat.key)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            
            {/* 资讯列表 */}
            <div className="space-y-4">
              {newsList.map((news) => (
                <div
                  key={news.id}
                  className="card bg-base-100 shadow hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`/news/${news.id}`)}
                >
                  <div className="card-body p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="card-title text-lg">{news.title}</h3>
                      <span className="badge badge-outline">{news.category}</span>
                    </div>
                    <p className="text-base-content/70 text-sm mb-3">{news.summary}</p>
                    <div className="flex items-center justify-between text-sm text-base-content/60">
                      <div className="flex items-center gap-4">
                        <span>{news.source}</span>
                        <span>{news.time}</span>
                      </div>
                      <span className="flex items-center gap-1">
                        <span className="iconify" data-icon="heroicons:eye" data-width="16"></span>
                        {news.views.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 加载更多 */}
            <div className="text-center mt-6">
              <button className="btn btn-outline">
                <span className="iconify" data-icon="heroicons:arrow-down" data-width="16"></span>
                <span>加载更多</span>
              </button>
            </div>
          </div>
          
          {/* 右侧边栏 */}
          <div className="lg:col-span-1">
            {/* 搜索 */}
            <div className="card bg-base-100 shadow mb-6">
              <div className="card-body p-4">
                <div className="join w-full">
                  <input
                    type="text"
                    className="input input-bordered input-sm join-item flex-1"
                    placeholder="搜索资讯..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button className="btn btn-primary btn-sm join-item">
                    <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="16"></span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* 热门标签 */}
            <div className="card bg-base-100 shadow mb-6">
              <div className="card-body p-4">
                <h3 className="font-bold mb-3">热门标签</h3>
                <div className="flex flex-wrap gap-2">
                  {hotTags.map((tag) => (
                    <button key={tag} className="badge badge-outline badge-lg">
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* 推荐阅读 */}
            <div className="card bg-base-100 shadow">
              <div className="card-body p-4">
                <h3 className="font-bold mb-3">推荐阅读</h3>
                <div className="space-y-3">
                  {newsList.slice(0, 3).map((news) => (
                    <div
                      key={news.id}
                      className="cursor-pointer hover:text-primary transition-colors"
                      onClick={() => navigate(`/news/${news.id}`)}
                    >
                      <div className="text-sm font-medium line-clamp-2 mb-1">
                        {news.title}
                      </div>
                      <div className="text-xs text-base-content/60">
                        {news.views.toLocaleString()} 阅读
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

export default NewsHomePage;

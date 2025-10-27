/**
 * 全局搜索页面
 * 
 * 功能：
 * - 全局搜索功能
 * - 搜索结果展示
 * - 搜索历史
 * - 热门搜索
 */

import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

interface SearchResult {
  id: number;
  type: 'stock' | 'news' | 'help';
  title: string;
  description: string;
  link: string;
}

const GlobalSearchPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<'all' | 'stock' | 'news' | 'help'>('all');
  
  // 模拟搜索结果
  const allResults: SearchResult[] = [
    {
      id: 1,
      type: 'stock',
      title: '贵州茅台 (600519)',
      description: '贵州茅台酒股份有限公司 - 最新价: ¥1,756.80 (+2.35%)',
      link: '/market/600519'
    },
    {
      id: 2,
      type: 'news',
      title: '茅台发布2024年第三季度财报',
      description: '贵州茅台今日发布2024年第三季度财报，营收同比增长15.6%...',
      link: '/news/123'
    },
    {
      id: 3,
      type: 'help',
      title: '如何开通证券账户？',
      description: '开通证券账户是进行股票交易的第一步。本文将详细介绍...',
      link: '/help/1'
    }
  ];
  
  const filteredResults = activeTab === 'all' 
    ? allResults 
    : allResults.filter(r => r.type === activeTab);
  
  const hotSearches = ['贵州茅台', '比亚迪', '宁德时代', '工商银行', '中国平安'];
  
  const handleSearch = () => {
    // TODO: 实现实际搜索逻辑
    console.log('搜索:', searchQuery);
  };
  
  const getTypeLabel = (type: string) => {
    if (type === 'stock') return '股票';
    if (type === 'news') return '资讯';
    return '帮助';
  };
  
  const getTypeColor = (type: string) => {
    if (type === 'stock') return 'badge-primary';
    if (type === 'news') return 'badge-secondary';
    return 'badge-accent';
  };
  
  return (
    <div className="flex-1 overflow-y-auto p-8">
      {/* 面包屑 */}
      <div className="text-sm breadcrumbs mb-6">
        <ul>
          <li>
            <button onClick={() => navigate('/dashboard')}>
              <span className="iconify" data-icon="heroicons:home" data-width="16"></span>
              <span>首页</span>
            </button>
          </li>
          <li>全局搜索</li>
        </ul>
      </div>
      
      {/* 搜索框 */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="join w-full">
          <input
            type="text"
            className="input input-bordered join-item flex-1 input-lg"
            placeholder="搜索股票、资讯、帮助文档..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className="btn btn-primary join-item btn-lg" onClick={handleSearch}>
            <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="24"></span>
            <span>搜索</span>
          </button>
        </div>
        
        {/* 热门搜索 */}
        <div className="mt-4">
          <span className="text-sm text-base-content/60 mr-3">热门搜索：</span>
          <div className="inline-flex flex-wrap gap-2">
            {hotSearches.map((term, index) => (
              <button
                key={index}
                className="btn btn-xs btn-ghost"
                onClick={() => setSearchQuery(term)}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* 搜索结果 */}
      <div className="max-w-4xl mx-auto">
        {/* Tab导航 */}
        <div className="tabs tabs-boxed mb-6">
          <button
            className={`tab ${activeTab === 'all' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            全部 ({allResults.length})
          </button>
          <button
            className={`tab ${activeTab === 'stock' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('stock')}
          >
            股票 ({allResults.filter(r => r.type === 'stock').length})
          </button>
          <button
            className={`tab ${activeTab === 'news' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('news')}
          >
            资讯 ({allResults.filter(r => r.type === 'news').length})
          </button>
          <button
            className={`tab ${activeTab === 'help' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('help')}
          >
            帮助 ({allResults.filter(r => r.type === 'help').length})
          </button>
        </div>
        
        {/* 结果列表 */}
        {searchQuery ? (
          <div className="space-y-4">
            {filteredResults.map((result) => (
              <div
                key={result.id}
                className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(result.link)}
              >
                <div className="card-body">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`badge badge-sm ${getTypeColor(result.type)}`}>
                          {getTypeLabel(result.type)}
                        </span>
                        <h3 className="text-lg font-medium">{result.title}</h3>
                      </div>
                      <p className="text-base-content/70">{result.description}</p>
                    </div>
                    <span className="iconify text-base-content/40" data-icon="heroicons:chevron-right" data-width="20"></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <span className="iconify text-base-content/30 mb-4" data-icon="heroicons:magnifying-glass" data-width="64"></span>
            <p className="text-base-content/60">输入关键词开始搜索</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GlobalSearchPage;

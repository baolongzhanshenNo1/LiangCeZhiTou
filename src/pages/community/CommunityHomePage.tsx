/**
 * 社区首页
 * 
 * 功能：
 * - 社区模块入口展示
 * - 热门话题排行
 * - 热门帖子列表
 * - 筛选和排序
 * - 收藏功能
 * - 分页功能
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type SortType = 'hot' | 'latest' | 'comments';
type PostType = 'all' | 'analysis' | 'news' | 'strategy';
type TimeFilter = 'all' | 'today' | 'week' | 'month';

interface Post {
  id: number;
  title: string;
  type: 'analysis' | 'strategy' | 'discussion';
  author: string;
  avatar: string;
  time: string;
  comments: number;
  isFavorited: boolean;
}

const CommunityHomePage = () => {
  const navigate = useNavigate();
  
  const [sortType, setSortType] = useState<SortType>('hot');
  const [postTypeFilter, setPostTypeFilter] = useState<PostType>('all');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all');
  const [currentPage, setCurrentPage] = useState(1);
  
  // 社区模块
  const modules = [
    {
      id: 1,
      title: '投资圈',
      description: '与专业投资者交流策略，获取市场洞察',
      icon: 'heroicons:user-group',
      iconColor: 'text-primary',
      bgColor: 'bg-primary',
      members: '28.5K',
      link: '/community'
    },
    {
      id: 2,
      title: '股吧',
      description: '个股讨论，实时热点，价值发现平台',
      icon: 'heroicons:chart-bar',
      iconColor: 'text-secondary',
      bgColor: 'bg-secondary',
      members: '52.7K',
      link: '/community'
    },
    {
      id: 3,
      title: '话题圈',
      description: '热门话题讨论区，发现市场新动向',
      icon: 'heroicons:hashtag',
      iconColor: 'text-info',
      bgColor: 'bg-info',
      members: '124',
      stat: '活跃话题',
      link: '/community'
    },
    {
      id: 4,
      title: '直播间',
      description: '专家解盘，实时互动，盘中点评',
      icon: 'heroicons:video-camera',
      iconColor: 'text-error',
      bgColor: 'bg-error',
      badge: 'hot',
      status: '正在直播 (3)',
      link: '/community/live/1'
    },
    {
      id: 5,
      title: '投资大赛',
      description: '参与季度投资挑战，赢取丰厚奖励',
      icon: 'heroicons:trophy',
      iconColor: 'text-accent',
      bgColor: 'bg-accent',
      badge: 'new',
      status: '2025夏季赛 报名中',
      link: '/competition'
    }
  ];
  
  // 热门话题
  const hotTopics = [
    { name: '人工智能', count: 1246 },
    { name: '美股财报季', count: 987 },
    { name: '央行降息', count: 845 },
    { name: '科技成长股', count: 764 },
    { name: '低估值价值股', count: 682 },
    { name: '通胀数据', count: 578 },
    { name: '医疗创新', count: 456 },
    { name: '机构持仓', count: 421 },
    { name: '隔夜行情', count: 382 },
    { name: 'ETF投资', count: 329 }
  ];
  
  // 热门帖子列表
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: '二季度宏观经济数据深度分析：通胀压力缓解，经济增长韧性强',
      type: 'analysis',
      author: '宏观分析师',
      avatar: 'https://placehold.co/32x32',
      time: '2小时前',
      comments: 246,
      isFavorited: false
    },
    {
      id: 2,
      title: '新能源车产业链投资策略：从补贴退坡到市场竞争，重点关注这几家企业',
      type: 'strategy',
      author: '行业研究员',
      avatar: 'https://placehold.co/32x32',
      time: '昨天',
      comments: 189,
      isFavorited: false
    },
    {
      id: 3,
      title: '央行降息落地，债市影响几何？关注10年期国债收益率变动',
      type: 'discussion',
      author: '债券交易员',
      avatar: 'https://placehold.co/32x32',
      time: '2天前',
      comments: 327,
      isFavorited: true
    },
    {
      id: 4,
      title: '人工智能芯片市场格局解析：GPU垄断终将被打破？',
      type: 'analysis',
      author: '科技分析师',
      avatar: 'https://placehold.co/32x32',
      time: '3天前',
      comments: 456,
      isFavorited: false
    },
    {
      id: 5,
      title: '低估值高股息组合策略：应对震荡市场的稳健之道',
      type: 'strategy',
      author: '资深投顾',
      avatar: 'https://placehold.co/32x32',
      time: '4天前',
      comments: 218,
      isFavorited: true
    },
    {
      id: 6,
      title: '美联储会议纪要解读：年内是否仍有降息空间？',
      type: 'discussion',
      author: '海外策略师',
      avatar: 'https://placehold.co/32x32',
      time: '5天前',
      comments: 174,
      isFavorited: false
    }
  ]);
  
  // 获取帖子类型标签颜色
  const getPostTypeBadge = (type: string): string => {
    if (type === 'analysis') return 'badge-primary';
    if (type === 'strategy') return 'badge-secondary';
    return 'badge-accent';
  };
  
  // 获取帖子类型文本
  const getPostTypeText = (type: string): string => {
    if (type === 'analysis') return '分析';
    if (type === 'strategy') return '策略';
    return '讨论';
  };
  
  // 切换收藏
  const toggleFavorite = (postId: number, event: React.MouseEvent) => {
    event.stopPropagation();
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, isFavorited: !post.isFavorited } : post
    ));
  };
  
  // 跳转到帖子详情
  const goToPost = (postId: number) => {
    navigate(`/community/post/${postId}`);
  };
  
  return (
    <div className="flex-1 overflow-y-auto p-6">
      {/* 社区入口区块 */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">社区入口</h2>
        
        {/* 社区模块卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {modules.map((module) => (
            <div
              key={module.id}
              className="card bg-base-100 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-150 cursor-pointer h-64"
              onClick={() => navigate(module.link)}
            >
              <div className="card-body flex flex-col items-center justify-center gap-4">
                <div className="relative">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-xl ${module.bgColor} bg-opacity-10`}>
                    <span className={`iconify ${module.iconColor} text-3xl`} data-icon={module.icon} data-width="32"></span>
                  </div>
                  {module.badge && (
                    <div className="absolute -top-2 -right-2">
                      <div className={`badge badge-sm ${module.badge === 'hot' ? 'badge-error' : 'badge-secondary'}`}>
                        {module.badge === 'hot' ? '热' : '新'}
                      </div>
                    </div>
                  )}
                </div>
                <h3 className="card-title text-lg">{module.title}</h3>
                <p className="text-sm text-center text-base-content/70">{module.description}</p>
                {module.status ? (
                  <div className={`text-sm font-medium ${module.badge === 'hot' ? 'text-error' : 'text-accent'}`}>
                    {module.status}
                  </div>
                ) : (
                  <div className="badge badge-sm">
                    {module.members} {module.stat || '成员'}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* 话题排行区块 */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">话题排行</h3>
            <button className="text-primary text-sm flex items-center gap-1">
              查看全部
              <span className="iconify" data-icon="heroicons:chevron-right" data-width="16"></span>
            </button>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {hotTopics.map((topic, index) => (
              <div
                key={index}
                className="badge badge-lg bg-base-300 hover:bg-primary hover:text-primary-content cursor-pointer transition-all duration-150"
              >
                #{topic.name} ({topic.count})
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* 热门帖子区块 */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">热门帖子</h2>
          
          {/* 返回仪表盘按钮 */}
          <button
            className="btn btn-outline btn-sm flex items-center gap-2"
            onClick={() => navigate('/dashboard')}
          >
            <span className="iconify" data-icon="heroicons:arrow-left" data-width="16"></span>
            <span>返回仪表盘</span>
          </button>
        </div>
        
        {/* 筛选与排序栏 */}
        <div className="bg-base-200 rounded-box p-4 mb-6 flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">排序方式:</span>
            <div className="join">
              <button
                className={`btn btn-sm join-item ${sortType === 'hot' ? 'btn-active' : ''}`}
                onClick={() => setSortType('hot')}
              >
                热度
              </button>
              <button
                className={`btn btn-sm join-item ${sortType === 'latest' ? 'btn-active' : ''}`}
                onClick={() => setSortType('latest')}
              >
                最新
              </button>
              <button
                className={`btn btn-sm join-item ${sortType === 'comments' ? 'btn-active' : ''}`}
                onClick={() => setSortType('comments')}
              >
                评论数
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm font-medium">筛选:</span>
            <select
              className="select select-sm select-bordered w-32"
              value={postTypeFilter}
              onChange={(e) => setPostTypeFilter(e.target.value as PostType)}
            >
              <option value="all">全部类型</option>
              <option value="analysis">分析研判</option>
              <option value="news">要闻讨论</option>
              <option value="strategy">策略分享</option>
            </select>
            
            <select
              className="select select-sm select-bordered w-32"
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value as TimeFilter)}
            >
              <option value="all">全部时间</option>
              <option value="today">今日</option>
              <option value="week">本周</option>
              <option value="month">本月</option>
            </select>
          </div>
        </div>
        
        {/* 帖子列表 */}
        <div className="overflow-x-auto bg-base-100 rounded-box shadow-sm">
          <table className="table">
            <thead>
              <tr>
                <th className="w-8/12">标题</th>
                <th className="w-1/12 hidden md:table-cell">作者</th>
                <th className="w-1/12 hidden lg:table-cell">发布时间</th>
                <th className="w-1/12 text-center">评论</th>
                <th className="w-1/12 text-center">收藏</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="hover cursor-pointer transition-colors duration-150"
                  onClick={() => goToPost(post.id)}
                >
                  <td>
                    <div className="flex items-center gap-2">
                      <div className={`badge badge-sm ${getPostTypeBadge(post.type)}`}>
                        {getPostTypeText(post.type)}
                      </div>
                      <span className="font-medium">{post.title}</span>
                    </div>
                  </td>
                  <td className="hidden md:table-cell">
                    <div className="flex items-center gap-2">
                      <div className="avatar">
                        <div className="w-8 h-8 rounded-full">
                          <img alt={post.author} src={post.avatar} />
                        </div>
                      </div>
                      <span className="text-sm">{post.author}</span>
                    </div>
                  </td>
                  <td className="hidden lg:table-cell">
                    <span className="text-sm text-base-content/70">{post.time}</span>
                  </td>
                  <td className="text-center">
                    <div className="tooltip" data-tip={`${post.comments}条评论`}>
                      <div className="badge badge-neutral">{post.comments}</div>
                    </div>
                  </td>
                  <td className="text-center">
                    <div className="tooltip" data-tip="收藏">
                      <button
                        className={`btn btn-ghost btn-xs hover:scale-110 transition-transform duration-150 ${post.isFavorited ? 'text-accent' : ''}`}
                        onClick={(e) => toggleFavorite(post.id, e)}
                      >
                        <span
                          className="iconify"
                          data-icon={post.isFavorited ? 'heroicons:star-solid' : 'heroicons:star'}
                          data-width="18"
                        ></span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* 分页控件 */}
        <div className="flex justify-center mt-6">
          <div className="join">
            <button
              className="join-item btn btn-sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              <span className="iconify" data-icon="heroicons:chevron-left" data-width="16"></span>
            </button>
            <button
              className={`join-item btn btn-sm ${currentPage === 1 ? 'btn-active' : ''}`}
              onClick={() => setCurrentPage(1)}
            >
              1
            </button>
            <button
              className={`join-item btn btn-sm ${currentPage === 2 ? 'btn-active' : ''}`}
              onClick={() => setCurrentPage(2)}
            >
              2
            </button>
            <button
              className={`join-item btn btn-sm ${currentPage === 3 ? 'btn-active' : ''}`}
              onClick={() => setCurrentPage(3)}
            >
              3
            </button>
            <button className="join-item btn btn-sm btn-disabled">...</button>
            <button
              className={`join-item btn btn-sm ${currentPage === 24 ? 'btn-active' : ''}`}
              onClick={() => setCurrentPage(24)}
            >
              24
            </button>
            <button
              className="join-item btn btn-sm"
              disabled={currentPage === 24}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              <span className="iconify" data-icon="heroicons:chevron-right" data-width="16"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityHomePage;

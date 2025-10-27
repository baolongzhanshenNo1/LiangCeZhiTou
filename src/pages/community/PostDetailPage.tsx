/**
 * 帖子详情页
 * 
 * 功能：
 * - 帖子内容展示
 * - 作者信息
 * - 互动功能（点赞、收藏、分享）
 * - 评论区
 * - 发表评论
 * - 相关推荐
 */

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

interface Comment {
  id: number;
  author: string;
  avatar: string;
  content: string;
  time: string;
  likes: number;
  isLiked: boolean;
  replies?: Comment[];
}

const PostDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  const [isLiked, setIsLiked] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [likes, setLikes] = useState(1245);
  const [commentText, setCommentText] = useState('');
  const [commentTab, setCommentTab] = useState<'hot' | 'latest'>('hot');
  
  // 评论列表
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: '价值投资者',
      avatar: 'https://placehold.co/40x40',
      content: '非常认同作者的观点，特别是仓位管理这一点。我之前就是因为重仓单只股票，错过了及时止损的机会，导致亏损严重。现在坚持分散投资，收益更加稳定。',
      time: '2小时前',
      likes: 42,
      isLiked: false
    },
    {
      id: 2,
      author: '量化交易员',
      avatar: 'https://placehold.co/40x40',
      content: '补充一点：可以使用技术指标辅助判断，例如RSI超买区间、MACD顶背离等信号，都可以作为风险预警的参考。',
      time: '3小时前',
      likes: 38,
      isLiked: true
    },
    {
      id: 3,
      author: '新手小白',
      avatar: 'https://placehold.co/40x40',
      content: '请问作者，止盈线设置在多少比较合适？我是保守型投资者。',
      time: '4小时前',
      likes: 15,
      isLiked: false
    }
  ]);
  
  // 相关推荐帖子
  const relatedPosts = [
    {
      id: 2,
      title: '震荡市场如何精选个股？五个核心指标分享',
      author: '选股达人',
      comments: 156,
      time: '1天前'
    },
    {
      id: 3,
      title: '技术分析实战：MACD金叉买入策略深度解析',
      author: '技术派',
      comments: 234,
      time: '2天前'
    },
    {
      id: 4,
      title: '长线投资者如何应对市场波动？',
      author: '长线投资',
      comments: 89,
      time: '3天前'
    }
  ];
  
  // 点赞切换
  const handleLikeToggle = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };
  
  // 收藏切换
  const handleFavoriteToggle = () => {
    setIsFavorited(!isFavorited);
  };
  
  // 分享
  const handleShare = () => {
    // TODO: 实现分享功能
    alert('分享功能开发中...');
  };
  
  // 发表评论
  const handleSubmitComment = () => {
    if (!commentText.trim()) return;
    
    const newComment: Comment = {
      id: comments.length + 1,
      author: '我',
      avatar: 'https://placehold.co/40x40',
      content: commentText,
      time: '刚刚',
      likes: 0,
      isLiked: false
    };
    
    setComments([newComment, ...comments]);
    setCommentText('');
  };
  
  // 评论点赞
  const handleCommentLike = (commentId: number) => {
    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          isLiked: !comment.isLiked,
          likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1
        };
      }
      return comment;
    }));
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
              <button onClick={() => navigate('/community')}>投资社区</button>
            </li>
            <li>帖子详情</li>
          </ul>
        </div>
      </div>
      
      {/* 主内容区 */}
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧主内容 */}
          <div className="lg:col-span-2">
            {/* 帖子卡片 */}
            <div className="card bg-base-100 shadow-lg mb-6">
              <div className="card-body">
                {/* 帖子头部信息 */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="avatar">
                    <div className="w-12 h-12 rounded-full">
                      <img alt="作者头像" src="https://placehold.co/48x48" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold">投资分析师</span>
                      <div className="badge badge-primary badge-sm">认证用户</div>
                      <div className="badge badge-ghost badge-sm">Lv.8</div>
                    </div>
                    <div className="text-sm text-base-content/60">
                      发布于 2024-10-18 14:30 · 阅读 12.5K
                    </div>
                  </div>
                  <button className="btn btn-primary btn-sm">
                    <span className="iconify" data-icon="heroicons:plus" data-width="16"></span>
                    <span>关注</span>
                  </button>
                </div>
                
                {/* 帖子标题 */}
                <h1 className="text-2xl md:text-3xl font-bold mb-4">
                  牛市高位如何进行风险控制？三个关键策略分享
                </h1>
                
                {/* 帖子标签 */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <div className="badge badge-outline">风险控制</div>
                  <div className="badge badge-outline">牛市策略</div>
                  <div className="badge badge-outline">仓位管理</div>
                </div>
                
                {/* 帖子内容 */}
                <div className="prose max-w-none">
                  <p className="mb-4">
                    近期A股市场连续上涨，沪指站上3500点，创业板指数更是屡创新高。在这样的牛市环境下，投资者往往容易陷入情绪亢奋的状态，忽视风险控制。本文将分享三个在牛市高位进行风险控制的关键策略，帮助投资者理性决策。
                  </p>
                  
                  <h3 className="text-xl font-bold mt-6 mb-3">一、严格的仓位管理</h3>
                  <p className="mb-4">
                    牛市中最大的风险来自过度集中持仓。建议投资者遵循"不把鸡蛋放在同一个篮子里"的原则，单只股票仓位不超过总资产的20%。同时，随着市场上涨，逐步降低股票仓位，增加债券、现金等低风险资产的比重。
                  </p>
                  
                  <h3 className="text-xl font-bold mt-6 mb-3">二、设置止盈止损线</h3>
                  <p className="mb-4">
                    很多投资者在牛市中赚了钱却没有及时止盈，最终回吐利润。建议为每只持仓股票设置明确的止盈目标（如20-30%）和止损线（如-8%至-10%），并严格执行。情绪化操作是投资大忌。
                  </p>
                  
                  <h3 className="text-xl font-bold mt-6 mb-3">三、警惕市场过热信号</h3>
                  <p className="mb-4">
                    当市场出现以下信号时需要提高警惕：1）新股民大量入市；2）媒体过度渲染牛市；3）市盈率远超历史平均水平；4）成交量异常放大。这些往往是市场见顶的先兆。
                  </p>
                  
                  <p className="mt-6">
                    最后要提醒大家的是，在市场情绪高涨的时候保持冷静尤为重要。希望这三个策略对各位投资者有所帮助。欢迎在评论区分享您的风险控制心得！
                  </p>
                </div>
                
                {/* 互动按钮 */}
                <div className="divider"></div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button
                      className={`btn btn-sm ${isLiked ? 'btn-primary' : 'btn-ghost'}`}
                      onClick={handleLikeToggle}
                    >
                      <span
                        className="iconify"
                        data-icon={isLiked ? 'heroicons:hand-thumb-up-solid' : 'heroicons:hand-thumb-up'}
                        data-width="18"
                      ></span>
                      <span>{likes}</span>
                    </button>
                    
                    <button className="btn btn-ghost btn-sm">
                      <span className="iconify" data-icon="heroicons:chat-bubble-left" data-width="18"></span>
                      <span>{comments.length}</span>
                    </button>
                    
                    <button
                      className={`btn btn-sm ${isFavorited ? 'btn-accent' : 'btn-ghost'}`}
                      onClick={handleFavoriteToggle}
                    >
                      <span
                        className="iconify"
                        data-icon={isFavorited ? 'heroicons:star-solid' : 'heroicons:star'}
                        data-width="18"
                      ></span>
                      <span>收藏</span>
                    </button>
                  </div>
                  
                  <button className="btn btn-ghost btn-sm" onClick={handleShare}>
                    <span className="iconify" data-icon="heroicons:share" data-width="18"></span>
                    <span>分享</span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* 评论区 */}
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body">
                {/* 评论区标题和Tab */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">评论区（{comments.length}条）</h2>
                  
                  <div className="tabs tabs-boxed">
                    <button
                      className={`tab ${commentTab === 'hot' ? 'tab-active' : ''}`}
                      onClick={() => setCommentTab('hot')}
                    >
                      热门
                    </button>
                    <button
                      className={`tab ${commentTab === 'latest' ? 'tab-active' : ''}`}
                      onClick={() => setCommentTab('latest')}
                    >
                      最新
                    </button>
                  </div>
                </div>
                
                {/* 发表评论 */}
                <div className="mb-6">
                  <textarea
                    className="textarea textarea-bordered w-full"
                    placeholder="发表你的看法..."
                    rows={3}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                  ></textarea>
                  <div className="flex items-center justify-end gap-2 mt-2">
                    <button className="btn btn-ghost btn-sm">
                      <span className="iconify" data-icon="heroicons:face-smile" data-width="18"></span>
                    </button>
                    <button className="btn btn-ghost btn-sm">
                      <span className="iconify" data-icon="heroicons:photo" data-width="18"></span>
                    </button>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={handleSubmitComment}
                      disabled={!commentText.trim()}
                    >
                      发表评论
                    </button>
                  </div>
                </div>
                
                {/* 评论列表 */}
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div
                      key={comment.id}
                      className="card bg-base-200 hover:shadow-md transition-all duration-150"
                    >
                      <div className="card-body p-4">
                        <div className="flex items-start gap-3">
                          <div className="avatar">
                            <div className="w-10 h-10 rounded-full">
                              <img alt={comment.author} src={comment.avatar} />
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-bold text-sm">{comment.author}</span>
                              <span className="text-xs text-base-content/60">{comment.time}</span>
                            </div>
                            <p className="text-sm mb-3">{comment.content}</p>
                            <div className="flex items-center gap-4">
                              <button
                                className={`btn btn-xs ${comment.isLiked ? 'btn-primary' : 'btn-ghost'}`}
                                onClick={() => handleCommentLike(comment.id)}
                              >
                                <span
                                  className="iconify"
                                  data-icon={comment.isLiked ? 'heroicons:hand-thumb-up-solid' : 'heroicons:hand-thumb-up'}
                                  data-width="14"
                                ></span>
                                <span>{comment.likes}</span>
                              </button>
                              <button className="btn btn-xs btn-ghost">
                                <span className="iconify" data-icon="heroicons:chat-bubble-left" data-width="14"></span>
                                <span>回复</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* 加载更多评论 */}
                <div className="text-center mt-6">
                  <button className="btn btn-outline btn-sm">
                    <span className="iconify" data-icon="heroicons:arrow-down" data-width="16"></span>
                    <span>加载更多评论</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* 右侧边栏 */}
          <div className="lg:col-span-1">
            {/* 作者信息卡片 */}
            <div className="card bg-base-100 shadow-lg mb-6">
              <div className="card-body">
                <h3 className="font-bold mb-4">关于作者</h3>
                <div className="flex flex-col items-center text-center">
                  <div className="avatar mb-3">
                    <div className="w-16 h-16 rounded-full">
                      <img alt="作者头像" src="https://placehold.co/64x64" />
                    </div>
                  </div>
                  <span className="font-bold mb-1">投资分析师</span>
                  <span className="text-sm text-base-content/60 mb-4">专注A股市场10年</span>
                  <div className="stats stats-vertical shadow mb-4 w-full">
                    <div className="stat p-3">
                      <div className="stat-title text-xs">发帖</div>
                      <div className="stat-value text-lg">245</div>
                    </div>
                    <div className="stat p-3">
                      <div className="stat-title text-xs">粉丝</div>
                      <div className="stat-value text-lg">12.5K</div>
                    </div>
                  </div>
                  <button className="btn btn-primary btn-block btn-sm">
                    <span className="iconify" data-icon="heroicons:plus" data-width="16"></span>
                    <span>关注作者</span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* 相关推荐 */}
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body">
                <h3 className="font-bold mb-4">相关推荐</h3>
                <div className="space-y-3">
                  {relatedPosts.map((post) => (
                    <div
                      key={post.id}
                      className="card bg-base-200 hover:shadow-md hover:-translate-y-1 transition-all duration-150 cursor-pointer"
                      onClick={() => navigate(`/community/post/${post.id}`)}
                    >
                      <div className="card-body p-3">
                        <h4 className="font-medium text-sm mb-2 line-clamp-2">{post.title}</h4>
                        <div className="flex items-center justify-between text-xs text-base-content/60">
                          <span>{post.author}</span>
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <span className="iconify" data-icon="heroicons:chat-bubble-left" data-width="12"></span>
                              {post.comments}
                            </span>
                            <span>{post.time}</span>
                          </div>
                        </div>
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

export default PostDetailPage;

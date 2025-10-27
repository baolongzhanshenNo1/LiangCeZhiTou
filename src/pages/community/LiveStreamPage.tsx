/**
 * 直播页面
 * 
 * 功能：
 * - 视频播放器
 * - 主播信息
 * - 实时聊天
 * - 点赞互动
 * - 相关直播推荐
 */

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

interface ChatMessage {
  id: number;
  user: string;
  avatar: string;
  message: string;
  time: string;
}

const LiveStreamPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  const [isFollowing, setIsFollowing] = useState(false);
  const [likes, setLikes] = useState(2500);
  const [viewers, setViewers] = useState(12458);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      user: '投资小白',
      avatar: 'https://placehold.co/32x32',
      message: '老师今天看好哪些板块？',
      time: '14:25'
    },
    {
      id: 2,
      user: '股市老鸟',
      avatar: 'https://placehold.co/32x32',
      message: '感谢老师的分析，非常清晰',
      time: '14:26'
    },
    {
      id: 3,
      user: '小散户',
      avatar: 'https://placehold.co/32x32',
      message: '请问新能源板块还能追吗？',
      time: '14:27'
    }
  ]);
  
  // 模拟在线人数变化
  useEffect(() => {
    const interval = setInterval(() => {
      setViewers(prev => prev + Math.floor(Math.random() * 10) - 5);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);
  
  // 发送聊天消息
  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    
    const newMessage: ChatMessage = {
      id: messages.length + 1,
      user: '我',
      avatar: 'https://placehold.co/32x32',
      message: chatMessage,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMessage]);
    setChatMessage('');
  };
  
  // 点赞
  const handleLike = () => {
    setLikes(likes + 1);
  };
  
  return (
    <div className="flex-1 overflow-y-auto">
      {/* 面包屑 */}
      <div className="bg-base-100 px-8 pt-4">
        <div className="text-sm breadcrumbs">
          <ul>
            <li>
              <button onClick={() => navigate('/community')} className="flex items-center gap-1">
                <span className="iconify" data-icon="heroicons:home" data-width="16"></span>
                <span>社区</span>
              </button>
            </li>
            <li>
              <span className="flex items-center gap-1">
                <span className="iconify" data-icon="heroicons:video-camera" data-width="16"></span>
                <span>直播</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
      
      {/* 主内容区 */}
      <div className="flex-1 px-8 py-4">
        <div className="grid grid-cols-12 gap-6">
          {/* 左侧直播视频区域 */}
          <div className="col-span-12 lg:col-span-8">
            {/* 视频标题和主播信息 */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="avatar">
                  <div className="w-12 h-12 rounded-full">
                    <img alt="主播头像" src="https://placehold.co/48x48" />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl lg:text-2xl font-bold">股市策略分析：月度指标解读与交易机会</h1>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm">李金融分析师</span>
                    <div className="badge badge-error gap-1 animate-pulse">
                      <span className="iconify" data-icon="heroicons:video-camera" data-width="14"></span>
                      <span>直播中</span>
                    </div>
                    <span className="text-sm">{viewers.toLocaleString()} 人观看</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  className={`btn btn-sm ${isFollowing ? 'btn-ghost' : 'btn-outline'}`}
                  onClick={() => setIsFollowing(!isFollowing)}
                >
                  <span className="iconify" data-icon={isFollowing ? 'heroicons:heart-solid' : 'heroicons:heart'} data-width="16"></span>
                  <span>{isFollowing ? '已关注' : '关注'}</span>
                </button>
                <button className="btn btn-sm btn-outline">
                  <span className="iconify" data-icon="heroicons:share" data-width="16"></span>
                  <span>分享</span>
                </button>
              </div>
            </div>
            
            {/* 视频播放器容器 */}
            <div className="relative bg-black rounded-lg overflow-hidden shadow-lg mb-4" style={{ aspectRatio: '16/9' }}>
              {/* 视频播放器占位 */}
              <img
                alt="直播视频"
                className="w-full h-full object-cover"
                src="https://placehold.co/1280x720?text=Live+Stream"
              />
              
              {/* 直播控制按钮 */}
              <div className="absolute bottom-4 left-4 flex items-center gap-3">
                <button className="btn btn-circle btn-sm bg-black/50 hover:bg-black/70 border-none text-white">
                  <span className="iconify" data-icon="heroicons:play-pause" data-width="20"></span>
                </button>
                <button className="btn btn-circle btn-sm bg-black/50 hover:bg-black/70 border-none text-white">
                  <span className="iconify" data-icon="heroicons:speaker-wave" data-width="20"></span>
                </button>
                <button className="btn btn-circle btn-sm bg-black/50 hover:bg-black/70 border-none text-white">
                  <span className="iconify" data-icon="heroicons:arrows-pointing-out" data-width="20"></span>
                </button>
              </div>
              
              {/* 互动按钮 */}
              <div className="absolute bottom-4 right-4">
                <div className="relative">
                  <button
                    className="btn btn-circle btn-primary"
                    onClick={handleLike}
                  >
                    <span className="iconify" data-icon="heroicons:hand-thumb-up" data-width="20"></span>
                  </button>
                  <span className="absolute -top-2 -right-2 badge badge-sm bg-accent border-none text-white">
                    {(likes / 1000).toFixed(1)}k
                  </span>
                </div>
              </div>
            </div>
            
            {/* 直播简介 */}
            <div className="card bg-base-100 shadow-sm">
              <div className="card-body">
                <h3 className="font-bold mb-2">直播简介</h3>
                <p className="text-sm text-base-content/70">
                  本期直播将深度解析近期宏观经济数据，包括CPI、PPI指数变化趋势，以及对A股市场的影响。同时会分享几个潜在的投资机会，包括科技、消费、新能源等板块的投资策略。欢迎大家积极参与互动讨论！
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <div className="badge badge-outline">宏观分析</div>
                  <div className="badge badge-outline">投资策略</div>
                  <div className="badge badge-outline">板块机会</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 右侧聊天室 */}
          <div className="col-span-12 lg:col-span-4">
            <div className="card bg-base-100 shadow-lg h-[600px] flex flex-col">
              <div className="card-body p-0 flex flex-col h-full">
                {/* 聊天室标题 */}
                <div className="px-4 py-3 border-b border-base-300">
                  <h3 className="font-bold">聊天室</h3>
                  <p className="text-xs text-base-content/60 mt-1">{viewers.toLocaleString()} 人在线</p>
                </div>
                
                {/* 消息列表 */}
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                  {messages.map((msg) => (
                    <div key={msg.id} className="flex items-start gap-2">
                      <div className="avatar">
                        <div className="w-8 h-8 rounded-full">
                          <img alt={msg.user} src={msg.avatar} />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="font-bold text-sm">{msg.user}</span>
                          <span className="text-xs text-base-content/50">{msg.time}</span>
                        </div>
                        <p className="text-sm mt-1">{msg.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* 发送消息 */}
                <div className="px-4 py-3 border-t border-base-300">
                  <div className="join w-full">
                    <input
                      type="text"
                      className="input input-bordered join-item flex-1 input-sm"
                      placeholder="说点什么..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <button
                      className="btn btn-primary join-item btn-sm"
                      onClick={handleSendMessage}
                      disabled={!chatMessage.trim()}
                    >
                      发送
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 相关直播推荐 */}
            <div className="card bg-base-100 shadow-lg mt-4">
              <div className="card-body p-4">
                <h3 className="font-bold mb-3">相关直播</h3>
                <div className="space-y-3">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 cursor-pointer hover:bg-base-200 p-2 rounded-lg transition-colors"
                      onClick={() => navigate(`/community/live/${item}`)}
                    >
                      <div className="avatar">
                        <div className="w-16 h-16 rounded-lg">
                          <img alt="直播封面" src={`https://placehold.co/64x64?text=Live${item}`} />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm line-clamp-2">
                          技术分析实战：如何识别支撑位和阻力位
                        </p>
                        <p className="text-xs text-base-content/60 mt-1">
                          {Math.floor(Math.random() * 5000 + 1000)} 人观看
                        </p>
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

export default LiveStreamPage;

/**
 * 投教视频课程页面
 * 
 * 功能：
 * - 视频课程分类
 * - 课程列表展示
 * - 视频播放
 * - 课程搜索
 * - 学习进度
 * - 课程收藏
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type CourseCategory = 'all' | 'basic' | 'technical' | 'fundamental' | 'risk';
type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: CourseLevel;
  duration: string;
  instructor: string;
  thumbnail: string;
  views: number;
  rating: number;
  isNew?: boolean;
  progress?: number;
}

const VideoCoursePage = () => {
  const navigate = useNavigate();
  
  const [category, setCategory] = useState<CourseCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // 课程列表
  const [courses] = useState<Course[]>([
    {
      id: '1',
      title: '股票投资入门基础',
      description: '从零开始学习股票投资，了解基本概念和交易规则',
      category: '基础知识',
      level: 'beginner',
      duration: '45分钟',
      instructor: '张老师',
      thumbnail: 'https://placehold.co/400x225',
      views: 15234,
      rating: 4.8,
      isNew: true,
      progress: 0
    },
    {
      id: '2',
      title: 'K线图形态分析详解',
      description: '深入讲解常见K线形态及其在实战中的应用',
      category: '技术分析',
      level: 'intermediate',
      duration: '60分钟',
      instructor: '李老师',
      thumbnail: 'https://placehold.co/400x225',
      views: 12890,
      rating: 4.9,
      progress: 35
    },
    {
      id: '3',
      title: '财务报表解读技巧',
      description: '学习如何阅读和分析上市公司财务报表',
      category: '基本面分析',
      level: 'intermediate',
      duration: '75分钟',
      instructor: '王老师',
      thumbnail: 'https://placehold.co/400x225',
      views: 10567,
      rating: 4.7,
      progress: 100
    },
    {
      id: '4',
      title: '风险管理与资金管理',
      description: '掌握风险控制和资金管理的核心原则',
      category: '风险管理',
      level: 'advanced',
      duration: '50分钟',
      instructor: '刘老师',
      thumbnail: 'https://placehold.co/400x225',
      views: 8765,
      rating: 4.6,
      progress: 0
    },
    {
      id: '5',
      title: '技术指标MACD实战应用',
      description: 'MACD指标的原理和在实际交易中的运用技巧',
      category: '技术分析',
      level: 'intermediate',
      duration: '55分钟',
      instructor: '赵老师',
      thumbnail: 'https://placehold.co/400x225',
      views: 9234,
      rating: 4.8,
      isNew: true,
      progress: 0
    },
    {
      id: '6',
      title: '价值投资理念与实践',
      description: '学习巴菲特的价值投资理念及选股策略',
      category: '基本面分析',
      level: 'advanced',
      duration: '90分钟',
      instructor: '陈老师',
      thumbnail: 'https://placehold.co/400x225',
      views: 11456,
      rating: 4.9,
      progress: 0
    }
  ]);
  
  // 热门标签
  const hotTags = ['新手入门', 'K线', 'MACD', '财报分析', '价值投资', '风险控制'];
  
  // 获取等级颜色
  const getLevelColor = (level: CourseLevel): string => {
    if (level === 'beginner') return 'badge-success';
    if (level === 'intermediate') return 'badge-warning';
    return 'badge-error';
  };
  
  // 获取等级文本
  const getLevelText = (level: CourseLevel): string => {
    if (level === 'beginner') return '入门';
    if (level === 'intermediate') return '进阶';
    return '高级';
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
            <li>投资教育</li>
            <li>视频课程</li>
          </ul>
        </div>
      </div>
      
      {/* 主要内容 */}
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 左侧主内容 */}
          <div className="lg:col-span-3">
            {/* 搜索和筛选 */}
            <div className="card bg-base-100 shadow mb-6">
              <div className="card-body p-4">
                <div className="flex flex-wrap items-center gap-4">
                  {/* 搜索框 */}
                  <div className="flex-1 join">
                    <input
                      type="text"
                      className="input input-bordered join-item flex-1"
                      placeholder="搜索课程..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="btn btn-primary join-item">
                      <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="20"></span>
                    </button>
                  </div>
                  
                  {/* 排序 */}
                  <select className="select select-bordered select-sm">
                    <option>最新发布</option>
                    <option>最多观看</option>
                    <option>评分最高</option>
                  </select>
                </div>
              </div>
            </div>
            
            {/* 分类Tab */}
            <div className="tabs tabs-boxed bg-base-100 shadow mb-6 p-2">
              {([
                { key: 'all', label: '全部课程' },
                { key: 'basic', label: '基础知识' },
                { key: 'technical', label: '技术分析' },
                { key: 'fundamental', label: '基本面分析' },
                { key: 'risk', label: '风险管理' }
              ] as Array<{ key: CourseCategory; label: string }>).map((cat) => (
                <button
                  key={cat.key}
                  className={`tab ${category === cat.key ? 'tab-active' : ''}`}
                  onClick={() => setCategory(cat.key)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            
            {/* 课程列表 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="card bg-base-100 shadow hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => {/* TODO: 跳转到播放页 */}}
                >
                  {/* 缩略图 */}
                  <figure className="relative">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                    {course.isNew && (
                      <div className="badge badge-error absolute top-2 right-2">新课</div>
                    )}
                    <div className="absolute bottom-2 right-2 badge badge-neutral">
                      {course.duration}
                    </div>
                    {course.progress && course.progress > 0 && (
                      <div className="absolute bottom-0 left-0 right-0">
                        <progress
                          className="progress progress-primary w-full"
                          value={course.progress}
                          max="100"
                        ></progress>
                      </div>
                    )}
                  </figure>
                  
                  {/* 课程信息 */}
                  <div className="card-body p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="card-title text-base flex-1">{course.title}</h3>
                      <div className={`badge ${getLevelColor(course.level)} badge-sm`}>
                        {getLevelText(course.level)}
                      </div>
                    </div>
                    
                    <p className="text-sm text-base-content/70 line-clamp-2 mb-3">
                      {course.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4 text-base-content/60">
                        <span>{course.instructor}</span>
                        <span className="flex items-center gap-1">
                          <span className="iconify" data-icon="heroicons:eye" data-width="16"></span>
                          {course.views.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-warning">
                        <span className="iconify" data-icon="heroicons:star-solid" data-width="16"></span>
                        <span className="font-bold">{course.rating}</span>
                      </div>
                    </div>
                    
                    {course.progress && course.progress > 0 && (
                      <div className="mt-2 text-xs text-base-content/60">
                        学习进度：{course.progress}%
                      </div>
                    )}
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
            {/* 学习统计 */}
            <div className="card bg-base-100 shadow mb-6">
              <div className="card-body p-4">
                <h3 className="font-bold mb-3">我的学习</h3>
                <div className="space-y-3">
                  <div className="stat p-0">
                    <div className="stat-title text-xs">已学课程</div>
                    <div className="stat-value text-2xl text-primary">12</div>
                  </div>
                  <div className="stat p-0">
                    <div className="stat-title text-xs">学习时长</div>
                    <div className="stat-value text-2xl text-secondary">8.5小时</div>
                  </div>
                  <div className="stat p-0">
                    <div className="stat-title text-xs">获得证书</div>
                    <div className="stat-value text-2xl text-accent">3</div>
                  </div>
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
            
            {/* 推荐讲师 */}
            <div className="card bg-base-100 shadow">
              <div className="card-body p-4">
                <h3 className="font-bold mb-3">推荐讲师</h3>
                <div className="space-y-3">
                  {['张老师', '李老师', '王老师'].map((instructor) => (
                    <div key={instructor} className="flex items-center gap-3">
                      <div className="avatar placeholder">
                        <div className="bg-neutral text-neutral-content rounded-full w-10">
                          <span className="text-sm">{instructor[0]}</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{instructor}</div>
                        <div className="text-xs text-base-content/60">金融分析师</div>
                      </div>
                      <button className="btn btn-xs btn-outline">关注</button>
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

export default VideoCoursePage;

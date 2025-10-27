/**
 * 投资大赛列表页
 * 
 * 功能：
 * - 大赛列表展示
 * - 实盘/模拟赛切换
 * - 搜索和筛选
 * - 报名功能
 * - 排序功能
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type CompetitionType = 'real' | 'simulation';
type CompetitionStatus = 'all' | 'signup' | 'ongoing' | 'ended';
type CompetitionCategory = 'all' | 'stock' | 'futures' | 'mixed';
type PrizeRange = 'all' | '0-1000' | '1000-10000' | '10000+';

interface Competition {
  id: number;
  name: string;
  organizer: string;
  type: CompetitionType;
  category: 'stock' | 'futures' | 'mixed';
  status: 'signup' | 'ongoing' | 'ended';
  signupDeadline: string;
  prizePool: number;
  participants?: number;
}

const CompetitionListPage = () => {
  const navigate = useNavigate();
  
  const [competitionType, setCompetitionType] = useState<CompetitionType>('real');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<CompetitionStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<CompetitionCategory>('all');
  const [prizeRangeFilter, setPrizeRangeFilter] = useState<PrizeRange>('all');
  
  // 大赛列表数据
  const [competitions] = useState<Competition[]>([
    {
      id: 1,
      name: '2025年度量化投资锦标赛',
      organizer: '量策智投',
      type: 'real',
      category: 'stock',
      status: 'signup',
      signupDeadline: '2025-07-30',
      prizePool: 100000,
      participants: 1245
    },
    {
      id: 2,
      name: '智能策略对抗赛',
      organizer: '华泰证券',
      type: 'real',
      category: 'mixed',
      status: 'ongoing',
      signupDeadline: '2025-06-15',
      prizePool: 50000,
      participants: 867
    },
    {
      id: 3,
      name: '期货实盘交易大师赛',
      organizer: '中信期货',
      type: 'real',
      category: 'futures',
      status: 'signup',
      signupDeadline: '2025-08-01',
      prizePool: 80000,
      participants: 543
    },
    {
      id: 4,
      name: '创新量化策略挑战赛',
      organizer: '量策智投',
      type: 'real',
      category: 'stock',
      status: 'signup',
      signupDeadline: '2025-07-20',
      prizePool: 30000,
      participants: 692
    },
    {
      id: 5,
      name: '春季投资精英赛',
      organizer: '招商证券',
      type: 'real',
      category: 'mixed',
      status: 'ended',
      signupDeadline: '2025-03-15',
      prizePool: 60000,
      participants: 1520
    },
    {
      id: 6,
      name: '新手模拟交易赛',
      organizer: '量策智投',
      type: 'simulation',
      category: 'stock',
      status: 'signup',
      signupDeadline: '2025-08-10',
      prizePool: 5000,
      participants: 3245
    }
  ]);
  
  // 获取分类徽章文本
  const getCategoryText = (category: string): string => {
    if (category === 'stock') return '股票';
    if (category === 'futures') return '期货';
    return '综合';
  };
  
  // 获取状态徽章样式和文本
  const getStatusBadge = (status: string): { text: string; className: string; animated?: boolean } => {
    if (status === 'signup') return { text: '报名中', className: 'badge-success', animated: true };
    if (status === 'ongoing') return { text: '进行中', className: 'badge-warning' };
    return { text: '已结束', className: 'badge-neutral' };
  };
  
  // 获取操作按钮
  const getActionButton = (competition: Competition) => {
    if (competition.status === 'signup') {
      return (
        <button
          className="btn btn-primary btn-sm"
          onClick={() => navigate(`/competition/${competition.id}`)}
        >
          报名
        </button>
      );
    } else if (competition.status === 'ongoing') {
      return (
        <button
          className="btn btn-outline btn-sm"
          onClick={() => navigate(`/competition/${competition.id}`)}
        >
          查看排名
        </button>
      );
    } else {
      return (
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => navigate(`/competition/${competition.id}`)}
        >
          查看详情
        </button>
      );
    }
  };
  
  // 筛选后的大赛列表
  const filteredCompetitions = competitions.filter(comp => {
    if (comp.type !== competitionType) return false;
    if (statusFilter !== 'all' && comp.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && comp.category !== categoryFilter) return false;
    if (searchQuery && !comp.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    
    // 奖金范围筛选
    if (prizeRangeFilter !== 'all') {
      if (prizeRangeFilter === '0-1000' && (comp.prizePool < 0 || comp.prizePool > 1000)) return false;
      if (prizeRangeFilter === '1000-10000' && (comp.prizePool < 1000 || comp.prizePool > 10000)) return false;
      if (prizeRangeFilter === '10000+' && comp.prizePool < 10000) return false;
    }
    
    return true;
  });
  
  return (
    <div className="flex-1 bg-base-100 overflow-auto">
      {/* 面包屑 */}
      <div className="bg-base-200 px-8 py-4">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/community')}
            className="btn btn-ghost btn-sm px-2 gap-1 mr-4"
          >
            <span className="iconify" data-icon="heroicons:arrow-left" data-width="16"></span>
            <span>返回</span>
          </button>
          <div className="text-sm breadcrumbs">
            <ul>
              <li>
                <button onClick={() => navigate('/community')}>社区首页</button>
              </li>
              <li>投资大赛列表</li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* 页面标题 */}
      <div className="px-8 py-6">
        <h1 className="text-2xl font-medium mb-3">投资大赛列表</h1>
        <p className="text-base-content/70 text-sm">展示实盘比赛与模拟赛，支持报名与查看排名。</p>
      </div>
      
      {/* Tab和筛选 */}
      <div className="px-8 mb-4">
        {/* Tab切换 */}
        <div className="border-b border-base-300">
          <div className="flex gap-8">
            <button
              className={`pb-2 px-1 relative font-medium ${
                competitionType === 'real'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-base-content/70'
              }`}
              onClick={() => setCompetitionType('real')}
            >
              实盘比赛
            </button>
            <button
              className={`pb-2 px-1 relative font-medium ${
                competitionType === 'simulation'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-base-content/70'
              }`}
              onClick={() => setCompetitionType('simulation')}
            >
              模拟比赛
            </button>
          </div>
        </div>
        
        {/* 搜索和筛选 */}
        <div className="flex flex-wrap items-center gap-4 pt-4">
          {/* 搜索框 */}
          <div className="join flex-grow max-w-md">
            <input
              type="text"
              placeholder="搜索比赛..."
              className="input input-bordered join-item w-full h-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="btn btn-primary join-item h-10 min-h-0">
              <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="16"></span>
            </button>
          </div>
          
          {/* 筛选下拉 */}
          <div className="flex gap-2 overflow-x-auto py-1">
            <select
              className="select select-bordered select-sm h-10 min-h-0"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as CompetitionStatus)}
            >
              <option value="all">全部状态</option>
              <option value="signup">报名中</option>
              <option value="ongoing">进行中</option>
              <option value="ended">已结束</option>
            </select>
            
            <select
              className="select select-bordered select-sm h-10 min-h-0"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as CompetitionCategory)}
            >
              <option value="all">全部类型</option>
              <option value="stock">股票</option>
              <option value="futures">期货</option>
              <option value="mixed">综合</option>
            </select>
            
            <select
              className="select select-bordered select-sm h-10 min-h-0"
              value={prizeRangeFilter}
              onChange={(e) => setPrizeRangeFilter(e.target.value as PrizeRange)}
            >
              <option value="all">奖金区间</option>
              <option value="0-1000">0-1000元</option>
              <option value="1000-10000">1000-10000元</option>
              <option value="10000+">10000元以上</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* 大赛列表表格 */}
      <div className="px-8 mb-8">
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead className="text-sm bg-base-200 sticky top-0 z-10">
              <tr>
                <th className="cursor-pointer hover:bg-base-300">
                  <div className="flex items-center gap-1">
                    比赛名称
                    <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                  </div>
                </th>
                <th className="cursor-pointer hover:bg-base-300">类型</th>
                <th className="cursor-pointer hover:bg-base-300">状态</th>
                <th className="cursor-pointer hover:bg-base-300">
                  <div className="flex items-center gap-1">
                    报名截止
                    <span className="iconify" data-icon="heroicons:arrow-down" data-width="16"></span>
                  </div>
                </th>
                <th className="cursor-pointer hover:bg-base-300 text-right">
                  <div className="flex items-center gap-1 justify-end">
                    奖金池
                    <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                  </div>
                </th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredCompetitions.length > 0 ? (
                filteredCompetitions.map((competition) => {
                  const statusBadge = getStatusBadge(competition.status);
                  return (
                    <tr key={competition.id} className="hover cursor-pointer">
                      <td>
                        <button
                          onClick={() => navigate(`/competition/${competition.id}`)}
                          className="link link-hover font-medium text-left"
                        >
                          {competition.name}
                        </button>
                        <div className="text-xs text-base-content/70 mt-1">
                          主办方: {competition.organizer}
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-outline badge-sm">
                          {getCategoryText(competition.category)}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <span className={`badge badge-sm ${statusBadge.className}`}>
                            {statusBadge.text}
                          </span>
                          {statusBadge.animated && (
                            <span className="iconify text-success animate-pulse" data-icon="heroicons:bolt" data-width="16"></span>
                          )}
                        </div>
                      </td>
                      <td className="text-sm">{competition.signupDeadline}</td>
                      <td className="text-right font-medium text-success">
                        ¥{competition.prizePool.toLocaleString()}
                      </td>
                      <td>{getActionButton(competition)}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-base-content/60">
                    暂无符合条件的比赛
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* 分页 */}
        {filteredCompetitions.length > 0 && (
          <div className="flex justify-center mt-6">
            <div className="join">
              <button className="join-item btn btn-sm">«</button>
              <button className="join-item btn btn-sm btn-active">1</button>
              <button className="join-item btn btn-sm">2</button>
              <button className="join-item btn btn-sm">3</button>
              <button className="join-item btn btn-sm">»</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompetitionListPage;

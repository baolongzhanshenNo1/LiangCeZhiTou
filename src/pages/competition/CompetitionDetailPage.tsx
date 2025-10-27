/**
 * 投资大赛详情页
 * 
 * 功能：
 * - 大赛信息展示
 * - 赛事规则说明
 * - 排名榜单
 * - 我的战绩
 * - 参赛/退出操作
 */

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPriceChangeColor, getPriceChangeBadge } from '@/utils/format';

interface Participant {
  id: number;
  rank: number;
  name: string;
  avatar: string;
  totalReturn: number;
  dailyReturn: number;
  sharpeRatio: number;
}

const CompetitionDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  const [rankingTab, setRankingTab] = useState<'all' | 'friends'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // 排名榜单数据
  const [participants] = useState<Participant[]>([
    {
      id: 1,
      rank: 1,
      name: '量化大师',
      avatar: 'https://placehold.co/80x80',
      totalReturn: 128.74,
      dailyReturn: 2.31,
      sharpeRatio: 2.47
    },
    {
      id: 2,
      rank: 2,
      name: '投资前锋',
      avatar: 'https://placehold.co/80x80',
      totalReturn: 97.25,
      dailyReturn: -0.52,
      sharpeRatio: 2.15
    },
    {
      id: 3,
      rank: 3,
      name: '交易之王',
      avatar: 'https://placehold.co/80x80',
      totalReturn: 86.31,
      dailyReturn: 1.08,
      sharpeRatio: 1.98
    },
    {
      id: 4,
      rank: 4,
      name: '金牌分析师',
      avatar: 'https://placehold.co/80x80',
      totalReturn: 72.59,
      dailyReturn: 0.85,
      sharpeRatio: 1.76
    },
    {
      id: 5,
      rank: 5,
      name: '趋势追踪者',
      avatar: 'https://placehold.co/80x80',
      totalReturn: 65.17,
      dailyReturn: -0.23,
      sharpeRatio: 1.65
    }
  ]);
  
  // 获取排名徽章颜色
  const getRankBadgeColor = (rank: number): string => {
    if (rank === 1) return 'bg-primary text-primary-content';
    if (rank === 2) return 'bg-secondary text-secondary-content';
    if (rank === 3) return 'bg-accent text-accent-content';
    return 'bg-neutral text-neutral-content';
  };
  
  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* 面包屑 */}
      <div className="text-sm breadcrumbs mb-6">
        <ul>
          <li>
            <button onClick={() => navigate('/community')} className="flex items-center gap-1">
              <span className="iconify" data-icon="heroicons:home" data-width="16"></span>
              <span>社区首页</span>
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/competition')} className="flex items-center gap-1">
              <span className="iconify" data-icon="heroicons:trophy" data-width="16"></span>
              <span>投资大赛</span>
            </button>
          </li>
          <li>大赛详情</li>
        </ul>
      </div>
      
      {/* 大赛概览 */}
      <div className="card bg-base-100 shadow-lg p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-2">2025年度量策投资锦标赛</h1>
            <div className="flex flex-wrap gap-6 mt-4">
              <div className="flex items-center gap-2">
                <span className="iconify text-primary" data-icon="heroicons:calendar" data-width="20"></span>
                <span>比赛时间：2025年01月01日 - 2025年12月31日</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="iconify text-success" data-icon="heroicons:bolt" data-width="20"></span>
                <span>当前状态：<span className="font-medium text-success">进行中</span></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="iconify text-primary" data-icon="heroicons:users" data-width="20"></span>
                <span>参赛人数：2,568人</span>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="btn btn-accent">退出比赛</button>
            <button className="btn btn-outline" onClick={() => navigate('/competition')}>
              返回列表
            </button>
          </div>
        </div>
      </div>
      
      {/* 赛事规则 */}
      <div className="card bg-base-100 shadow-lg mb-6">
        <div className="collapse collapse-arrow">
          <input type="checkbox" defaultChecked />
          <div className="collapse-title bg-base-200 text-lg font-medium flex items-center">
            <span className="iconify mr-2" data-icon="heroicons:document-text" data-width="24"></span>
            <span>赛事规则</span>
          </div>
          <div className="collapse-content p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-primary">参赛规则</h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span className="badge badge-primary">1</span>
                    <p>参赛资格：实名认证用户可免费报名参加。</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="badge badge-primary">2</span>
                    <p>初始资金：每位参赛者获得100万模拟资金。</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="badge badge-primary">3</span>
                    <p>交易品种：支持A股、港股、美股等主流股票及ETF。</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="badge badge-primary">4</span>
                    <p>报名时间：比赛开始后30天内可随时加入。</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-primary">评分标准</h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span className="badge badge-primary">1</span>
                    <p>收益率计算：(当前总资产 - 初始资金) / 初始资金 × 100%</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="badge badge-primary">2</span>
                    <p>风险调整：采用夏普比率对收益进行风险调整。</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="badge badge-primary">3</span>
                    <p>排名规则：按照风险调整后的收益率排名。</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="badge badge-primary">4</span>
                    <p>奖励发放：比赛结束后7个工作日内发放奖励。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 排名榜单 */}
      <div className="card bg-base-100 shadow-lg mb-6">
        <div className="card-body p-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <h2 className="text-xl font-bold">排名榜单</h2>
            <div className="flex items-center gap-4 mt-4 md:mt-0">
              <div className="tabs tabs-boxed">
                <button
                  className={`tab ${rankingTab === 'all' ? 'tab-active' : ''}`}
                  onClick={() => setRankingTab('all')}
                >
                  全部参赛者
                </button>
                <button
                  className={`tab ${rankingTab === 'friends' ? 'tab-active' : ''}`}
                  onClick={() => setRankingTab('friends')}
                >
                  好友排行榜
                </button>
              </div>
              <div className="join">
                <input
                  className="input input-bordered input-sm join-item w-full"
                  placeholder="搜索参赛者..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="btn btn-sm btn-primary join-item">
                  <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="18"></span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th className="cursor-pointer">
                    <div className="flex items-center gap-1">
                      <span>排名</span>
                      <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                    </div>
                  </th>
                  <th>参赛者</th>
                  <th className="cursor-pointer">
                    <div className="flex items-center gap-1">
                      <span>累计收益率</span>
                      <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                    </div>
                  </th>
                  <th className="cursor-pointer">
                    <div className="flex items-center gap-1">
                      <span>日收益</span>
                      <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                    </div>
                  </th>
                  <th className="cursor-pointer">
                    <div className="flex items-center gap-1">
                      <span>夏普比率</span>
                      <span className="iconify" data-icon="heroicons:arrows-up-down" data-width="16"></span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {participants.map((participant) => (
                  <tr key={participant.id} className="hover">
                    <td>
                      <div className="flex items-center">
                        <div className="avatar placeholder mr-2">
                          <div className={`rounded-full w-8 flex items-center justify-center ${getRankBadgeColor(participant.rank)}`}>
                            <span>{participant.rank}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle w-10 h-10">
                            <img alt={participant.name} src={participant.avatar} />
                          </div>
                        </div>
                        <span className="font-medium">{participant.name}</span>
                      </div>
                    </td>
                    <td className={`font-bold ${getPriceChangeColor(participant.totalReturn)}`}>
                      {participant.totalReturn > 0 ? '+' : ''}{participant.totalReturn.toFixed(2)}%
                    </td>
                    <td className={getPriceChangeColor(participant.dailyReturn)}>
                      {participant.dailyReturn > 0 ? '+' : ''}{participant.dailyReturn.toFixed(2)}%
                    </td>
                    <td>{participant.sharpeRatio.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="flex justify-center mt-6">
            <div className="join">
              <button className="join-item btn btn-sm">«</button>
              <button className="join-item btn btn-sm btn-active">1</button>
              <button className="join-item btn btn-sm">2</button>
              <button className="join-item btn btn-sm">3</button>
              <button className="join-item btn btn-sm btn-disabled">...</button>
              <button className="join-item btn btn-sm">50</button>
              <button className="join-item btn btn-sm">»</button>
            </div>
          </div>
        </div>
      </div>
      
      {/* 我的战绩 */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body p-6">
          <h2 className="text-xl font-bold mb-6">我的战绩</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="card bg-base-200 shadow-sm">
              <div className="card-body p-4">
                <h3 className="text-sm text-base-content/70">当前排名</h3>
                <div className="flex items-center gap-3">
                  <p className="text-3xl font-bold text-primary">168</p>
                  <div className="badge badge-error badge-sm">↑12</div>
                </div>
              </div>
            </div>
            
            <div className="card bg-base-200 shadow-sm">
              <div className="card-body p-4">
                <h3 className="text-sm text-base-content/70">累计收益率</h3>
                <p className="text-3xl font-bold text-error">+45.62%</p>
              </div>
            </div>
            
            <div className="card bg-base-200 shadow-sm">
              <div className="card-body p-4">
                <h3 className="text-sm text-base-content/70">当前资产</h3>
                <p className="text-3xl font-bold">¥1,456,200</p>
              </div>
            </div>
            
            <div className="card bg-base-200 shadow-sm">
              <div className="card-body p-4">
                <h3 className="text-sm text-base-content/70">夏普比率</h3>
                <p className="text-3xl font-bold">1.52</p>
              </div>
            </div>
          </div>
          
          {/* 收益曲线占位 */}
          <div className="mt-6">
            <h3 className="font-bold mb-4">收益曲线</h3>
            <div className="bg-base-200 rounded-lg h-64 flex items-center justify-center">
              <p className="text-base-content/50">收益曲线图表占位</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitionDetailPage;

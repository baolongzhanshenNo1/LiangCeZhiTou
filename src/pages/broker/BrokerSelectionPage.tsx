/**
 * 券商选择页面
 * 
 * 功能：
 * - 券商列表展示
 * - 筛选功能
 * - 费率对比
 * - 开户跳转
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Broker {
  id: number;
  rank: number;
  name: string;
  logo: string;
  openTime: string;
  aStockFee: string;
  hkStockFee: string;
  supportedProducts: string[];
  isRecommended?: boolean;
}

const BrokerSelectionPage = () => {
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  
  // 筛选条件
  const [filters, setFilters] = useState({
    aStock: false,
    hkStock: false,
    usStock: false,
    fastOpen: false,
    within24h: false
  });
  
  // 券商列表数据
  const [brokers] = useState<Broker[]>([
    {
      id: 1,
      rank: 1,
      name: '海通证券',
      logo: 'https://placehold.co/48x48?text=HT',
      openTime: '最快1小时',
      aStockFee: '万0.25 / 最低5元',
      hkStockFee: '万0.15 / 最低30港元',
      supportedProducts: ['A股', '港股', '美股'],
      isRecommended: true
    },
    {
      id: 2,
      rank: 2,
      name: '国泰君安证券',
      logo: 'https://placehold.co/48x48?text=GTJA',
      openTime: '24小时内',
      aStockFee: '万0.28 / 最低5元',
      hkStockFee: '万0.18 / 最低50港元',
      supportedProducts: ['A股', '港股', '美股']
    },
    {
      id: 3,
      rank: 3,
      name: '华泰证券',
      logo: 'https://placehold.co/48x48?text=HT',
      openTime: '最快2小时',
      aStockFee: '万0.25 / 最低5元',
      hkStockFee: '万0.20 / 最低40港元',
      supportedProducts: ['A股', '港股']
    },
    {
      id: 4,
      rank: 4,
      name: '中信证券',
      logo: 'https://placehold.co/48x48?text=CITIC',
      openTime: '24小时内',
      aStockFee: '万0.30 / 最低5元',
      hkStockFee: '万0.25 / 最低60港元',
      supportedProducts: ['A股', '港股', '美股']
    },
    {
      id: 5,
      rank: 5,
      name: '东方证券',
      logo: 'https://placehold.co/48x48?text=DF',
      openTime: '最快3小时',
      aStockFee: '万0.28 / 最低5元',
      hkStockFee: '万0.20 / 最低50港元',
      supportedProducts: ['A股', '港股']
    },
    {
      id: 6,
      rank: 6,
      name: '申万宏源证券',
      logo: 'https://placehold.co/48x48?text=SW',
      openTime: '24小时内',
      aStockFee: '万0.30 / 最低5元',
      hkStockFee: '万0.25 / 最低50港元',
      supportedProducts: ['A股', '港股', '美股']
    },
    {
      id: 7,
      rank: 7,
      name: '广发证券',
      logo: 'https://placehold.co/48x48?text=GF',
      openTime: '24小时内',
      aStockFee: '万0.30 / 最低5元',
      hkStockFee: '万0.22 / 最低45港元',
      supportedProducts: ['A股', '港股']
    }
  ]);
  
  // 重置筛选
  const handleResetFilters = () => {
    setFilters({
      aStock: false,
      hkStock: false,
      usStock: false,
      fastOpen: false,
      within24h: false
    });
  };
  
  // 应用筛选
  const handleApplyFilters = () => {
    setFilterOpen(false);
    // TODO: 实际筛选逻辑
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
          <li>券商服务</li>
          <li>券商选择</li>
        </ul>
      </div>
      
      {/* 页面标题 */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">券商选择</h1>
        <p className="text-base-content/70">
          为您精选优质券商，支持在线开户，专业服务保障您的投资体验。
        </p>
      </div>
      
      {/* 搜索和筛选 */}
      <div className="card bg-base-100 shadow-sm mb-6">
        <div className="card-body p-4">
          <div className="flex flex-wrap gap-4 items-center">
            {/* 搜索框 */}
            <div className="join flex-1 max-w-md">
              <input
                type="text"
                className="input input-bordered join-item flex-1"
                placeholder="搜索券商名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="btn btn-primary join-item">
                <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="16"></span>
              </button>
            </div>
            
            {/* 筛选按钮 */}
            <div className="dropdown dropdown-end">
              <button
                className="btn btn-outline gap-2"
                onClick={() => setFilterOpen(!filterOpen)}
              >
                <span className="iconify" data-icon="heroicons:funnel" data-width="16"></span>
                <span>筛选</span>
              </button>
              {filterOpen && (
                <div className="dropdown-content z-10 card card-compact w-80 p-4 shadow bg-base-100 mt-2">
                  <h3 className="font-medium mb-2">支持产品</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <label className="label cursor-pointer inline-flex items-center gap-2 bg-base-200 rounded-lg px-3 py-1">
                      <span className="label-text">A股</span>
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        checked={filters.aStock}
                        onChange={(e) => setFilters({ ...filters, aStock: e.target.checked })}
                      />
                    </label>
                    <label className="label cursor-pointer inline-flex items-center gap-2 bg-base-200 rounded-lg px-3 py-1">
                      <span className="label-text">港股</span>
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        checked={filters.hkStock}
                        onChange={(e) => setFilters({ ...filters, hkStock: e.target.checked })}
                      />
                    </label>
                    <label className="label cursor-pointer inline-flex items-center gap-2 bg-base-200 rounded-lg px-3 py-1">
                      <span className="label-text">美股</span>
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        checked={filters.usStock}
                        onChange={(e) => setFilters({ ...filters, usStock: e.target.checked })}
                      />
                    </label>
                  </div>
                  
                  <h3 className="font-medium mb-2">开户时效</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <label className="label cursor-pointer inline-flex items-center gap-2 bg-base-200 rounded-lg px-3 py-1">
                      <span className="label-text">极速开户</span>
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        checked={filters.fastOpen}
                        onChange={(e) => setFilters({ ...filters, fastOpen: e.target.checked })}
                      />
                    </label>
                    <label className="label cursor-pointer inline-flex items-center gap-2 bg-base-200 rounded-lg px-3 py-1">
                      <span className="label-text">24小时内</span>
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        checked={filters.within24h}
                        onChange={(e) => setFilters({ ...filters, within24h: e.target.checked })}
                      />
                    </label>
                  </div>
                  
                  <div className="mt-4 flex justify-end gap-2">
                    <button className="btn btn-sm" onClick={handleResetFilters}>
                      重置
                    </button>
                    <button className="btn btn-sm btn-primary" onClick={handleApplyFilters}>
                      应用
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            <button className="btn btn-outline gap-2">
              <span className="iconify" data-icon="heroicons:arrows-right-left" data-width="16"></span>
              <span>对比</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* 券商列表表格 */}
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body p-0">
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th className="w-16 cursor-pointer hover:bg-base-300">
                    <div className="flex items-center gap-2">
                      <span>排名</span>
                      <span className="iconify" data-icon="heroicons:chevron-down" data-width="14"></span>
                    </div>
                  </th>
                  <th className="cursor-pointer hover:bg-base-300">
                    <div className="flex items-center gap-2">
                      <span>券商信息</span>
                      <span className="iconify" data-icon="heroicons:chevron-down" data-width="14"></span>
                    </div>
                  </th>
                  <th className="cursor-pointer hover:bg-base-300">
                    <div className="flex items-center gap-2">
                      <span>费率说明</span>
                      <span className="iconify" data-icon="heroicons:chevron-down" data-width="14"></span>
                    </div>
                  </th>
                  <th className="cursor-pointer hover:bg-base-300">
                    <div className="flex items-center gap-2">
                      <span>支持产品</span>
                      <span className="iconify" data-icon="heroicons:chevron-down" data-width="14"></span>
                    </div>
                  </th>
                  <th className="text-center">操作</th>
                </tr>
              </thead>
              <tbody>
                {brokers.map((broker) => (
                  <tr key={broker.id} className="hover">
                    <td className="text-center font-bold">{broker.rank}</td>
                    <td>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-base-200 flex items-center justify-center overflow-hidden">
                          <img alt={`${broker.name}标志`} className="w-10 h-10" src={broker.logo} />
                        </div>
                        <div>
                          <div className="font-bold">{broker.name}</div>
                          <div className="text-xs text-base-content/70 mt-1">
                            开户时间：{broker.openTime}
                          </div>
                        </div>
                        {broker.isRecommended && (
                          <div className="badge badge-primary badge-sm ml-2">推荐</div>
                        )}
                      </div>
                    </td>
                    <td>
                      <div>
                        <div className="text-sm">A股：{broker.aStockFee}</div>
                        <div className="text-xs text-base-content/70 mt-1">
                          港股：{broker.hkStockFee}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {broker.supportedProducts.map((product, index) => (
                          <span
                            key={index}
                            className={`badge badge-outline ${
                              broker.supportedProducts.length >= 3 ? 'badge-success' : ''
                            }`}
                          >
                            {product}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => navigate('/broker/open-account', { state: { broker } })}
                      >
                        开始开户
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* 分页 */}
          <div className="flex justify-center py-4">
            <div className="join">
              <button className="join-item btn btn-sm">«</button>
              <button className="join-item btn btn-sm btn-active">1</button>
              <button className="join-item btn btn-sm">2</button>
              <button className="join-item btn btn-sm">»</button>
            </div>
          </div>
        </div>
      </div>
      
      {/* 温馨提示 */}
      <div className="alert alert-info shadow-lg mt-6">
        <span className="iconify" data-icon="heroicons:information-circle" data-width="20"></span>
        <div>
          <h3 className="font-bold">温馨提示</h3>
          <div className="text-sm">
            开户前请仔细阅读券商服务协议，确认费率标准。在线开户需要准备身份证、银行卡等材料。
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrokerSelectionPage;

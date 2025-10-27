/**
 * 页面头部组件
 * 
 * 职责：
 * - Logo 和品牌标识
 * - 市场选择器
 * - 全局搜索
 * - 用户菜单和通知
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import clsx from 'clsx';

const Header = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [selectedMarket, setSelectedMarket] = useState('A股');
  const [searchQuery, setSearchQuery] = useState('');
  
  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };
  
  const handleLogout = async () => {
    if (confirm('确定要退出登录吗？')) {
      await logout();
      navigate('/login');
    }
  };
  
  return (
    <div className="navbar bg-base-100 shadow-sm border-b border-base-200 h-14 min-h-14 px-8">
      {/* 左侧：Logo + 市场选择器 */}
      <div className="navbar-start flex items-center gap-4">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <img 
            alt="量策智投 Logo" 
            className="w-8 h-8" 
            src="https://placehold.co/32x32.png?text=Logo"
          />
          <span className="text-xl font-bold text-primary">量策智投</span>
        </div>
        
        <div className="divider divider-horizontal mx-2"></div>
        
        {/* 市场选择器 */}
        <div className="dropdown dropdown-hover">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-sm gap-2">
            <span className="iconify" data-icon="heroicons:chart-bar" data-width="16"></span>
            <span>{selectedMarket}</span>
            <span className="iconify" data-icon="heroicons:chevron-down" data-width="12"></span>
          </div>
          <ul tabIndex={0} className="dropdown-content z-50 menu p-2 shadow bg-base-100 rounded-box w-52">
            <li><a onClick={() => setSelectedMarket('A股')}>A股市场</a></li>
            <li><a onClick={() => setSelectedMarket('港股')}>港股市场</a></li>
            <li><a onClick={() => setSelectedMarket('美股')}>美股市场</a></li>
            <li><a onClick={() => setSelectedMarket('基金')}>基金理财</a></li>
          </ul>
        </div>
      </div>
      
      {/* 中间：全局搜索 */}
      <div className="navbar-center flex-1 max-w-2xl mx-4">
        <div className="form-control w-full">
          <div className="join w-full">
            <input 
              type="text" 
              placeholder="搜索股票、基金、资讯..." 
              className="input input-bordered join-item flex-1 input-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="btn btn-primary join-item btn-sm" onClick={handleSearch}>
              <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="16"></span>
            </button>
          </div>
        </div>
      </div>
      
      {/* 右侧：通知 + 用户菜单 */}
      <div className="navbar-end flex items-center gap-2">
        {/* 通知按钮 */}
        <button className="btn btn-ghost btn-circle btn-sm relative">
          <span className="iconify" data-icon="heroicons:bell" data-width="20"></span>
          <div className="badge badge-primary badge-xs absolute -top-1 -right-1"></div>
        </button>
        
        {/* 设置按钮 */}
        <button className="btn btn-ghost btn-circle btn-sm" onClick={() => navigate('/settings')}>
          <span className="iconify" data-icon="heroicons:cog-6-tooth" data-width="20"></span>
        </button>
        
        {/* 用户菜单 */}
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
            <div className="w-8 rounded-full">
              <img 
                alt="用户头像" 
                src={user?.avatar || 'https://placehold.co/32x32.png?text=U'}
              />
            </div>
          </div>
          <ul tabIndex={0} className="dropdown-content z-50 menu p-2 shadow bg-base-100 rounded-box w-52">
            <li>
              <a onClick={() => navigate('/account')} className="justify-between">
                账户总览
                {user?.isPro && <span className="badge badge-secondary badge-sm">Pro</span>}
              </a>
            </li>
            <li><a onClick={() => navigate('/settings')}>个人设置</a></li>
            <li><a onClick={() => navigate('/help')}>帮助中心</a></li>
            <div className="divider my-1"></div>
            <li><a onClick={handleLogout}>退出登录</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;


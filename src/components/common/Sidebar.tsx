/**
 * 侧边导航栏组件
 * 
 * 职责：
 * - 主要功能导航
 * - 折叠/展开功能
 * - 活动状态指示
 */

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import clsx from 'clsx';

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}

const mainMenuItems: MenuItem[] = [
  { id: 'dashboard', label: '仪表盘', icon: 'heroicons:home', path: '/dashboard' },
  { id: 'market', label: '市场行情', icon: 'heroicons:chart-bar', path: '/market' },
  { id: 'trade', label: '交易下单', icon: 'heroicons:currency-dollar', path: '/trade' },
  { id: 'analysis', label: '分析工具', icon: 'heroicons:chart-pie', path: '/analysis' },
  { id: 'news', label: '财经资讯', icon: 'heroicons:newspaper', path: '/news' },
  { id: 'community', label: '投资社区', icon: 'heroicons:users', path: '/community' },
];

const secondaryMenuItems: MenuItem[] = [
  { id: 'account', label: '账户管理', icon: 'heroicons:user-circle', path: '/account' },
  { id: 'settings', label: '系统设置', icon: 'heroicons:cog-6-tooth', path: '/settings' },
  { id: 'help', label: '帮助支持', icon: 'heroicons:question-mark-circle', path: '/help' },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };
  
  return (
    <div className={clsx(
      'sidebar bg-base-200 app-transition sticky top-0 h-screen overflow-hidden flex flex-col',
      isCollapsed ? 'w-16' : 'w-60'
    )}>
      {/* 侧边栏头部 */}
      <div className="sidebar-header p-4 border-b border-base-300">
        <div className="flex items-center justify-between">
          {!isCollapsed && <span className="text-lg font-semibold text-base-content">导航菜单</span>}
          <button 
            className="btn btn-ghost btn-sm btn-circle" 
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            <span 
              className="iconify" 
              data-icon={isCollapsed ? 'heroicons:chevron-right' : 'heroicons:chevron-left'} 
              data-width="16"
            ></span>
          </button>
        </div>
      </div>
      
      {/* 导航菜单 */}
      <div className="sidebar-content flex-1 overflow-y-auto">
        <ul className="menu p-4 space-y-1">
          {/* 主要功能模块 */}
          {mainMenuItems.map((item) => (
            <li key={item.id}>
              <a
                onClick={() => navigate(item.path)}
                className={clsx(
                  'gap-3 rounded app-transition',
                  isActive(item.path) && 'active bg-primary text-primary-content font-medium',
                  !isActive(item.path) && 'hover:bg-primary hover:text-primary-content'
                )}
              >
                <span className="iconify" data-icon={item.icon} data-width="20"></span>
                {!isCollapsed && <span>{item.label}</span>}
              </a>
            </li>
          ))}
          
          {/* 分割线 */}
          <div className="divider my-2"></div>
          
          {/* 次要功能 */}
          {secondaryMenuItems.map((item) => (
            <li key={item.id}>
              <a
                onClick={() => navigate(item.path)}
                className={clsx(
                  'gap-3 rounded app-transition',
                  isActive(item.path) && 'active bg-primary text-primary-content font-medium',
                  !isActive(item.path) && 'hover:bg-primary hover:text-primary-content'
                )}
              >
                <span className="iconify" data-icon={item.icon} data-width="20"></span>
                {!isCollapsed && <span>{item.label}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
      
      {/* 侧边栏底部 */}
      {!isCollapsed && (
        <div className="sidebar-footer p-4 border-t border-base-300">
          <div className="text-xs text-base-content text-center opacity-60">
            量策智投 v2.0
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;


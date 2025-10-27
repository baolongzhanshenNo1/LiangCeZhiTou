/**
 * 主应用布局组件
 * 
 * 职责：
 * - 提供统一的页面布局结构
 * - 包含头部导航、侧边栏和页脚
 * - 处理布局状态（侧边栏折叠等）
 */

import { Outlet } from 'react-router-dom';
import Header from '../common/Header';
import Sidebar from '../common/Sidebar';
import Footer from '../common/Footer';

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-base-200">
      {/* 头部导航 */}
      <Header />
      
      {/* 主体内容 */}
      <div className="flex flex-1">
        {/* 侧边栏 */}
        <Sidebar />
        
        {/* 页面内容 */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      
      {/* 页脚 */}
      <Footer />
    </div>
  );
};

export default MainLayout;


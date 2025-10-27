/**
 * 认证页面布局组件
 * 
 * 职责：
 * - 为登录/注册页面提供布局
 * - 无需头部导航和侧边栏
 */

import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-base-200">
      <Outlet />
    </div>
  );
};

export default AuthLayout;


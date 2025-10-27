import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes';

/**
 * 主应用组件
 * 
 * 职责：
 * - 提供路由上下文
 * - 初始化全局状态
 */
function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;


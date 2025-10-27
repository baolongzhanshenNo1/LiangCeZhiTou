/**
 * 页脚组件
 * 
 * 职责：
 * - 显示版权信息
 * - 提供快捷链接
 * - 公司信息展示
 */

import { useNavigate } from 'react-router-dom';

interface FooterProps {
  variant?: 'simple' | 'complete';
}

const Footer = ({ variant = 'simple' }: FooterProps) => {
  const navigate = useNavigate();
  
  if (variant === 'simple') {
    return (
      <footer className="footer bg-base-200 text-base-content border-t border-base-300">
        <div className="container mx-auto px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <img 
                alt="量策智投 Logo" 
                className="w-6 h-6" 
                src="https://placehold.co/24x24.png?text=Logo"
              />
              <span className="text-sm text-base-content">© 2024 量策智投. 保留所有权利.</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a onClick={() => navigate('/help')} className="link link-hover">帮助中心</a>
              <a href="#" className="link link-hover">隐私政策</a>
              <a href="#" className="link link-hover">服务条款</a>
            </div>
          </div>
        </div>
      </footer>
    );
  }
  
  return (
    <footer className="footer bg-base-200 text-base-content border-t border-base-300">
      <div className="container mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* 公司信息 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img 
                alt="量策智投 Logo" 
                className="w-8 h-8" 
                src="https://placehold.co/32x32.png?text=Logo"
              />
              <span className="text-lg font-bold text-primary">量策智投</span>
            </div>
            <p className="text-sm text-base-content opacity-70">
              专业的互联网金融投资平台，为投资者提供全方位的股票、基金、债券等金融产品服务。
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="btn btn-ghost btn-circle btn-sm">
                <span className="iconify" data-icon="heroicons:phone" data-width="16"></span>
              </a>
              <a href="#" className="btn btn-ghost btn-circle btn-sm">
                <span className="iconify" data-icon="heroicons:envelope" data-width="16"></span>
              </a>
              <a href="#" className="btn btn-ghost btn-circle btn-sm">
                <span className="iconify" data-icon="heroicons:chat-bubble-left-right" data-width="16"></span>
              </a>
            </div>
          </div>
          
          {/* 产品服务 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base-content">产品服务</h3>
            <ul className="space-y-2 text-sm">
              <li><a onClick={() => navigate('/market')} className="link link-hover">实时行情</a></li>
              <li><a onClick={() => navigate('/trade')} className="link link-hover">在线交易</a></li>
              <li><a onClick={() => navigate('/analysis')} className="link link-hover">分析工具</a></li>
              <li><a onClick={() => navigate('/tools/ai-analysis')} className="link link-hover">AI智能诊股</a></li>
            </ul>
          </div>
          
          {/* 投资学习 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base-content">投资学习</h3>
            <ul className="space-y-2 text-sm">
              <li><a onClick={() => navigate('/news')} className="link link-hover">财经资讯</a></li>
              <li><a onClick={() => navigate('/education/videos')} className="link link-hover">投教视频</a></li>
              <li><a onClick={() => navigate('/community')} className="link link-hover">投资社区</a></li>
              <li><a onClick={() => navigate('/competition')} className="link link-hover">投资大赛</a></li>
            </ul>
          </div>
          
          {/* 帮助支持 */}
          <div className="space-y-4">
            <h3 className="font-semibold text-base-content">帮助支持</h3>
            <ul className="space-y-2 text-sm">
              <li><a onClick={() => navigate('/help')} className="link link-hover">帮助中心</a></li>
              <li><a onClick={() => navigate('/help/support')} className="link link-hover">在线客服</a></li>
              <li><a onClick={() => navigate('/broker/select')} className="link link-hover">券商开户</a></li>
              <li><a href="#" className="link link-hover">联系我们</a></li>
            </ul>
          </div>
        </div>
        
        {/* 底部信息 */}
        <div className="divider my-8"></div>
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="text-sm text-base-content opacity-70">
            © 2024 量策智投科技有限公司. 保留所有权利. | 增值电信业务经营许可证：沪B2-20180888
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="link link-hover">隐私政策</a>
            <a href="#" className="link link-hover">服务条款</a>
            <a href="#" className="link link-hover">免责声明</a>
            <a href="#" className="link link-hover">投资者保护</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


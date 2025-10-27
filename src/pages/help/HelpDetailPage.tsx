/**
 * 帮助详情页面
 * 
 * 功能：
 * - 显示帮助文章详情
 * - 相关文章推荐
 * - 反馈是否有用
 */

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const HelpDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  
  const [helpful, setHelpful] = useState<boolean | null>(null);
  
  const handleFeedback = (isHelpful: boolean) => {
    setHelpful(isHelpful);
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
          <li>
            <button onClick={() => navigate('/help')}>帮助中心</button>
          </li>
          <li>文章详情</li>
        </ul>
      </div>
      
      {/* 文章内容 */}
      <div className="max-w-4xl mx-auto">
        <article className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <div className="flex items-center gap-2 text-sm text-base-content/60 mb-4">
              <span className="badge badge-outline">账户相关</span>
              <span>•</span>
              <span>更新时间：2024-10-19</span>
            </div>
            
            <h1 className="text-3xl font-bold mb-6">如何开通证券账户？</h1>
            
            <div className="prose max-w-none">
              <p className="text-lg text-base-content/80 mb-6">
                开通证券账户是进行股票交易的第一步。本文将详细介绍如何在我们平台上快速开通证券账户。
              </p>
              
              <h2 className="text-2xl font-bold mt-8 mb-4">准备材料</h2>
              <ul className="list-disc list-inside space-y-2 text-base-content/80">
                <li>身份证原件</li>
                <li>本人银行卡（支持主流银行）</li>
                <li>手机号码（用于接收验证码）</li>
                <li>电子邮箱</li>
              </ul>
              
              <h2 className="text-2xl font-bold mt-8 mb-4">开户步骤</h2>
              <ol className="list-decimal list-inside space-y-3 text-base-content/80">
                <li>登录系统后，点击左侧菜单的"券商服务"</li>
                <li>在券商列表中选择合适的券商</li>
                <li>点击"开始开户"按钮</li>
                <li>填写基本信息（姓名、身份证号、联系方式等）</li>
                <li>完成风险测评问卷</li>
                <li>等待审核（通常1-3个工作日）</li>
              </ol>
              
              <h2 className="text-2xl font-bold mt-8 mb-4">注意事项</h2>
              <div className="alert alert-warning">
                <span className="iconify" data-icon="heroicons:exclamation-triangle" data-width="20"></span>
                <div>
                  <p>• 请确保提供的信息真实有效</p>
                  <p>• 开户过程中请保持手机畅通</p>
                  <p>• 银行卡必须是本人实名认证的银行卡</p>
                </div>
              </div>
            </div>
            
            <div className="divider my-8"></div>
            
            {/* 反馈 */}
            <div className="text-center">
              <p className="text-lg font-medium mb-4">这篇文章对您有帮助吗？</p>
              <div className="flex justify-center gap-4">
                <button
                  className={`btn ${helpful === true ? 'btn-success' : 'btn-outline'}`}
                  onClick={() => handleFeedback(true)}
                >
                  <span className="iconify mr-2" data-icon="heroicons:hand-thumb-up" data-width="20"></span>
                  有帮助
                </button>
                <button
                  className={`btn ${helpful === false ? 'btn-error' : 'btn-outline'}`}
                  onClick={() => handleFeedback(false)}
                >
                  <span className="iconify mr-2" data-icon="heroicons:hand-thumb-down" data-width="20"></span>
                  没帮助
                </button>
              </div>
              {helpful !== null && (
                <p className="text-sm text-base-content/60 mt-4">感谢您的反馈！</p>
              )}
            </div>
          </div>
        </article>
        
        {/* 相关文章 */}
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">相关文章</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/help/2')}>
              <div className="card-body">
                <h4 className="card-title text-base">忘记登录密码怎么办？</h4>
                <p className="text-sm text-base-content/70">了解如何重置您的登录密码...</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/help/3')}>
              <div className="card-body">
                <h4 className="card-title text-base">如何进行股票交易？</h4>
                <p className="text-sm text-base-content/70">详细的股票交易流程说明...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpDetailPage;

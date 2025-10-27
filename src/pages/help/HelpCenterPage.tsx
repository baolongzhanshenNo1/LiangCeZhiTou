/**
 * 帮助中心页面
 * 
 * 功能：
 * - 搜索帮助文档
 * - 常见问题分类
 * - FAQ列表
 * - 联系客服入口
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const HelpCenterPage = () => {
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: '全部', icon: 'heroicons:squares-2x2' },
    { id: 'account', name: '账户相关', icon: 'heroicons:user-circle' },
    { id: 'trading', name: '交易问题', icon: 'heroicons:arrow-path' },
    { id: 'payment', name: '资金问题', icon: 'heroicons:credit-card' },
    { id: 'security', name: '安全设置', icon: 'heroicons:shield-check' }
  ];
  
  const faqs: FAQItem[] = [
    {
      id: 1,
      question: '如何开通证券账户？',
      answer: '您可以通过"券商服务"菜单选择合适的券商，点击"开始开户"按钮，按照提示完成在线开户流程。通常需要准备身份证、银行卡等材料。',
      category: 'account'
    },
    {
      id: 2,
      question: '忘记登录密码怎么办？',
      answer: '在登录页面点击"忘记密码"链接，通过手机验证码或邮箱验证的方式重置密码。请确保您的手机号或邮箱是已验证的。',
      category: 'account'
    },
    {
      id: 3,
      question: '如何进行股票交易？',
      answer: '登录后点击"交易"菜单，搜索或输入股票代码，选择买入或卖出，输入交易数量和价格，确认后提交订单即可。',
      category: 'trading'
    },
    {
      id: 4,
      question: '交易手续费是多少？',
      answer: '不同券商的手续费标准不同，一般包括佣金、印花税和过户费。具体费率请在"券商选择"页面查看各券商的费率说明。',
      category: 'trading'
    },
    {
      id: 5,
      question: '如何充值到资金账户？',
      answer: '在"账户总览"页面点击"充值"按钮，选择银行卡，输入充值金额，完成银行转账即可。一般1-3个工作日到账。',
      category: 'payment'
    },
    {
      id: 6,
      question: '如何设置交易密码？',
      answer: '进入"系统设置"页面，选择"安全设置"选项，点击"修改交易密码"，输入原密码和新密码即可完成修改。',
      category: 'security'
    }
  ];
  
  const filteredFAQs = faqs.filter(faq => {
    const matchCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchSearch = !searchQuery || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });
  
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
          <li>帮助中心</li>
        </ul>
      </div>
      
      {/* 页面标题 */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-3">帮助中心</h1>
        <p className="text-base-content/70">
          搜索常见问题或浏览帮助文档，我们随时为您提供支持。
        </p>
      </div>
      
      {/* 搜索框 */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="join w-full">
          <input
            type="text"
            className="input input-bordered join-item flex-1"
            placeholder="搜索问题或关键词..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="btn btn-primary join-item">
            <span className="iconify" data-icon="heroicons:magnifying-glass" data-width="20"></span>
            <span>搜索</span>
          </button>
        </div>
      </div>
      
      {/* 快捷入口 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/help/support')}>
          <div className="card-body items-center text-center">
            <span className="iconify text-primary mb-2" data-icon="heroicons:chat-bubble-left-right" data-width="48"></span>
            <h3 className="card-title text-lg">在线客服</h3>
            <p className="text-sm text-base-content/70">实时咨询，快速响应</p>
          </div>
        </div>
        
        <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div className="card-body items-center text-center">
            <span className="iconify text-secondary mb-2" data-icon="heroicons:phone" data-width="48"></span>
            <h3 className="card-title text-lg">客服热线</h3>
            <p className="text-sm text-base-content/70">400-888-8888</p>
          </div>
        </div>
        
        <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div className="card-body items-center text-center">
            <span className="iconify text-accent mb-2" data-icon="heroicons:envelope" data-width="48"></span>
            <h3 className="card-title text-lg">邮件支持</h3>
            <p className="text-sm text-base-content/70">support@example.com</p>
          </div>
        </div>
      </div>
      
      {/* 分类选择 */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`btn btn-sm gap-2 ${
              selectedCategory === cat.id ? 'btn-primary' : 'btn-outline'
            }`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <span className="iconify" data-icon={cat.icon} data-width="16"></span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>
      
      {/* FAQ列表 */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">常见问题</h2>
        
        {filteredFAQs.length > 0 ? (
          <div className="space-y-4">
            {filteredFAQs.map((faq) => (
              <div key={faq.id} className="collapse collapse-arrow bg-base-100 shadow-sm">
                <input type="checkbox" />
                <div className="collapse-title text-lg font-medium">
                  {faq.question}
                </div>
                <div className="collapse-content">
                  <p className="text-base-content/70">{faq.answer}</p>
                  <div className="mt-4">
                    <button
                      className="btn btn-sm btn-link"
                      onClick={() => navigate(`/help/${faq.id}`)}
                    >
                      查看详情
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <span className="iconify text-base-content/30 mb-4" data-icon="heroicons:magnifying-glass" data-width="64"></span>
            <p className="text-base-content/60">未找到相关问题，请尝试其他关键词或联系客服</p>
          </div>
        )}
      </div>
      
      {/* 底部提示 */}
      <div className="max-w-4xl mx-auto mt-8">
        <div className="alert alert-info">
          <span className="iconify" data-icon="heroicons:information-circle" data-width="20"></span>
          <div>
            <h3 className="font-bold">找不到答案？</h3>
            <div className="text-sm">
              您可以通过在线客服、客服热线或邮件联系我们，我们会尽快为您解答。
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenterPage;

/**
 * 登录/注册首页 - Landing Page
 * 
 * 功能：
 * - 英雄区（Hero Section）展示平台核心价值
 * - 核心功能展示（轮播卡片）
 * - 常见问题（FAQ折叠面板）
 * - 合作伙伴展示
 * - 完整页脚
 */

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

interface FeatureCard {
  icon: string;
  iconColor: string;
  bgColor: string;
  title: string;
  description: string;
}

const LandingPage = () => {
  const navigate = useNavigate();
  const [currentCarouselIndex, setCurrentCarouselIndex] = useState(0);
  
  // 功能卡片数据
  const featurePages: FeatureCard[][] = [
    [
      {
        icon: 'heroicons:chart-bar',
        iconColor: 'text-primary',
        bgColor: 'bg-primary/10',
        title: '实时行情',
        description: '获取全球市场的实时数据和分析，把握每一个投资机会'
      },
      {
        icon: 'heroicons:arrows-right-left',
        iconColor: 'text-secondary',
        bgColor: 'bg-secondary/10',
        title: '智能交易',
        description: '基于AI的交易建议和一键下单功能，高效便捷的交易体验'
      },
      {
        icon: 'heroicons:document-chart-bar',
        iconColor: 'text-accent',
        bgColor: 'bg-accent/10',
        title: '专业分析',
        description: '技术分析工具和专业研报，助您做出更明智的投资决策'
      }
    ],
    [
      {
        icon: 'heroicons:user-group',
        iconColor: 'text-primary',
        bgColor: 'bg-primary/10',
        title: '社区互动',
        description: '与专业投资者交流，分享投资心得和策略，共同成长'
      },
      {
        icon: 'heroicons:shield-check',
        iconColor: 'text-secondary',
        bgColor: 'bg-secondary/10',
        title: '安全保障',
        description: '银行级安全加密技术，保障您的资金和个人信息安全'
      },
      {
        icon: 'heroicons:academic-cap',
        iconColor: 'text-accent',
        bgColor: 'bg-accent/10',
        title: '投资学院',
        description: '专业的投资课程和知识库，帮助您更好地理解市场'
      }
    ]
  ];
  
  // 合作伙伴数据
  const partners = [
    { name: '合作银行', image: 'placehold.co/180x80.png?text=Partner+Bank' },
    { name: '证券公司', image: 'placehold.co/180x80.png?text=Securities+Firm' },
    { name: '资产管理公司', image: 'placehold.co/180x80.png?text=Asset+Management' },
    { name: '技术合作伙伴', image: 'placehold.co/180x80.png?text=Tech+Partner' }
  ];
  
  // 常见问题数据
  const faqs = [
    {
      icon: 'heroicons:question-mark-circle',
      question: '如何开始使用平台？',
      answer: '注册账号后，您需要完成身份验证和开户流程。这个过程通常需要1-2个工作日。完成后，您可以充值资金并开始交易。我们提供详细的新手指南和在线客服支持，帮助您快速上手。'
    },
    {
      icon: 'heroicons:shield-check',
      question: '平台的资金安全如何保障？',
      answer: '我们采用银行级别的SSL加密技术保护您的交易和个人数据。客户资金存放在独立的托管账户，与公司运营资金完全隔离。此外，我们还提供双重认证登录和异常交易监控等多重安全措施。'
    },
    {
      icon: 'heroicons:currency-dollar',
      question: '交易手续费如何计算？',
      answer: '我们的手续费根据不同的交易品种和账户类型有所不同。股票交易一般收取0.03%-0.08%的手续费，期货和外汇则根据点差收费。VIP用户可享受更优惠的费率。您可以在交易前查看每笔交易的预估费用。'
    },
    {
      icon: 'heroicons:device-phone-mobile',
      question: '是否提供手机APP？',
      answer: '是的，我们提供iOS和Android版本的移动应用，功能与网页版基本一致。您可以在App Store或Google Play商店搜索"金融交易平台"下载，也可以通过我们的网站扫码直接下载安装。'
    }
  ];
  
  // 轮播控制
  const handleCarouselPrev = () => {
    setCurrentCarouselIndex((prev) => 
      prev === 0 ? featurePages.length - 1 : prev - 1
    );
  };
  
  const handleCarouselNext = () => {
    setCurrentCarouselIndex((prev) => 
      (prev + 1) % featurePages.length
    );
  };
  
  const handleCarouselDot = (index: number) => {
    setCurrentCarouselIndex(index);
  };
  
  return (
    <div className="min-h-screen bg-base-100 flex flex-col">
      {/* Hero Section */}
      <div 
        className="w-full relative"
        style={{
          backgroundImage: 'url(https://placehold.co/1440x600.png?text=Financial+Trading+Platform+Background)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="hero-bg-overlay w-full h-full absolute top-0 left-0"></div>
        <div className="hero min-h-[600px] relative">
          <div className="hero-content text-center text-white py-24">
            <div className="max-w-3xl">
              <h1 className="text-5xl font-bold mb-6">
                智能金融交易平台
              </h1>
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                专业的投资分析工具，实时市场数据和个性化投资建议，助您把握每一次交易机会
              </p>
              <div className="flex justify-center gap-4">
                <button 
                  className="btn btn-primary btn-lg"
                  onClick={() => navigate('/login')}
                >
                  立即登录
                </button>
                <button 
                  className="btn btn-accent btn-lg"
                  onClick={() => navigate('/register')}
                >
                  免费注册
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="section-spacing bg-base-200">
        <div className="container mx-auto px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">核心功能</h2>
            <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
              我们提供全面的交易工具和服务，满足各类投资者的需求
            </p>
          </div>
          
          {/* Carousel */}
          <div className="carousel w-full">
            {featurePages.map((page, pageIndex) => (
              <div 
                key={pageIndex}
                className={`carousel-item w-full ${pageIndex === currentCarouselIndex ? '' : 'hidden'}`}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                  {page.map((feature, index) => (
                    <div 
                      key={index}
                      className="card bg-base-100 shadow-md feature-card"
                    >
                      <div className="card-body items-center text-center">
                        <div className={`w-16 h-16 flex items-center justify-center rounded-full ${feature.bgColor} mb-4`}>
                          <span 
                            className={`iconify feature-icon ${feature.iconColor}`}
                            data-icon={feature.icon}
                            data-width="32"
                          ></span>
                        </div>
                        <h3 className="card-title text-xl mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-base-content/70">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Carousel Controls */}
          <div className="flex justify-center w-full py-6 gap-4">
            <button 
              className="btn btn-circle btn-sm btn-primary"
              onClick={handleCarouselPrev}
            >
              <span className="iconify" data-icon="heroicons:chevron-left" data-width="20"></span>
            </button>
            <div className="flex gap-2">
              {featurePages.map((_, index) => (
                <button 
                  key={index}
                  className={`btn btn-circle btn-xs ${
                    index === currentCarouselIndex ? 'btn-primary' : 'btn-outline'
                  }`}
                  onClick={() => handleCarouselDot(index)}
                ></button>
              ))}
            </div>
            <button 
              className="btn btn-circle btn-sm btn-primary"
              onClick={handleCarouselNext}
            >
              <span className="iconify" data-icon="heroicons:chevron-right" data-width="20"></span>
            </button>
          </div>
          
          {/* Partners Section */}
          <div className="mt-24">
            <h3 className="text-2xl font-bold text-center mb-8">
              信任伙伴
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
              {partners.map((partner, index) => (
                <div 
                  key={index}
                  className="w-32 h-16 flex items-center justify-center"
                >
                  <img 
                    alt={partner.name}
                    className="max-w-full max-h-full"
                    src={`https://${partner.image}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <div className="section-spacing bg-base-100">
        <div className="container mx-auto px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">常见问题</h2>
            <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
              我们收集了用户最常问的问题，希望能帮助您更好地了解我们的平台
            </p>
          </div>
          
          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="collapse collapse-arrow bg-base-200 mb-4 rounded-md"
              >
                <input 
                  type="radio" 
                  name="faq-accordion" 
                  defaultChecked={index === 0}
                />
                <div className="collapse-title text-lg font-medium flex items-center">
                  <span 
                    className="iconify text-primary mr-2" 
                    data-icon={faq.icon}
                    data-width="24"
                  ></span>
                  <span>{faq.question}</span>
                </div>
                <div className="collapse-content">
                  <p className="py-2">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* More Help Button */}
          <div className="text-center mt-12">
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => navigate('/help')}
            >
              <span className="iconify mr-2" data-icon="heroicons:chat-bubble-left-right" data-width="20"></span>
              <span>查看更多帮助</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="footer bg-base-200 text-base-content border-t border-base-300 mt-auto">
        <div className="container mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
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
            
            {/* Products */}
            <div className="space-y-4">
              <h3 className="font-semibold text-base-content">产品服务</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/market" className="link link-hover">实时行情</Link></li>
                <li><Link to="/trade" className="link link-hover">在线交易</Link></li>
                <li><Link to="/analysis" className="link link-hover">分析工具</Link></li>
                <li><Link to="/tools/ai-analysis" className="link link-hover">AI智能诊股</Link></li>
              </ul>
            </div>
            
            {/* Learning */}
            <div className="space-y-4">
              <h3 className="font-semibold text-base-content">投资学习</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/news" className="link link-hover">财经资讯</Link></li>
                <li><Link to="/education/videos" className="link link-hover">投教视频</Link></li>
                <li><Link to="/community" className="link link-hover">投资社区</Link></li>
                <li><Link to="/competition" className="link link-hover">投资大赛</Link></li>
              </ul>
            </div>
            
            {/* Help */}
            <div className="space-y-4">
              <h3 className="font-semibold text-base-content">帮助支持</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/help" className="link link-hover">帮助中心</Link></li>
                <li><Link to="/help/support" className="link link-hover">在线客服</Link></li>
                <li><Link to="/broker/selection" className="link link-hover">券商开户</Link></li>
                <li><a href="#" className="link link-hover">联系我们</a></li>
              </ul>
            </div>
          </div>
          
          {/* Bottom Info */}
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
      
      {/* Custom Styles */}
      <style>{`
        /* Hero背景遮罩 */
        .hero-bg-overlay {
          background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4));
        }
        
        /* 功能卡片悬停效果 */
        .feature-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
        }
        
        /* 功能图标悬停 */
        .feature-icon {
          transition: transform 0.2s ease;
        }
        
        .feature-card:hover .feature-icon {
          transform: scale(1.1);
        }
        
        /* 按钮悬停效果 */
        .btn {
          transition: background-color 0.2s ease, transform 0.1s ease;
        }
        
        .btn:hover {
          transform: translateY(-1px);
        }
        
        /* 折叠面板动画 */
        .collapse-arrow .collapse-title:after {
          transition: transform 0.2s ease-in-out;
        }
        
        /* 区块间距 */
        .section-spacing {
          padding-top: 64px;
          padding-bottom: 64px;
        }
        
        /* Footer链接悬停 */
        .link:hover {
          color: var(--color-primary);
        }
        
        .btn-circle:hover {
          background-color: var(--color-primary);
          color: var(--color-primary-content);
        }
      `}</style>
    </div>
  );
};

export default LandingPage;

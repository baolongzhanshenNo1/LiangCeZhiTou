/**
 * 登录页面
 * 
 * 功能：
 * - 用户登录表单
 * - 密码显示/隐藏
 * - 记住我功能
 * - 多因子验证（MFA）
 * - 社交账号登录
 * - 完整的页脚
 */

import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useAuthStore();
  
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showMFA, setShowMFA] = useState(false);
  const [mfaCode, setMfaCode] = useState('');
  const [trustDevice, setTrustDevice] = useState(false);
  const [countdown, setCountdown] = useState(0);
  
  // 清除错误信息
  useEffect(() => {
    return () => clearError();
  }, [clearError]);
  
  // 验证码倒计时
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // 模拟登录流程
      await login(account, password, remember);
      
      // 模拟：如果是新设备或需要验证，显示MFA
      if (!showMFA && !trustDevice) {
        setShowMFA(true);
        return;
      }
      
      // 登录成功，跳转到仪表盘
      navigate('/dashboard');
    } catch (err) {
      // Error is handled by store
      console.error('Login error:', err);
    }
  };
  
  const handleSendMFACode = () => {
    if (countdown > 0) return;
    
    // 模拟发送验证码
    setCountdown(60);
    // TODO: 实际调用API发送验证码
    console.log('发送验证码到:', account);
  };
  
  const handleSocialLogin = (platform: string) => {
    // TODO: 实现社交登录
    console.log(`使用 ${platform} 登录`);
  };
  
  return (
    <div className="min-h-screen bg-base-200 flex flex-col">
      <div className="container mx-auto px-8 py-8 flex flex-col flex-1">
        {/* Logo Header */}
        <div className="flex flex-col items-center justify-center mb-8">
          <div 
            className="w-64 mb-4 cursor-pointer" 
            onClick={() => navigate('/landing')}
          >
            <img 
              alt="量策智投 Logo - 蓝色专业金融风格logo，文字与图形组合" 
              className="w-full h-auto" 
              src="https://placehold.co/256x64.png?text=LiangCe+ZhiTou+Logo"
            />
          </div>
          <h1 className="text-2xl font-medium text-base-content">欢迎登录量策智投</h1>
        </div>
        
        {/* Login Form */}
        <div className="flex justify-center mb-8">
          <div className="w-full max-w-md">
            <div className="card bg-base-100 shadow-lg">
              <div className="card-body p-8">
                {/* Security Tip */}
                <div className="security-tip rounded px-4 py-3 mb-6 text-sm flex items-start">
                  <span className="iconify text-info mr-2 mt-0.5 flex-shrink-0" data-icon="heroicons:shield-check" data-width="20"></span>
                  <p className="text-base-content/80">
                    请确保您在安全网络环境下登录，并警惕仿冒网站和钓鱼链接。量策智投不会以任何理由向您索要密码或验证码。
                  </p>
                </div>
                
                {/* Error Alert */}
                {error && (
                  <div className="alert alert-error mb-4">
                    <span className="iconify" data-icon="heroicons:exclamation-circle" data-width="20"></span>
                    <span>{error}</span>
                  </div>
                )}
                
                <form onSubmit={handleSubmit}>
                  {/* Account Input */}
                  <div className="form-control w-full mb-4">
                    <label className="label">
                      <span className="label-text font-medium">账号</span>
                    </label>
                    <input 
                      type="text" 
                      placeholder="手机号/邮箱" 
                      className="input input-bordered w-full input-focus-effect"
                      value={account}
                      onChange={(e) => setAccount(e.target.value)}
                      required
                      autoFocus
                    />
                  </div>
                  
                  {/* Password Input */}
                  <div className="form-control w-full mb-4">
                    <label className="label">
                      <span className="label-text font-medium">密码</span>
                    </label>
                    <div className="relative">
                      <input 
                        type={showPassword ? 'text' : 'password'}
                        placeholder="请输入登录密码" 
                        className="input input-bordered w-full pr-10 input-focus-effect"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                      <button 
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <span 
                          className="iconify text-base-content/60" 
                          data-icon={showPassword ? 'heroicons:eye-slash' : 'heroicons:eye'}
                          data-width="20"
                        ></span>
                      </button>
                    </div>
                  </div>
                  
                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between mb-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="checkbox checkbox-sm checkbox-primary"
                        checked={remember}
                        onChange={(e) => setRemember(e.target.checked)}
                      />
                      <span className="text-sm">记住我</span>
                    </label>
                    <Link 
                      to="/password-recovery" 
                      className="text-sm text-primary hover-underline-animation"
                    >
                      忘记密码？
                    </Link>
                  </div>
                  
                  {/* MFA Section */}
                  {showMFA && (
                    <div className="mb-6 p-4 bg-base-200 rounded-lg">
                      <div className="form-control w-full mb-4">
                        <label className="label">
                          <span className="label-text font-medium">验证码</span>
                        </label>
                        <div className="join w-full">
                          <input 
                            type="text" 
                            placeholder="短信验证码" 
                            className="input input-bordered join-item flex-1 input-focus-effect"
                            value={mfaCode}
                            onChange={(e) => setMfaCode(e.target.value)}
                            maxLength={6}
                          />
                          <button 
                            type="button" 
                            className="btn btn-primary join-item whitespace-nowrap"
                            onClick={handleSendMFACode}
                            disabled={countdown > 0}
                          >
                            {countdown > 0 ? `${countdown}秒后重发` : '获取验证码'}
                          </button>
                        </div>
                      </div>
                      
                      {/* Trust Device Option */}
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                          type="checkbox" 
                          className="checkbox checkbox-sm checkbox-secondary"
                          checked={trustDevice}
                          onChange={(e) => setTrustDevice(e.target.checked)}
                        />
                        <span className="text-sm">信任此设备（30天内免验证）</span>
                      </label>
                    </div>
                  )}
                  
                  {/* Login Button */}
                  <button 
                    type="submit"
                    className={`btn btn-primary w-full mb-4 h-12 ${isLoading ? 'loading' : ''}`}
                    disabled={isLoading}
                  >
                    {!isLoading && <span className="text-base">登录</span>}
                  </button>
                  
                  {/* Register Link */}
                  <div className="text-center">
                    <span className="text-sm">还没有账号？</span>
                    <Link 
                      to="/register" 
                      className="text-sm text-primary hover-underline-animation ml-1"
                    >
                      去注册
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        
      {/* Social Login */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-full max-w-xs">
          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-base-300"></div>
            <span className="px-4 text-sm text-base-content/60">社交账号登录</span>
            <div className="flex-1 h-px bg-base-300"></div>
          </div>
          
          {/* Social Login Buttons */}
          <div className="flex justify-center gap-6">
            <button 
              type="button"
              className="btn btn-circle btn-lg border-none social-btn"
              style={{ backgroundColor: '#07C160' }}
              onClick={() => handleSocialLogin('微信')}
              title="微信登录"
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#06AB51'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#07C160'}
            >
              <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
              </svg>
            </button>
            <button 
              type="button"
              className="btn btn-circle btn-lg border-none social-btn"
              style={{ backgroundColor: '#12B7F5' }}
              onClick={() => handleSocialLogin('QQ')}
              title="QQ登录"
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0FA3DA'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#12B7F5'}
            >
              <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.395 15.035a39.548 39.548 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.528 4.632 17.78 0 12 0S4.472 4.632 4.472 9.241c0 .274.013.804.014.836l-1.08 2.695a38.97 38.97 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673.54.065 1.6-2.081 1.6-2.081 0 1.815.857 3.298 2.242 4.035-.399.329-.805.824-.927 1.483-.141.761-.027 1.39.801 1.39 1.443 0 3.256-1.203 3.256-1.203a15.15 15.15 0 0 0 2.713.235c.944 0 1.897-.078 2.846-.235 0 0 1.812 1.203 3.255 1.203.828 0 .942-.629.801-1.39-.121-.659-.528-1.154-.927-1.483 1.385-.737 2.242-2.22 2.242-4.035 0 0 1.06 2.146 1.6 2.081.252-.03.583-1.39-.438-4.673z"/>
              </svg>
            </button>
            <button 
              type="button"
              className="btn btn-circle btn-lg border-none social-btn"
              style={{ backgroundColor: '#E6162D' }}
              onClick={() => handleSocialLogin('微博')}
              title="微博登录"
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#CC1226'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#E6162D'}
            >
              <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.737 5.443h-.002zm8.859-3.846c-.336-.108-.562-.178-.388-.646.376-.974.414-1.814.019-2.419-.741-1.129-2.765-1.067-5.081-.041 0 0-.728.331-.54-.271.144-.595.122-1.096-.123-1.385-.558-.654-2.04-.619-4.162.099-1.577.533-3.278 1.261-4.791 2.315-2.244 1.563-3.523 3.248-3.523 4.884 0 2.879 3.699 4.631 7.313 4.631 4.741 0 7.893-2.752 7.893-4.937-.001-.967-.801-1.508-1.617-1.776v.546zm-4.164-6.623c.186.03.326.056.534.08-.214-1.585-1.555-2.703-3.227-2.703-1.671 0-2.881 1.116-2.881 2.702 0 1.587 1.21 2.702 2.881 2.702 1.672 0 3.013-1.115 3.227-2.703l-.534-.08c.186.03.326.056.534.08zm4.714-4.045c-.898-.93-2.165-1.257-3.351-.995-.188.044-.306.233-.261.42.044.187.234.306.421.261 1.004-.224 2.081.051 2.839.847.76.798 1.011 1.865.787 2.873-.044.188.075.377.261.421.186.045.377-.075.421-.261.292-1.243-.026-2.56-.984-3.486l-.133-.08zm2.842-2.641c-1.796-1.862-4.372-2.523-6.715-2.008-.306.068-.5.38-.433.688.067.308.379.497.684.431 2.022-.446 4.268.127 5.821 1.74 1.554 1.612 2.071 3.85 1.625 5.877-.068.308.127.618.434.685.304.069.617-.125.684-.432.52-2.35-.077-4.914-1.893-6.843l-.207-.138z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      </div>
      
      {/* Footer */}
      <footer className="footer bg-base-200 text-base-content border-t border-base-300 mt-auto">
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
              <Link to="/help" className="link link-hover">帮助中心</Link>
              <a href="#" className="link link-hover">隐私政策</a>
              <a href="#" className="link link-hover">服务条款</a>
            </div>
          </div>
        </div>
      </footer>
      
      {/* Custom Styles */}
      <style>{`
        .input-focus-effect:focus {
          border-color: var(--color-primary) !important;
          box-shadow: 0 0 0 1px var(--color-primary);
          transition: all 150ms ease-in-out;
        }
        
        .social-btn:hover {
          transform: scale(1.05);
        }
        
        .social-btn:active {
          transform: scale(0.95);
        }
        
        .hover-underline-animation {
          display: inline-block;
          position: relative;
        }
        
        .hover-underline-animation::after {
          content: '';
          position: absolute;
          width: 100%;
          transform: scaleX(0);
          height: 1px;
          bottom: 0;
          left: 0;
          background-color: var(--color-primary);
          transform-origin: bottom right;
          transition: transform 150ms ease-out;
        }
        
        .hover-underline-animation:hover::after {
          transform: scaleX(1);
          transform-origin: bottom left;
        }
        
        .security-tip {
          border-left: 3px solid var(--color-info);
          background-color: rgba(23, 162, 184, 0.1);
        }
      `}</style>
    </div>
  );
};

export default LoginPage;


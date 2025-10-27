/**
 * 用户注册页面
 * 
 * 功能：
 * - 手机号/邮箱切换注册
 * - 验证码发送和倒计时
 * - 密码强度检测
 * - 密码显示/隐藏切换
 * - 表单验证
 * - 注册进度条
 * - Toast提示
 */

import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';

type RegisterType = 'phone' | 'email';
type PasswordStrength = 'weak' | 'medium' | 'strong';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError } = useAuthStore();
  
  // 表单状态
  const [registerType, setRegisterType] = useState<RegisterType>('phone');
  const [contact, setContact] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // 验证码倒计时
  const [countdown, setCountdown] = useState(0);
  const [canSendCaptcha, setCanSendCaptcha] = useState(true);
  
  // 密码强度
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>('weak');
  const [passwordStrengthText, setPasswordStrengthText] = useState('密码至少包含8个字符、大小写字母、数字和特殊符号');
  const [passwordStrengthWidth, setPasswordStrengthWidth] = useState(0);
  
  // 错误提示
  const [errors, setErrors] = useState({
    contact: '',
    captcha: '',
    password: '',
    confirmPassword: ''
  });
  
  // Toast提示
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  // 清除错误
  useEffect(() => {
    return () => clearError();
  }, [clearError]);
  
  // 验证码倒计时
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setCanSendCaptcha(true);
    }
  }, [countdown]);
  
  // 密码强度检测
  useEffect(() => {
    if (!password) {
      setPasswordStrengthWidth(0);
      setPasswordStrengthText('密码至少包含8个字符、大小写字母、数字和特殊符号');
      return;
    }
    
    let strength = 0;
    let feedback = '';
    
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    
    // 上限为100%
    strength = Math.min(strength, 100);
    setPasswordStrengthWidth(strength);
    
    // 根据强度更新提示
    if (strength < 25) {
      setPasswordStrength('weak');
      feedback = '密码太弱，请重新设置';
    } else if (strength < 75) {
      setPasswordStrength('weak');
      feedback = '密码强度弱';
    } else if (strength < 100) {
      setPasswordStrength('medium');
      feedback = '密码强度中等';
    } else {
      setPasswordStrength('strong');
      feedback = '密码强度高';
    }
    
    setPasswordStrengthText(feedback);
  }, [password]);
  
  // 发送验证码
  const handleSendCaptcha = () => {
    if (!canSendCaptcha || countdown > 0) return;
    
    // 验证联系方式
    const isValid = validateContact();
    if (!isValid) return;
    
    // 模拟发送验证码
    setCountdown(60);
    setCanSendCaptcha(false);
    showToastMessage('验证码已发送，请查收');
    
    // TODO: 实际调用API发送验证码
    console.log(`发送验证码到 ${registerType}: ${contact}`);
  };
  
  // 验证联系方式
  const validateContact = (): boolean => {
    if (!contact) {
      setErrors(prev => ({
        ...prev,
        contact: registerType === 'phone' ? '请输入手机号' : '请输入邮箱'
      }));
      return false;
    }
    
    if (registerType === 'phone' && !/^1[3-9]\d{9}$/.test(contact)) {
      setErrors(prev => ({ ...prev, contact: '请输入正确的手机号' }));
      return false;
    }
    
    if (registerType === 'email' && !/^[\w-]+@[\w-]+\.\w+$/.test(contact)) {
      setErrors(prev => ({ ...prev, contact: '请输入正确的邮箱' }));
      return false;
    }
    
    setErrors(prev => ({ ...prev, contact: '' }));
    return true;
  };
  
  // 显示Toast提示
  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };
  
  // 表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    let isValid = true;
    const newErrors = {
      contact: '',
      captcha: '',
      password: '',
      confirmPassword: ''
    };
    
    // 验证联系方式
    if (!contact) {
      newErrors.contact = registerType === 'phone' ? '请输入手机号' : '请输入邮箱';
      isValid = false;
    } else if (registerType === 'phone' && !/^1[3-9]\d{9}$/.test(contact)) {
      newErrors.contact = '请输入正确的手机号';
      isValid = false;
    } else if (registerType === 'email' && !/^[\w-]+@[\w-]+\.\w+$/.test(contact)) {
      newErrors.contact = '请输入正确的邮箱';
      isValid = false;
    }
    
    // 验证验证码
    if (!captcha) {
      newErrors.captcha = '验证码不能为空';
      isValid = false;
    }
    
    // 验证密码
    if (password.length < 8) {
      newErrors.password = '密码至少包含8个字符';
      isValid = false;
    }
    
    // 验证确认密码
    if (password !== confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致';
      isValid = false;
    }
    
    setErrors(newErrors);
    
    if (!isValid) return;
    
    try {
      // 调用注册API
      await register({
        username: contact,
        email: registerType === 'email' ? contact : '',
        phone: registerType === 'phone' ? contact : '',
        password,
        confirmPassword,
        agreementAccepted: true
      });
      
      // 注册成功，跳转到仪表盘
      showToastMessage('注册成功！');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      // Error is handled by store
      console.error('Register error:', err);
    }
  };
  
  const getStrengthBarColor = () => {
    if (passwordStrength === 'strong') return 'bg-success';
    if (passwordStrength === 'medium') return 'bg-warning';
    return 'bg-error';
  };
  
  return (
    <div className="min-h-screen bg-base-200 flex flex-col">
      <div className="container mx-auto px-8 py-8 flex flex-col flex-1">
        {/* Logo Header */}
        <div className="flex items-center justify-center mb-8">
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => navigate('/landing')}
          >
            <img 
              alt="量策智投 Logo" 
              className="w-10 h-10" 
              src="https://placehold.co/40x40.png?text=Logo"
            />
            <span className="text-2xl font-bold text-primary">量策智投</span>
          </div>
        </div>
        
        {/* Register Form */}
        <div className="flex justify-center items-center flex-1">
          <div className="register-card card w-full max-w-lg bg-base-100 shadow-xl">
            <div className="card-body p-8">
              {/* Card Title */}
              <h2 className="card-title text-2xl font-bold text-center w-full mb-6">
                用户注册
              </h2>
              
              {/* Progress Steps */}
              <ul className="steps steps-horizontal w-full mb-8">
                <li className="step step-primary">验证手机号/邮箱</li>
                <li className="step">设置密码</li>
                <li className="step">完成注册</li>
              </ul>
              
              {/* Register Type Tabs */}
              <div className="register-tabs tabs tabs-boxed bg-base-200 rounded-lg mb-6">
                <button 
                  type="button"
                  className={`tab flex-1 ${registerType === 'phone' ? 'tab-active' : ''}`}
                  onClick={() => {
                    setRegisterType('phone');
                    setContact('');
                    setErrors(prev => ({ ...prev, contact: '' }));
                  }}
                >
                  <span className="iconify mr-2" data-icon="heroicons:device-phone-mobile" data-width="20"></span>
                  <span>手机号注册</span>
                </button>
                <button 
                  type="button"
                  className={`tab flex-1 ${registerType === 'email' ? 'tab-active' : ''}`}
                  onClick={() => {
                    setRegisterType('email');
                    setContact('');
                    setErrors(prev => ({ ...prev, contact: '' }));
                  }}
                >
                  <span className="iconify mr-2" data-icon="heroicons:envelope" data-width="20"></span>
                  <span>邮箱注册</span>
                </button>
              </div>
              
              {/* Error Alert */}
              {error && (
                <div className="alert alert-error mb-4">
                  <span className="iconify" data-icon="heroicons:exclamation-circle" data-width="20"></span>
                  <span>{error}</span>
                </div>
              )}
              
              {/* Form */}
              <form onSubmit={handleSubmit}>
                {/* Contact Input */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text font-medium">
                      {registerType === 'phone' ? '手机号' : '邮箱'}
                    </span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2">
                      <span 
                        className="iconify text-base-content/70" 
                        data-icon={registerType === 'phone' ? 'heroicons:device-phone-mobile' : 'heroicons:envelope'}
                        data-width="20"
                      ></span>
                    </span>
                    <input 
                      type="text" 
                      placeholder={registerType === 'phone' ? '请输入手机号' : '请输入邮箱'}
                      className={`input input-bordered w-full pl-10 ${errors.contact ? 'input-error' : ''}`}
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        setErrors(prev => ({ ...prev, contact: '' }));
                      }}
                      required
                    />
                  </div>
                  {errors.contact && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.contact}</span>
                    </label>
                  )}
                </div>
                
                {/* Captcha Input */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text font-medium">验证码</span>
                  </label>
                  <div className="join w-full">
                    <input 
                      type="text" 
                      placeholder="请输入验证码"
                      className={`input input-bordered join-item w-full ${errors.captcha ? 'input-error' : ''}`}
                      value={captcha}
                      onChange={(e) => {
                        setCaptcha(e.target.value);
                        setErrors(prev => ({ ...prev, captcha: '' }));
                      }}
                      maxLength={6}
                      required
                    />
                    <button 
                      type="button"
                      className="btn btn-primary join-item w-40"
                      onClick={handleSendCaptcha}
                      disabled={!canSendCaptcha || countdown > 0}
                    >
                      {countdown > 0 ? `${countdown}秒后重发` : '发送验证码'}
                    </button>
                  </div>
                  {errors.captcha && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.captcha}</span>
                    </label>
                  )}
                </div>
                
                {/* Password Input */}
                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text font-medium">设置密码</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2">
                      <span className="iconify text-base-content/70" data-icon="heroicons:lock-closed" data-width="20"></span>
                    </span>
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      placeholder="请设置登录密码"
                      className={`input input-bordered w-full pl-10 pr-10 ${errors.password ? 'input-error' : ''}`}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setErrors(prev => ({ ...prev, password: '' }));
                      }}
                      required
                    />
                    <button 
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <span 
                        className="iconify text-base-content/70" 
                        data-icon={showPassword ? 'heroicons:eye' : 'heroicons:eye-slash'}
                        data-width="20"
                      ></span>
                    </button>
                  </div>
                  
                  {/* Password Strength Bar */}
                  <div className="mt-2 bg-base-300 rounded-full h-1 overflow-hidden">
                    <div 
                      className={`password-strength-bar ${getStrengthBarColor()} transition-all duration-300`}
                      style={{ width: `${passwordStrengthWidth}%` }}
                    ></div>
                  </div>
                  <label className="label">
                    <span className="label-text-alt">{passwordStrengthText}</span>
                  </label>
                  {errors.password && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.password}</span>
                    </label>
                  )}
                </div>
                
                {/* Confirm Password Input */}
                <div className="form-control mb-6">
                  <label className="label">
                    <span className="label-text font-medium">确认密码</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2">
                      <span className="iconify text-base-content/70" data-icon="heroicons:lock-closed" data-width="20"></span>
                    </span>
                    <input 
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="请再次输入密码"
                      className={`input input-bordered w-full pl-10 pr-10 ${errors.confirmPassword ? 'input-error' : ''}`}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        setErrors(prev => ({ ...prev, confirmPassword: '' }));
                      }}
                      required
                    />
                    <button 
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      <span 
                        className="iconify text-base-content/70" 
                        data-icon={showConfirmPassword ? 'heroicons:eye' : 'heroicons:eye-slash'}
                        data-width="20"
                      ></span>
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <label className="label">
                      <span className="label-text-alt text-error">{errors.confirmPassword}</span>
                    </label>
                  )}
                </div>
                
                {/* Register Button */}
                <button 
                  type="submit"
                  className={`btn btn-primary w-full ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {!isLoading && <span>注册并验证</span>}
                </button>
                
                {/* Login Link */}
                <div className="text-center mt-6">
                  <Link to="/login" className="link link-hover text-primary">
                    已有账号？去登录
                  </Link>
                </div>
              </form>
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
      
      {/* Toast */}
      {showToast && (
        <div className="toast toast-center toast-middle">
          <div className="alert alert-success">
            <span className="iconify" data-icon="heroicons:check-circle" data-width="24"></span>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
      
      {/* Custom Styles */}
      <style>{`
        .register-card {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: box-shadow 0.2s ease;
        }
        
        .form-control .input:focus,
        .form-control .select:focus {
          border-color: var(--color-primary);
          box-shadow: 0 0 0 2px rgba(0, 82, 204, 0.15);
        }
        
        .password-strength-bar {
          height: 4px;
          transition: width 0.3s ease, background-color 0.3s ease;
        }
        
        .register-tabs .tab {
          transition: all 0.2s ease;
          position: relative;
        }
        
        .register-tabs .tab.tab-active::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background-color: var(--color-primary);
        }
        
        .input-error {
          border-color: var(--color-error) !important;
        }
        
        .link:hover {
          color: var(--color-primary);
        }
      `}</style>
    </div>
  );
};

export default RegisterPage;

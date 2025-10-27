/**
 * 密码找回页面
 * 
 * 功能：
 * - 两步骤流程：验证身份 → 重置密码
 * - 支持邮箱/手机号验证
 * - 验证码发送和倒计时
 * - 密码显示/隐藏切换
 * - 表单验证和错误提示
 * - 成功后跳转登录
 * - 常见问题FAQ
 */

import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

type VerifyMethod = 'email' | 'phone';
type Step = 1 | 2;

const PasswordRecoveryPage = () => {
  const navigate = useNavigate();
  
  // 步骤控制
  const [currentStep, setCurrentStep] = useState<Step>(1);
  
  // 验证方式
  const [verifyMethod, setVerifyMethod] = useState<VerifyMethod>('email');
  
  // 表单数据
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // UI状态
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [countdown, setCountdown] = useState(0);
  
  // 错误提示
  const [errors, setErrors] = useState({
    email: '',
    phone: '',
    verifyCode: '',
    newPassword: '',
    confirmPassword: ''
  });
  
  // 操作提示
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  
  // 验证码倒计时
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);
  
  // 自动隐藏Alert
  useEffect(() => {
    if (alert) {
      const timer = setTimeout(() => setAlert(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [alert]);
  
  // 验证邮箱格式
  const validateEmail = (): boolean => {
    if (!email) {
      setErrors(prev => ({ ...prev, email: '请输入邮箱地址' }));
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrors(prev => ({ ...prev, email: '请输入有效的邮箱地址' }));
      return false;
    }
    
    setErrors(prev => ({ ...prev, email: '' }));
    return true;
  };
  
  // 验证手机号格式
  const validatePhone = (): boolean => {
    if (!phone) {
      setErrors(prev => ({ ...prev, phone: '请输入手机号码' }));
      return false;
    }
    
    const phoneRegex = /^1[3456789]\d{9}$/;
    if (!phoneRegex.test(phone)) {
      setErrors(prev => ({ ...prev, phone: '请输入有效的手机号码' }));
      return false;
    }
    
    setErrors(prev => ({ ...prev, phone: '' }));
    return true;
  };
  
  // 验证验证码
  const validateVerifyCode = (): boolean => {
    if (!verifyCode) {
      setErrors(prev => ({ ...prev, verifyCode: '请输入验证码' }));
      return false;
    }
    
    const codeRegex = /^\d{6}$/;
    if (!codeRegex.test(verifyCode)) {
      setErrors(prev => ({ ...prev, verifyCode: '请输入6位数字验证码' }));
      return false;
    }
    
    setErrors(prev => ({ ...prev, verifyCode: '' }));
    return true;
  };
  
  // 验证密码
  const validatePassword = (): boolean => {
    if (!newPassword) {
      setErrors(prev => ({ ...prev, newPassword: '请输入新密码' }));
      return false;
    }
    
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      setErrors(prev => ({ ...prev, newPassword: '密码至少包含8个字符，需包含字母和数字' }));
      return false;
    }
    
    setErrors(prev => ({ ...prev, newPassword: '' }));
    return true;
  };
  
  // 验证确认密码
  const validateConfirmPassword = (): boolean => {
    if (!confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: '请再次输入密码' }));
      return false;
    }
    
    if (newPassword !== confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: '两次输入的密码不一致' }));
      return false;
    }
    
    setErrors(prev => ({ ...prev, confirmPassword: '' }));
    return true;
  };
  
  // 发送验证码
  const handleSendCode = () => {
    if (countdown > 0) return;
    
    // 验证输入
    const isValid = verifyMethod === 'email' ? validateEmail() : validatePhone();
    if (!isValid) return;
    
    // 模拟发送验证码
    setCountdown(60);
    setAlert({
      type: 'success',
      message: `验证码已发送到${verifyMethod === 'email' ? '邮箱' : '手机'}，请注意查收`
    });
    
    // TODO: 实际调用API发送验证码
    console.log(`发送验证码到 ${verifyMethod}:`, verifyMethod === 'email' ? email : phone);
  };
  
  // 验证身份提交
  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证表单
    const isContactValid = verifyMethod === 'email' ? validateEmail() : validatePhone();
    const isCodeValid = validateVerifyCode();
    
    if (!isContactValid || !isCodeValid) return;
    
    // 模拟验证过程
    setIsVerifying(true);
    
    try {
      // TODO: 实际调用API验证身份
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 验证成功，进入第二步
      setCurrentStep(2);
      setAlert({
        type: 'success',
        message: '身份验证成功，请设置新密码'
      });
    } catch (error) {
      setAlert({
        type: 'error',
        message: '验证失败，请检查验证码是否正确'
      });
    } finally {
      setIsVerifying(false);
    }
  };
  
  // 重置密码提交
  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 验证表单
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();
    
    if (!isPasswordValid || !isConfirmValid) return;
    
    // 模拟提交过程
    setIsResetting(true);
    
    try {
      // TODO: 实际调用API重置密码
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 重置成功
      setAlert({
        type: 'success',
        message: '密码重置成功，3秒后将跳转到登录页面...'
      });
      
      // 3秒后跳转到登录页
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (error) {
      setAlert({
        type: 'error',
        message: '密码重置失败，请稍后重试'
      });
    } finally {
      setIsResetting(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-base-100 flex flex-col">
      {/* Breadcrumbs */}
      <div className="bg-base-200 py-2 px-8">
        <div className="text-sm breadcrumbs">
          <ul>
            <li>
              <Link to="/landing" className="flex items-center gap-1">
                <span className="iconify" data-icon="heroicons:home" data-width="16"></span>
                登录/注册首页
              </Link>
            </li>
            <li>
              <span className="flex items-center gap-1">
                <span className="iconify" data-icon="heroicons:lock-closed" data-width="16"></span>
                密码找回
              </span>
            </li>
          </ul>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 p-8 bg-base-100">
        <div className="auth-card card bg-base-100 shadow-md app-shadow max-w-md mx-auto">
          <div className="card-body">
            {/* Title */}
            <h2 className="card-title text-2xl font-bold text-center mb-6">密码找回</h2>
            
            {/* Steps Indicator */}
            <div className="steps mb-8">
              <div className={`step ${currentStep >= 1 ? 'step-primary' : ''}`}>
                <span className="step-title text-sm">验证身份</span>
              </div>
              <div className={`step ${currentStep >= 2 ? 'step-primary' : ''}`}>
                <span className="step-title text-sm">重置密码</span>
              </div>
            </div>
            
            {/* Step 1: Verify Identity */}
            {currentStep === 1 && (
              <div className="step-content">
                <form onSubmit={handleVerifySubmit} className="flex flex-col gap-6">
                  {/* Verify Method Selection */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">验证方式</span>
                    </label>
                    <div className="join w-full mb-2">
                      <input
                        type="radio"
                        name="verify-method"
                        className="join-item btn"
                        checked={verifyMethod === 'email'}
                        onChange={() => {
                          setVerifyMethod('email');
                          setErrors(prev => ({ ...prev, phone: '' }));
                        }}
                      />
                      <label className="join-item btn flex-1">邮箱验证</label>
                      <input
                        type="radio"
                        name="verify-method"
                        className="join-item btn"
                        checked={verifyMethod === 'phone'}
                        onChange={() => {
                          setVerifyMethod('phone');
                          setErrors(prev => ({ ...prev, email: '' }));
                        }}
                      />
                      <label className="join-item btn flex-1">手机号验证</label>
                    </div>
                  </div>
                  
                  {/* Email Input */}
                  {verifyMethod === 'email' && (
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">邮箱地址</span>
                      </label>
                      <input
                        type="email"
                        placeholder="请输入注册邮箱"
                        className={`input input-bordered w-full ${errors.email ? 'input-error' : ''}`}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors(prev => ({ ...prev, email: '' }));
                        }}
                        onBlur={validateEmail}
                        required
                      />
                      {errors.email && (
                        <label className="label">
                          <span className="label-text-alt text-error">{errors.email}</span>
                        </label>
                      )}
                    </div>
                  )}
                  
                  {/* Phone Input */}
                  {verifyMethod === 'phone' && (
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text font-medium">手机号码</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="请输入注册手机号"
                        className={`input input-bordered w-full ${errors.phone ? 'input-error' : ''}`}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          setErrors(prev => ({ ...prev, phone: '' }));
                        }}
                        onBlur={validatePhone}
                        required
                      />
                      {errors.phone && (
                        <label className="label">
                          <span className="label-text-alt text-error">{errors.phone}</span>
                        </label>
                      )}
                    </div>
                  )}
                  
                  {/* Verify Code Input */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">验证码</span>
                    </label>
                    <div className="join w-full">
                      <input
                        type="text"
                        placeholder="请输入验证码"
                        className={`input input-bordered join-item w-full ${errors.verifyCode ? 'input-error' : ''}`}
                        value={verifyCode}
                        onChange={(e) => {
                          setVerifyCode(e.target.value);
                          setErrors(prev => ({ ...prev, verifyCode: '' }));
                        }}
                        maxLength={6}
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-primary join-item w-40"
                        onClick={handleSendCode}
                        disabled={countdown > 0}
                      >
                        {countdown > 0 ? `${countdown}秒后重新发送` : '发送验证码'}
                      </button>
                    </div>
                    {errors.verifyCode && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.verifyCode}</span>
                      </label>
                    )}
                  </div>
                  
                  {/* Submit Button */}
                  <div className="flex flex-col gap-4 mt-2">
                    <button
                      type="submit"
                      className={`btn btn-primary w-full ${isVerifying ? 'loading' : ''}`}
                      disabled={isVerifying}
                    >
                      {!isVerifying && <span>验证身份</span>}
                    </button>
                    <div className="text-center">
                      <Link to="/login" className="link link-primary text-sm">
                        返回登录
                      </Link>
                    </div>
                  </div>
                </form>
              </div>
            )}
            
            {/* Step 2: Reset Password */}
            {currentStep === 2 && (
              <div className="step-content">
                <form onSubmit={handleResetSubmit} className="flex flex-col gap-6">
                  {/* New Password Input */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">新密码</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        placeholder="请输入新密码"
                        className={`input input-bordered w-full pr-10 ${errors.newPassword ? 'input-error' : ''}`}
                        value={newPassword}
                        onChange={(e) => {
                          setNewPassword(e.target.value);
                          setErrors(prev => ({ ...prev, newPassword: '' }));
                        }}
                        required
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-sm btn-circle"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        <span
                          className="iconify"
                          data-icon={showNewPassword ? 'heroicons:eye' : 'heroicons:eye-slash'}
                          data-width="18"
                        ></span>
                      </button>
                    </div>
                    <label className="label">
                      <span className={`label-text-alt ${errors.newPassword ? 'text-error' : 'text-info'}`}>
                        {errors.newPassword || '密码至少包含8个字符，需包含字母和数字'}
                      </span>
                    </label>
                  </div>
                  
                  {/* Confirm Password Input */}
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">确认密码</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="请再次输入新密码"
                        className={`input input-bordered w-full pr-10 ${errors.confirmPassword ? 'input-error' : ''}`}
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          setErrors(prev => ({ ...prev, confirmPassword: '' }));
                        }}
                        onBlur={validateConfirmPassword}
                        required
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-ghost btn-sm btn-circle"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        <span
                          className="iconify"
                          data-icon={showConfirmPassword ? 'heroicons:eye' : 'heroicons:eye-slash'}
                          data-width="18"
                        ></span>
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <label className="label">
                        <span className="label-text-alt text-error">{errors.confirmPassword}</span>
                      </label>
                    )}
                  </div>
                  
                  {/* Submit Button */}
                  <div className="flex flex-col gap-4 mt-2">
                    <button
                      type="submit"
                      className={`btn btn-primary w-full ${isResetting ? 'loading' : ''}`}
                      disabled={isResetting}
                    >
                      {!isResetting && <span>提交并重置密码</span>}
                    </button>
                    <div className="text-center">
                      <Link to="/login" className="link link-primary text-sm">
                        返回登录
                      </Link>
                    </div>
                  </div>
                </form>
              </div>
            )}
            
            {/* FAQ Collapse */}
            <div className="collapse collapse-plus bg-base-200 mt-8">
              <input type="checkbox" />
              <div className="collapse-title font-medium text-primary">
                常见问题
              </div>
              <div className="collapse-content">
                <div className="space-y-4">
                  <div>
                    <p className="font-medium mb-1">Q: 没有收到验证码怎么办？</p>
                    <p className="text-sm text-base-content/80">
                      A: 请检查您输入的邮箱或手机号是否正确，并确认垃圾邮件文件夹。如仍未收到，可以在60秒后重新发送。
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Q: 忘记了注册邮箱或手机号怎么办？</p>
                    <p className="text-sm text-base-content/80">
                      A: 请联系客服中心获取帮助，需要提供您的身份信息以验证账户所有权。
                    </p>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Q: 密码重置后多久生效？</p>
                    <p className="text-sm text-base-content/80">
                      A: 密码重置成功后立即生效，您可以使用新密码登录系统。
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Alert Message */}
            {alert && (
              <div className={`alert alert-${alert.type} mt-6`}>
                <span
                  className="iconify"
                  data-icon={alert.type === 'success' ? 'heroicons:check-circle' : 'heroicons:x-circle'}
                  data-width="24"
                ></span>
                <span>{alert.message}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Custom Styles */}
      <style>{`
        .auth-card {
          max-width: 480px;
          width: 100%;
        }
        
        .app-shadow {
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
        }
        
        .steps .step:before {
          height: 0.5rem;
        }
        
        .form-control .input:focus,
        .form-control .select:focus {
          outline: 2px solid var(--color-primary);
          outline-offset: 1px;
          transition: outline 0.15s ease;
        }
        
        .input-error {
          border-color: var(--color-error) !important;
        }
        
        .step-content {
          transition: opacity 0.3s ease, transform 0.3s ease;
        }
      `}</style>
    </div>
  );
};

export default PasswordRecoveryPage;

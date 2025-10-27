/**
 * 在线开户页面
 * 
 * 功能：
 * - 多步骤开户流程
 * - 基本客户信息填写
 * - 风险测评问卷
 * - 开户完成
 */

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

type Step = 1 | 2 | 3;

interface CustomerInfo {
  fullName: string;
  idType: string;
  idNumber: string;
  idExpiry: string;
  mobilePhone: string;
  email: string;
  address: string;
  occupation: string;
  annualIncome: string;
  bankName: string;
  bankAccount: string;
}

const AccountOpeningPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const broker = location.state?.broker;
  
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const totalQuestions = 10;
  
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    fullName: '',
    idType: '',
    idNumber: '',
    idExpiry: '',
    mobilePhone: '',
    email: '',
    address: '',
    occupation: '',
    annualIncome: '',
    bankName: '',
    bankAccount: ''
  });
  
  const [riskAnswers, setRiskAnswers] = useState<Record<string, string>>({});
  
  // 风险测评问题
  const riskQuestions = [
    {
      id: 1,
      question: '您的投资经验有多少年？',
      options: [
        { value: 'A', label: 'A. 没有投资经验' },
        { value: 'B', label: 'B. 1-3年' },
        { value: 'C', label: 'C. 3-5年' },
        { value: 'D', label: 'D. 5年以上' }
      ]
    },
    {
      id: 2,
      question: '您的主要收入来源是？',
      options: [
        { value: 'A', label: 'A. 工资、退休金' },
        { value: 'B', label: 'B. 生产经营所得' },
        { value: 'C', label: 'C. 投资收益' },
        { value: 'D', label: 'D. 其他' }
      ]
    },
    {
      id: 3,
      question: '您可以承受的最大亏损比例是？',
      options: [
        { value: 'A', label: 'A. 不能承受任何亏损' },
        { value: 'B', label: 'B. 10%以内' },
        { value: 'C', label: 'C. 10-30%' },
        { value: 'D', label: 'D. 30%以上' }
      ]
    }
  ];
  
  // 处理客户信息提交
  const handleCustomerInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(2);
  };
  
  // 处理风险测评提交
  const handleRiskAssessmentSubmit = () => {
    setCurrentStep(3);
  };
  
  // 处理问题回答
  const handleAnswerSelect = (questionId: number, value: string) => {
    setRiskAnswers({ ...riskAnswers, [`q${questionId}`]: value });
    
    // 自动进入下一题
    if (questionId < totalQuestions) {
      setTimeout(() => {
        setCurrentQuestion(questionId + 1);
      }, 300);
    }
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
            <button onClick={() => navigate('/broker/select')}>券商服务</button>
          </li>
          <li>在线开户</li>
        </ul>
      </div>
      
      {/* 券商信息展示 */}
      {broker && (
        <div className="alert alert-info shadow-lg mb-6">
          <span className="iconify" data-icon="heroicons:information-circle" data-width="20"></span>
          <div>
            <h3 className="font-bold">正在为您开通：{broker.name}</h3>
            <div className="text-sm">开户时间：{broker.openTime}</div>
          </div>
        </div>
      )}
      
      {/* 步骤指示器 */}
      <div className="card bg-base-100 shadow-sm mb-8">
        <div className="card-body">
          <div className="flex justify-between mb-4">
            {[1, 2, 3].map((step) => (
              <button
                key={step}
                className={`flex flex-col items-center flex-1 ${
                  currentStep >= step ? 'text-primary' : 'text-base-content/40'
                }`}
                onClick={() => currentStep > step && setCurrentStep(step as Step)}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center mb-1 ${
                    currentStep >= step
                      ? 'bg-primary text-primary-content'
                      : 'bg-base-300'
                  }`}
                >
                  {step}
                </div>
                <span className="text-sm">
                  {step === 1 ? '基本信息' : step === 2 ? '风险测评' : '完成'}
                </span>
              </button>
            ))}
          </div>
          
          {/* 进度条 */}
          <div className="w-full h-1 bg-base-300">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      {/* 步骤1: 基本客户信息 */}
      {currentStep === 1 && (
        <div className="card bg-base-100 shadow-sm mb-8">
          <div className="card-body">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <span className="iconify text-primary mr-2" data-icon="heroicons:user-circle" data-width="24"></span>
              <span>基本客户信息</span>
              <span className="text-sm font-normal text-base-content/70 ml-2">（请填写真实信息）</span>
            </h2>
            
            <form onSubmit={handleCustomerInfoSubmit} className="space-y-8">
              {/* 个人身份信息 */}
              <div className="card bg-base-200/50 shadow-sm p-6">
                <h3 className="text-lg font-medium mb-4">个人身份信息</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">姓名 *</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered"
                      placeholder="请输入您的真实姓名"
                      value={customerInfo.fullName}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, fullName: e.target.value })}
                      required
                    />
                    <label className="label">
                      <span className="label-text-alt text-base-content/70">须与证件上的姓名一致</span>
                    </label>
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">证件类型 *</span>
                    </label>
                    <select
                      className="select select-bordered"
                      value={customerInfo.idType}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, idType: e.target.value })}
                      required
                    >
                      <option value="">请选择证件类型</option>
                      <option value="idCard">身份证</option>
                      <option value="passport">护照</option>
                      <option value="hkmc">港澳通行证</option>
                      <option value="other">其他</option>
                    </select>
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">证件号码 *</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered"
                      placeholder="请输入证件号码"
                      value={customerInfo.idNumber}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, idNumber: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">证件有效期 *</span>
                    </label>
                    <input
                      type="date"
                      className="input input-bordered"
                      value={customerInfo.idExpiry}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, idExpiry: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>
              
              {/* 联系信息 */}
              <div className="card bg-base-200/50 shadow-sm p-6">
                <h3 className="text-lg font-medium mb-4">联系信息</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">手机号码 *</span>
                    </label>
                    <input
                      type="tel"
                      className="input input-bordered"
                      placeholder="请输入手机号码"
                      value={customerInfo.mobilePhone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, mobilePhone: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">电子邮箱 *</span>
                    </label>
                    <input
                      type="email"
                      className="input input-bordered"
                      placeholder="请输入电子邮箱"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="form-control col-span-1 md:col-span-2">
                    <label className="label">
                      <span className="label-text">通讯地址 *</span>
                    </label>
                    <textarea
                      className="textarea textarea-bordered h-20"
                      placeholder="请输入详细通讯地址"
                      value={customerInfo.address}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                      required
                    ></textarea>
                  </div>
                </div>
              </div>
              
              {/* 职业及收入信息 */}
              <div className="card bg-base-200/50 shadow-sm p-6">
                <h3 className="text-lg font-medium mb-4">职业及收入信息</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">职业 *</span>
                    </label>
                    <select
                      className="select select-bordered"
                      value={customerInfo.occupation}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, occupation: e.target.value })}
                      required
                    >
                      <option value="">请选择职业类型</option>
                      <option value="employee">企业员工</option>
                      <option value="executive">企业高管</option>
                      <option value="selfEmployed">个体经营</option>
                      <option value="government">政府/事业单位</option>
                      <option value="retired">退休人员</option>
                      <option value="student">学生</option>
                      <option value="other">其他</option>
                    </select>
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">年收入（人民币） *</span>
                    </label>
                    <select
                      className="select select-bordered"
                      value={customerInfo.annualIncome}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, annualIncome: e.target.value })}
                      required
                    >
                      <option value="">请选择收入范围</option>
                      <option value="below100k">10万以下</option>
                      <option value="100k-300k">10-30万</option>
                      <option value="300k-500k">30-50万</option>
                      <option value="500k-1m">50-100万</option>
                      <option value="above1m">100万以上</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {/* 银行账户信息 */}
              <div className="card bg-base-200/50 shadow-sm p-6">
                <h3 className="text-lg font-medium mb-4">银行账户信息</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">开户银行 *</span>
                    </label>
                    <select
                      className="select select-bordered"
                      value={customerInfo.bankName}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, bankName: e.target.value })}
                      required
                    >
                      <option value="">请选择开户银行</option>
                      <option value="icbc">中国工商银行</option>
                      <option value="abc">中国农业银行</option>
                      <option value="boc">中国银行</option>
                      <option value="ccb">中国建设银行</option>
                      <option value="cmb">招商银行</option>
                      <option value="other">其他银行</option>
                    </select>
                  </div>
                  
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">银行卡号 *</span>
                    </label>
                    <input
                      type="text"
                      className="input input-bordered font-mono"
                      placeholder="请输入银行卡号"
                      value={customerInfo.bankAccount}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, bankAccount: e.target.value })}
                      required
                    />
                    <label className="label">
                      <span className="label-text-alt text-base-content/70">请确保是您本人的银行卡</span>
                    </label>
                  </div>
                </div>
              </div>
              
              {/* 提交按钮 */}
              <div className="flex justify-end gap-4">
                <button type="button" className="btn btn-outline" onClick={() => navigate('/broker/select')}>
                  返回
                </button>
                <button type="submit" className="btn btn-primary">
                  下一步
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* 步骤2: 风险测评 */}
      {currentStep === 2 && (
        <div className="card bg-base-100 shadow-sm mb-8">
          <div className="card-body">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <span className="iconify text-primary mr-2" data-icon="heroicons:shield-check" data-width="24"></span>
              <span>风险测评问卷</span>
              <span className="text-sm font-normal text-base-content/70 ml-2">（请客观回答以下问题）</span>
            </h2>
            
            {/* 进度条 */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span>当前进度：</span>
                <span>{currentQuestion}/{totalQuestions}</span>
              </div>
              <progress
                className="progress progress-primary w-full"
                value={(currentQuestion / totalQuestions) * 100}
                max="100"
              ></progress>
            </div>
            
            {/* 问题列表 */}
            <div className="space-y-8">
              {riskQuestions.map((q) => (
                <div
                  key={q.id}
                  className={`border border-base-300 rounded-lg p-6 bg-base-100 ${
                    currentQuestion === q.id ? '' : 'hidden'
                  }`}
                >
                  <h3 className="font-semibold mb-4">{q.id}. {q.question}</h3>
                  <div className="space-y-4">
                    {q.options.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-3 cursor-pointer p-3 hover:bg-base-200/50 rounded-lg transition-colors"
                      >
                        <input
                          type="radio"
                          name={`q${q.id}`}
                          value={option.value}
                          className="radio radio-primary"
                          checked={riskAnswers[`q${q.id}`] === option.value}
                          onChange={() => handleAnswerSelect(q.id, option.value)}
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* 按钮 */}
            <div className="flex justify-end gap-4 mt-6">
              <button className="btn btn-outline" onClick={() => setCurrentStep(1)}>
                上一步
              </button>
              <button
                className="btn btn-primary"
                onClick={handleRiskAssessmentSubmit}
                disabled={Object.keys(riskAnswers).length < riskQuestions.length}
              >
                完成测评
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 步骤3: 完成 */}
      {currentStep === 3 && (
        <div className="card bg-base-100 shadow-sm mb-8">
          <div className="card-body text-center">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center">
                <span className="iconify text-success" data-icon="heroicons:check-circle" data-width="64"></span>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">开户申请已提交！</h2>
            <p className="text-base-content/70 mb-6">
              您的开户申请已成功提交，我们会在1-3个工作日内完成审核。<br />
              审核结果将通过短信和邮件通知您。
            </p>
            
            <div className="flex justify-center gap-4">
              <button className="btn btn-outline" onClick={() => navigate('/broker/select')}>
                返回券商列表
              </button>
              <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
                返回首页
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountOpeningPage;

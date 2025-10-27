/**
 * 在线客服/工单页面
 * 
 * 功能：
 * - 提交问题工单
 * - 选择问题类型
 * - 上传附件
 * - 查看工单状态
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Ticket {
  id: number;
  subject: string;
  status: 'pending' | 'processing' | 'resolved';
  createdAt: string;
}

const SupportTicketPage = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    description: '',
    email: ''
  });
  
  const [tickets] = useState<Ticket[]>([
    {
      id: 1001,
      subject: '关于交易手续费的问题',
      status: 'resolved',
      createdAt: '2024-10-15'
    },
    {
      id: 1002,
      subject: '账户充值未到账',
      status: 'processing',
      createdAt: '2024-10-18'
    }
  ]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('工单已提交！我们会尽快处理您的问题。');
    setFormData({ subject: '', category: '', description: '', email: '' });
  };
  
  const getStatusBadge = (status: string) => {
    if (status === 'pending') return <span className="badge badge-warning">待处理</span>;
    if (status === 'processing') return <span className="badge badge-info">处理中</span>;
    return <span className="badge badge-success">已解决</span>;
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
          <li>在线客服</li>
        </ul>
      </div>
      
      {/* 页面标题 */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">在线客服</h1>
        <p className="text-base-content/70">
          提交您的问题，我们会在24小时内回复。
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 提交工单表单 */}
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title mb-4">提交新工单</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">问题类别 *</span>
                </label>
                <select
                  className="select select-bordered"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  <option value="">请选择问题类别</option>
                  <option value="account">账户问题</option>
                  <option value="trading">交易问题</option>
                  <option value="payment">资金问题</option>
                  <option value="technical">技术问题</option>
                  <option value="other">其他问题</option>
                </select>
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text">问题标题 *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  placeholder="简要描述您的问题"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text">详细描述 *</span>
                </label>
                <textarea
                  className="textarea textarea-bordered h-32"
                  placeholder="请详细描述您遇到的问题..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                ></textarea>
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text">联系邮箱 *</span>
                </label>
                <input
                  type="email"
                  className="input input-bordered"
                  placeholder="用于接收回复"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text">附件（可选）</span>
                </label>
                <input type="file" className="file-input file-input-bordered" />
                <label className="label">
                  <span className="label-text-alt">支持图片或PDF文件，最大10MB</span>
                </label>
              </div>
              
              <div className="flex gap-4">
                <button type="button" className="btn btn-outline" onClick={() => navigate('/help')}>
                  返回
                </button>
                <button type="submit" className="btn btn-primary flex-1">
                  <span className="iconify mr-2" data-icon="heroicons:paper-airplane" data-width="20"></span>
                  <span>提交工单</span>
                </button>
              </div>
            </form>
          </div>
        </div>
        
        {/* 我的工单列表 */}
        <div className="card bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title mb-4">我的工单</h2>
            
            {tickets.length > 0 ? (
              <div className="space-y-3">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="border border-base-300 rounded-lg p-4 hover:bg-base-200/50 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium">#{ticket.id} {ticket.subject}</p>
                        <p className="text-sm text-base-content/60 mt-1">{ticket.createdAt}</p>
                      </div>
                      {getStatusBadge(ticket.status)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-base-content/60">
                暂无工单记录
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* 联系方式 */}
      <div className="mt-6">
        <div className="alert alert-info">
          <span className="iconify" data-icon="heroicons:information-circle" data-width="20"></span>
          <div>
            <h3 className="font-bold">紧急情况？</h3>
            <div className="text-sm">
              如需紧急帮助，请拨打客服热线：400-888-8888（工作日 9:00-18:00）
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportTicketPage;

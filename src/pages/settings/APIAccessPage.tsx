/**
 * API访问管理页面
 * 
 * 功能：
 * - API密钥管理
 * - 创建新密钥
 * - 查看API文档
 * - 访问统计
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface APIKey {
  id: number;
  name: string;
  key: string;
  createdAt: string;
  lastUsed: string;
  status: 'active' | 'inactive';
}

const APIAccessPage = () => {
  const navigate = useNavigate();
  
  const [apiKeys] = useState<APIKey[]>([
    {
      id: 1,
      name: '交易机器人',
      key: 'sk_live_xxxxxxxxxxxxx',
      createdAt: '2024-10-01',
      lastUsed: '2024-10-19',
      status: 'active'
    }
  ]);
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  
  const handleCreateKey = () => {
    // TODO: 实现创建密钥逻辑
    alert(`创建API密钥: ${newKeyName}`);
    setShowCreateModal(false);
    setNewKeyName('');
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
            <button onClick={() => navigate('/settings')}>系统设置</button>
          </li>
          <li>API访问</li>
        </ul>
      </div>
      
      {/* 页面标题 */}
      <div className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold mb-2">API访问管理</h1>
            <p className="text-base-content/70">
              管理您的API密钥，用于程序化交易和数据访问。
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowCreateModal(true)}
          >
            <span className="iconify mr-2" data-icon="heroicons:plus" data-width="20"></span>
            <span>创建新密钥</span>
          </button>
        </div>
      </div>
      
      {/* API密钥列表 */}
      <div className="card bg-base-100 shadow-sm mb-6">
        <div className="card-body">
          <h2 className="card-title mb-4">API密钥列表</h2>
          
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>名称</th>
                  <th>密钥</th>
                  <th>创建时间</th>
                  <th>最后使用</th>
                  <th>状态</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {apiKeys.map((key) => (
                  <tr key={key.id}>
                    <td className="font-medium">{key.name}</td>
                    <td className="font-mono text-sm">{key.key}</td>
                    <td>{key.createdAt}</td>
                    <td>{key.lastUsed}</td>
                    <td>
                      <span
                        className={`badge badge-sm ${
                          key.status === 'active' ? 'badge-success' : 'badge-neutral'
                        }`}
                      >
                        {key.status === 'active' ? '活跃' : '停用'}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-ghost btn-sm">
                        <span className="iconify" data-icon="heroicons:trash" data-width="16"></span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* API文档链接 */}
      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          <h2 className="card-title mb-4">API文档</h2>
          <p className="text-base-content/70 mb-4">
            查看完整的API文档，了解如何使用我们的API进行程序化交易。
          </p>
          <div className="flex gap-4">
            <button className="btn btn-outline btn-primary">
              <span className="iconify mr-2" data-icon="heroicons:book-open" data-width="20"></span>
              <span>查看文档</span>
            </button>
            <button className="btn btn-outline">
              <span className="iconify mr-2" data-icon="heroicons:code-bracket" data-width="20"></span>
              <span>示例代码</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* 创建密钥模态框 */}
      {showCreateModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">创建新API密钥</h3>
            <div className="form-control">
              <label className="label">
                <span className="label-text">密钥名称</span>
              </label>
              <input
                type="text"
                className="input input-bordered"
                placeholder="例如：交易机器人"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
              />
            </div>
            <div className="modal-action">
              <button className="btn btn-outline" onClick={() => setShowCreateModal(false)}>
                取消
              </button>
              <button className="btn btn-primary" onClick={handleCreateKey}>
                创建
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default APIAccessPage;

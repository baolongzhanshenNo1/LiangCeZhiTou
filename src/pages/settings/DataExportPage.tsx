/**
 * 数据导出页面
 * 
 * 功能：
 * - 导出交易记录
 * - 导出持仓数据
 * - 导出历史数据
 * - 选择导出格式
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DataExportPage = () => {
  const navigate = useNavigate();
  
  const [exportType, setExportType] = useState('trades');
  const [format, setFormat] = useState('csv');
  const [dateRange, setDateRange] = useState({
    start: '',
    end: ''
  });
  
  const handleExport = () => {
    // TODO: 实现导出逻辑
    alert(`导出${exportType}数据为${format}格式`);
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
          <li>数据导出</li>
        </ul>
      </div>
      
      {/* 页面标题 */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">数据导出</h1>
        <p className="text-base-content/70">
          导出您的交易记录、持仓数据和历史分析数据。
        </p>
      </div>
      
      {/* 导出配置 */}
      <div className="card bg-base-100 shadow-sm mb-6">
        <div className="card-body">
          <h2 className="card-title mb-4">导出配置</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 数据类型 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">数据类型</span>
              </label>
              <select
                className="select select-bordered"
                value={exportType}
                onChange={(e) => setExportType(e.target.value)}
              >
                <option value="trades">交易记录</option>
                <option value="positions">持仓数据</option>
                <option value="history">历史数据</option>
                <option value="all">全部数据</option>
              </select>
            </div>
            
            {/* 导出格式 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">导出格式</span>
              </label>
              <select
                className="select select-bordered"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
              >
                <option value="csv">CSV</option>
                <option value="excel">Excel (XLSX)</option>
                <option value="json">JSON</option>
                <option value="pdf">PDF</option>
              </select>
            </div>
            
            {/* 开始日期 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">开始日期</span>
              </label>
              <input
                type="date"
                className="input input-bordered"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              />
            </div>
            
            {/* 结束日期 */}
            <div className="form-control">
              <label className="label">
                <span className="label-text">结束日期</span>
              </label>
              <input
                type="date"
                className="input input-bordered"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              />
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-6">
            <button className="btn btn-outline" onClick={() => navigate('/settings')}>
              返回
            </button>
            <button className="btn btn-primary" onClick={handleExport}>
              <span className="iconify mr-2" data-icon="heroicons:arrow-down-tray" data-width="20"></span>
              <span>开始导出</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* 温馨提示 */}
      <div className="alert alert-info">
        <span className="iconify" data-icon="heroicons:information-circle" data-width="20"></span>
        <div>
          <h3 className="font-bold">温馨提示</h3>
          <div className="text-sm">
            导出的数据文件将自动下载到您的设备。请妥善保管导出的数据，避免泄露个人隐私。
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataExportPage;

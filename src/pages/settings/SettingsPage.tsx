/**
 * 设置中心页面
 * 
 * 功能：
 * - 主题皮肤设置
 * - 消息推送设置
 * - 桌面插件设置
 * - 实时预览
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type TabType = 'theme' | 'notifications' | 'plugins';

const SettingsPage = () => {
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState<TabType>('theme');
  const [selectedTheme, setSelectedTheme] = useState('corporate');
  const [enableAnimation, setEnableAnimation] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [uiScale, setUiScale] = useState(100);
  
  // 消息推送设置
  const [priceAlert, setPriceAlert] = useState(true);
  const [priceChannels, setPriceChannels] = useState({
    internal: true,
    email: true,
    sms: false
  });
  const [priceThreshold, setPriceThreshold] = useState(5);
  
  const themes = [
    {
      name: 'corporate',
      label: '企业蓝',
      description: '专业金融界面，蓝色调主题'
    },
    {
      name: 'business',
      label: '商务黑',
      description: '深色高对比度主题，夜间使用'
    }
  ];
  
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
          <li>系统设置</li>
        </ul>
      </div>
      
      {/* 页面标题和快捷操作 */}
      <div className="mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-2">系统设置</h1>
            <p className="text-base-content/70">
              配置应用主题、通知偏好及其他个性化选项。
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="btn btn-outline btn-primary"
              onClick={() => navigate('/settings/export')}
            >
              <span className="iconify" data-icon="heroicons:arrow-down-tray" data-width="20"></span>
              <span>导出数据</span>
            </button>
            <button
              className="btn btn-outline btn-secondary"
              onClick={() => navigate('/settings/api')}
            >
              <span className="iconify" data-icon="heroicons:code-bracket" data-width="20"></span>
              <span>API 管理</span>
            </button>
            <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
              <span className="iconify" data-icon="heroicons:arrow-left" data-width="20"></span>
              <span>返回仪表盘</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Tab导航 */}
      <div className="tabs tabs-bordered w-full mb-6">
        <button
          className={`tab tab-bordered tab-lg ${activeTab === 'theme' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('theme')}
        >
          <span className="iconify mr-2" data-icon="heroicons:paint-brush" data-width="20"></span>
          <span>主题皮肤</span>
        </button>
        <button
          className={`tab tab-bordered tab-lg ${activeTab === 'notifications' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          <span className="iconify mr-2" data-icon="heroicons:bell" data-width="20"></span>
          <span>消息推送</span>
        </button>
        <button
          className={`tab tab-bordered tab-lg ${activeTab === 'plugins' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('plugins')}
        >
          <span className="iconify mr-2" data-icon="heroicons:puzzle-piece" data-width="20"></span>
          <span>桌面插件</span>
        </button>
      </div>
      
      {/* Tab内容 */}
      <div>
        {/* 主题皮肤设置 */}
        {activeTab === 'theme' && (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* 左侧：主题选择区 */}
            <div className="w-full lg:w-3/5">
              <div className="card bg-base-100 shadow-sm">
                <div className="card-body">
                  <h2 className="card-title text-xl font-bold mb-4">选择主题</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {themes.map((theme) => (
                      <div
                        key={theme.name}
                        className={`p-4 border rounded-box cursor-pointer transition-all ${
                          selectedTheme === theme.name
                            ? 'border-primary bg-primary/5'
                            : 'hover:border-base-300'
                        }`}
                        onClick={() => setSelectedTheme(theme.name)}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-5 h-5 rounded-full bg-primary"></div>
                          <h3 className="font-medium">{theme.label}</h3>
                          {selectedTheme === theme.name && (
                            <span className="badge badge-sm ml-auto">已选</span>
                          )}
                        </div>
                        <p className="text-sm text-base-content/70">{theme.description}</p>
                        <div className="flex justify-between mt-4">
                          <div className="w-8 h-2 rounded bg-primary"></div>
                          <div className="w-8 h-2 rounded bg-secondary"></div>
                          <div className="w-8 h-2 rounded bg-accent"></div>
                          <div className="w-8 h-2 rounded bg-neutral"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <h3 className="font-bold mt-6 mb-3">界面设置</h3>
                  
                  <div className="form-control">
                    <label className="label cursor-pointer justify-start gap-4">
                      <input
                        type="checkbox"
                        className="toggle toggle-primary"
                        checked={enableAnimation}
                        onChange={(e) => setEnableAnimation(e.target.checked)}
                      />
                      <div>
                        <span className="label-text font-medium">启用动效</span>
                        <p className="text-sm text-base-content/70 mt-1">
                          在界面交互中展示平滑过渡动画
                        </p>
                      </div>
                    </label>
                  </div>
                  
                  <div className="form-control mt-4">
                    <label className="label cursor-pointer justify-start gap-4">
                      <input
                        type="checkbox"
                        className="toggle toggle-primary"
                        checked={highContrast}
                        onChange={(e) => setHighContrast(e.target.checked)}
                      />
                      <div>
                        <span className="label-text font-medium">高对比度模式</span>
                        <p className="text-sm text-base-content/70 mt-1">
                          增强文本和背景对比度，提升可读性
                        </p>
                      </div>
                    </label>
                  </div>
                  
                  <div className="form-control mt-4">
                    <label className="label">
                      <span className="label-text font-medium">界面缩放</span>
                    </label>
                    <div className="flex items-center gap-4">
                      <span className="text-sm">A-</span>
                      <input
                        type="range"
                        min="80"
                        max="120"
                        value={uiScale}
                        onChange={(e) => setUiScale(Number(e.target.value))}
                        className="range range-primary"
                        step="10"
                      />
                      <span className="text-sm">A+</span>
                      <span className="badge badge-outline ml-2">{uiScale}%</span>
                    </div>
                    <span className="label-text-alt text-base-content/70 mt-1">
                      调整界面整体比例大小
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 右侧：实时预览区 */}
            <div className="w-full lg:w-2/5">
              <div className="bg-base-100 rounded-box p-4 shadow-sm">
                <h3 className="text-base font-bold mb-4 flex items-center">
                  <span className="iconify mr-2" data-icon="heroicons:eye" data-width="18"></span>
                  实时预览
                </h3>
                
                <div className="border border-base-300 rounded-box overflow-hidden">
                  {/* 预览界面模拟 */}
                  <div className="bg-primary p-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-base-100 opacity-70"></div>
                      <div className="text-xs text-primary-content">量策智投</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="iconify text-primary-content" data-icon="heroicons:bell" data-width="12"></span>
                      <span className="iconify text-primary-content" data-icon="heroicons:user-circle" data-width="12"></span>
                    </div>
                  </div>
                  
                  <div className="p-3 flex">
                    {/* 侧边栏模拟 */}
                    <div className="w-8 bg-base-200 flex flex-col items-center gap-2 py-2 rounded">
                      <div className="w-4 h-4 rounded-full bg-primary"></div>
                      <div className="w-4 h-4 rounded bg-base-300"></div>
                      <div className="w-4 h-4 rounded bg-base-300"></div>
                      <div className="w-4 h-4 rounded bg-base-300"></div>
                    </div>
                    
                    {/* 内容区模拟 */}
                    <div className="flex-1 pl-2">
                      <div className="bg-base-200 h-4 w-24 rounded mb-2"></div>
                      <div className="bg-base-200 h-3 w-full rounded mb-1"></div>
                      <div className="bg-base-200 h-3 w-3/4 rounded mb-4"></div>
                      
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className="bg-base-300 p-2 rounded h-12"></div>
                        <div className="bg-base-300 p-2 rounded h-12"></div>
                      </div>
                      
                      <div className="flex justify-end">
                        <div className="bg-primary text-xs text-primary-content p-1 rounded w-16 text-center">
                          确定
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h4 className="text-sm font-bold mb-2">选择预览内容</h4>
                  <div className="flex flex-wrap gap-2">
                    <button className="btn btn-sm btn-outline btn-primary">仪表盘</button>
                    <button className="btn btn-sm btn-outline">行情</button>
                    <button className="btn btn-sm btn-outline">交易</button>
                  </div>
                </div>
                
                <div className="divider"></div>
                
                <button className="btn btn-primary w-full">
                  <span className="iconify mr-2" data-icon="heroicons:check" data-width="20"></span>
                  <span>应用更改</span>
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* 消息推送设置 */}
        {activeTab === 'notifications' && (
          <div className="card bg-base-100 shadow-sm">
            <div className="card-body">
              <h2 className="card-title text-xl font-bold mb-6">消息推送设置</h2>
              
              {/* 价格提醒 */}
              <div className="collapse collapse-arrow bg-base-200 mb-4">
                <input type="checkbox" defaultChecked />
                <div className="collapse-title font-medium flex items-center">
                  <span className="iconify mr-2" data-icon="heroicons:chart-bar" data-width="20"></span>
                  <span>价格提醒</span>
                </div>
                <div className="collapse-content pt-4">
                  <div className="form-control">
                    <label className="label cursor-pointer justify-between">
                      <span className="label-text">启用价格提醒</span>
                      <input
                        type="checkbox"
                        className="toggle toggle-primary"
                        checked={priceAlert}
                        onChange={(e) => setPriceAlert(e.target.checked)}
                      />
                    </label>
                  </div>
                  
                  <div className="form-control mt-4">
                    <label className="label">
                      <span className="label-text">通知渠道</span>
                    </label>
                    <div className="flex flex-wrap gap-3">
                      <label className="label cursor-pointer gap-2">
                        <input
                          type="checkbox"
                          className="checkbox checkbox-primary"
                          checked={priceChannels.internal}
                          onChange={(e) => setPriceChannels({ ...priceChannels, internal: e.target.checked })}
                        />
                        <span className="label-text">站内通知</span>
                      </label>
                      <label className="label cursor-pointer gap-2">
                        <input
                          type="checkbox"
                          className="checkbox checkbox-primary"
                          checked={priceChannels.email}
                          onChange={(e) => setPriceChannels({ ...priceChannels, email: e.target.checked })}
                        />
                        <span className="label-text">邮件</span>
                      </label>
                      <label className="label cursor-pointer gap-2">
                        <input
                          type="checkbox"
                          className="checkbox checkbox-primary"
                          checked={priceChannels.sms}
                          onChange={(e) => setPriceChannels({ ...priceChannels, sms: e.target.checked })}
                        />
                        <span className="label-text">短信</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">价格波动阈值</span>
                      </label>
                      <div className="join">
                        <input
                          type="number"
                          min="1"
                          max="20"
                          value={priceThreshold}
                          onChange={(e) => setPriceThreshold(Number(e.target.value))}
                          className="input input-bordered join-item w-full"
                        />
                        <span className="btn join-item">%</span>
                      </div>
                      <span className="label-text-alt text-base-content/70 mt-1">
                        价格变动超过此百分比时发送提醒
                      </span>
                    </div>
                    
                    <div className="form-control">
                      <label className="label">
                        <span className="label-text">提醒频率</span>
                      </label>
                      <select className="select select-bordered w-full">
                        <option>实时提醒</option>
                        <option>每小时汇总</option>
                        <option>每日汇总</option>
                      </select>
                      <span className="label-text-alt text-base-content/70 mt-1">
                        控制接收提醒的频率
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 资讯通知 */}
              <div className="collapse collapse-arrow bg-base-200 mb-4">
                <input type="checkbox" />
                <div className="collapse-title font-medium flex items-center">
                  <span className="iconify mr-2" data-icon="heroicons:newspaper" data-width="20"></span>
                  <span>资讯通知</span>
                </div>
                <div className="collapse-content pt-4">
                  <p className="text-base-content/70">资讯通知配置...</p>
                </div>
              </div>
              
              {/* 系统消息 */}
              <div className="collapse collapse-arrow bg-base-200 mb-4">
                <input type="checkbox" />
                <div className="collapse-title font-medium flex items-center">
                  <span className="iconify mr-2" data-icon="heroicons:bell" data-width="20"></span>
                  <span>系统消息</span>
                </div>
                <div className="collapse-content pt-4">
                  <p className="text-base-content/70">系统消息配置...</p>
                </div>
              </div>
              
              <div className="flex justify-end mt-6">
                <button className="btn btn-primary">
                  <span className="iconify mr-2" data-icon="heroicons:check" data-width="20"></span>
                  <span>保存设置</span>
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* 桌面插件设置 */}
        {activeTab === 'plugins' && (
          <div className="card bg-base-100 shadow-sm">
            <div className="card-body">
              <h2 className="card-title text-xl font-bold mb-6">桌面插件设置</h2>
              <div className="alert alert-info">
                <span className="iconify" data-icon="heroicons:information-circle" data-width="20"></span>
                <span>桌面插件功能敬请期待...</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPage;

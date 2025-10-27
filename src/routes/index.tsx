import { Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';

// Layouts
import MainLayout from '@/components/layouts/MainLayout';
import AuthLayout from '@/components/layouts/AuthLayout';

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <span className="loading loading-spinner loading-lg text-primary"></span>
  </div>
);

// Lazy load pages
const LandingPage = lazy(() => import('@/pages/auth/LandingPage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'));
const PasswordRecoveryPage = lazy(() => import('@/pages/auth/PasswordRecoveryPage'));

const DashboardPage = lazy(() => import('@/pages/dashboard/DashboardPage'));
const MarketOverviewPage = lazy(() => import('@/pages/market/MarketOverviewPage'));
const InstrumentDetailPage = lazy(() => import('@/pages/market/InstrumentDetailPage'));
const TradePage = lazy(() => import('@/pages/trade/TradePage'));
const OrderResultPage = lazy(() => import('@/pages/trade/OrderResultPage'));
const AccountOverviewPage = lazy(() => import('@/pages/account/AccountOverviewPage'));
const AnalysisPage = lazy(() => import('@/pages/analysis/AnalysisPage'));
const StockSelectorPage = lazy(() => import('@/pages/tools/StockSelectorPage'));
const AIAnalysisPage = lazy(() => import('@/pages/tools/AIAnalysisPage'));

const NewsHomePage = lazy(() => import('@/pages/news/NewsHomePage'));
const NewsDetailPage = lazy(() => import('@/pages/news/NewsDetailPage'));
const ReportDetailPage = lazy(() => import('@/pages/news/ReportDetailPage'));
const VideoCoursePage = lazy(() => import('@/pages/education/VideoCoursePage'));

const CommunityHomePage = lazy(() => import('@/pages/community/CommunityHomePage'));
const PostDetailPage = lazy(() => import('@/pages/community/PostDetailPage'));
const LiveStreamPage = lazy(() => import('@/pages/community/LiveStreamPage'));
const FollowTradePage = lazy(() => import('@/pages/community/FollowTradePage'));

const CompetitionListPage = lazy(() => import('@/pages/competition/CompetitionListPage'));
const CompetitionDetailPage = lazy(() => import('@/pages/competition/CompetitionDetailPage'));

const BrokerSelectionPage = lazy(() => import('@/pages/broker/BrokerSelectionPage'));
const AccountOpeningPage = lazy(() => import('@/pages/broker/AccountOpeningPage'));

const SettingsPage = lazy(() => import('@/pages/settings/SettingsPage'));
const DataExportPage = lazy(() => import('@/pages/settings/DataExportPage'));
const APIAccessPage = lazy(() => import('@/pages/settings/APIAccessPage'));

const HelpCenterPage = lazy(() => import('@/pages/help/HelpCenterPage'));
const HelpDetailPage = lazy(() => import('@/pages/help/HelpDetailPage'));
const SupportTicketPage = lazy(() => import('@/pages/help/SupportTicketPage'));

const GlobalSearchPage = lazy(() => import('@/pages/search/GlobalSearchPage'));

/**
 * 应用路由配置
 * 
 * 架构设计：
 * - 使用 React Router v6 的声明式路由
 * - 采用 lazy loading 优化首屏加载
 * - 分离认证路由和主应用路由
 * - 使用布局组件实现 UI 复用
 */
const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* 认证相关路由 - 使用 AuthLayout */}
        <Route element={<AuthLayout />}>
          <Route path="/landing" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/password-recovery" element={<PasswordRecoveryPage />} />
        </Route>

        {/* 主应用路由 - 使用 MainLayout */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          
          {/* 市场行情 */}
          <Route path="/market" element={<MarketOverviewPage />} />
          <Route path="/market/:symbol" element={<InstrumentDetailPage />} />
          
          {/* 交易相关 */}
          <Route path="/trade" element={<TradePage />} />
          <Route path="/trade/result" element={<OrderResultPage />} />
          
          {/* 账户管理 */}
          <Route path="/account" element={<AccountOverviewPage />} />
          
          {/* 分析工具 */}
          <Route path="/analysis" element={<AnalysisPage />} />
          <Route path="/tools/selector" element={<StockSelectorPage />} />
          <Route path="/tools/ai-analysis" element={<AIAnalysisPage />} />
          
          {/* 资讯中心 */}
          <Route path="/news" element={<NewsHomePage />} />
          <Route path="/news/:id" element={<NewsDetailPage />} />
          <Route path="/report/:id" element={<ReportDetailPage />} />
          <Route path="/education/videos" element={<VideoCoursePage />} />
          
          {/* 社区交流 */}
          <Route path="/community" element={<CommunityHomePage />} />
          <Route path="/community/post/:id" element={<PostDetailPage />} />
          <Route path="/community/live/:id" element={<LiveStreamPage />} />
          <Route path="/community/follow-trade" element={<FollowTradePage />} />
          
          {/* 投资大赛 */}
          <Route path="/competition" element={<CompetitionListPage />} />
          <Route path="/competition/:id" element={<CompetitionDetailPage />} />
          
          {/* 券商服务 */}
          <Route path="/broker/select" element={<BrokerSelectionPage />} />
          <Route path="/broker/open-account" element={<AccountOpeningPage />} />
          
          {/* 系统设置 */}
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/settings/export" element={<DataExportPage />} />
          <Route path="/settings/api" element={<APIAccessPage />} />
          
          {/* 帮助支持 */}
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="/help/:id" element={<HelpDetailPage />} />
          <Route path="/help/support" element={<SupportTicketPage />} />
          
          {/* 全局搜索 */}
          <Route path="/search" element={<GlobalSearchPage />} />
        </Route>

        {/* 默认重定向 */}
        <Route path="/" element={<Navigate to="/landing" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;


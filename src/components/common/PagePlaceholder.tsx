/**
 * 页面占位符组件
 * 用于尚未完整实现的页面
 */

interface PagePlaceholderProps {
  title: string;
  description?: string;
}

const PagePlaceholder = ({ title, description }: PagePlaceholderProps) => {
  return (
    <div className="p-8">
      <div className="hero min-h-[60vh] bg-base-200 rounded-lg">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold mb-4">{title}</h1>
            {description && (
              <p className="py-6">{description}</p>
            )}
            <div className="badge badge-info badge-lg">功能开发中</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PagePlaceholder;


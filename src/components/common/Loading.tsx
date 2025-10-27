/**
 * 加载组件
 */

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

const Loading = ({ size = 'md', text }: LoadingProps) => {
  const sizeClasses = {
    sm: 'loading-sm',
    md: 'loading-md',
    lg: 'loading-lg',
  };
  
  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8">
      <span className={`loading loading-spinner text-primary ${sizeClasses[size]}`}></span>
      {text && <p className="text-base-content/70">{text}</p>}
    </div>
  );
};

export default Loading;


import React from 'react';

interface StatusBadgeProps {
  status: 'active' | 'beta' | 'developing' | 'upcoming';
  label?: string;
  className?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  className = '',
  size = 'sm',
}) => {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs';

  switch (status) {
    case 'active':
      return (
        <span
          className={`inline-flex items-center gap-1 font-medium bg-emerald-50 text-emerald-800 border border-emerald-300 rounded-full whitespace-nowrap ${sizeClasses} ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          {label || 'Đã kiểm thử hoạt động'}
        </span>
      );
    case 'beta':
      return (
        <span
          className={`inline-flex items-center gap-1 font-medium bg-blue-50 text-blue-800 border border-blue-300 rounded-full whitespace-nowrap ${sizeClasses} ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
          {label || 'Thử nghiệm AI'}
        </span>
      );
    case 'developing':
      return (
        <span
          className={`inline-flex items-center gap-1 font-medium bg-amber-50 text-amber-800 border border-amber-300 rounded-full whitespace-nowrap ${sizeClasses} ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
          {label || 'Đang phát triển (Chưa kiểm thử)'}
        </span>
      );
    case 'upcoming':
      return (
        <span
          className={`inline-flex items-center gap-1 font-medium bg-purple-50 text-purple-800 border border-purple-300 rounded-full whitespace-nowrap ${sizeClasses} ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
          {label || 'Kế hoạch mở rộng'}
        </span>
      );
    default:
      return null;
  }
};

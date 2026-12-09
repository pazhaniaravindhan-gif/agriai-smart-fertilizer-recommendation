import React from 'react';
import { ExpertReviewStatus } from '../../types';
import { Sparkles, Clock, CheckCircle2, FileEdit, XCircle } from 'lucide-react';

interface ReviewStatusBadgeProps {
  status: ExpertReviewStatus;
  size?: 'sm' | 'md';
}

export const ReviewStatusBadge: React.FC<ReviewStatusBadgeProps> = ({ status, size = 'md' }) => {
  const getIcon = () => {
    switch (status) {
      case 'Expert Approved':
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />;
      case 'Expert Modified':
        return <FileEdit className="w-3.5 h-3.5 text-blue-600" />;
      case 'Under Review':
        return <Clock className="w-3.5 h-3.5 text-amber-600" />;
      case 'Rejected':
        return <XCircle className="w-3.5 h-3.5 text-rose-600" />;
      case 'AI Generated':
      default:
        return <Sparkles className="w-3.5 h-3.5 text-purple-600" />;
    }
  };

  const getStyle = () => {
    switch (status) {
      case 'Expert Approved':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Expert Modified':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'Under Review':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Rejected':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      case 'AI Generated':
      default:
        return 'bg-purple-50 text-purple-800 border-purple-200';
    }
  };

  const padding = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold rounded-full border ${getStyle()} ${padding}`}>
      {getIcon()}
      <span>{status}</span>
    </span>
  );
};

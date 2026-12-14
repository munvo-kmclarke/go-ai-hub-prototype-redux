import React from 'react';
import { PlusCircle } from 'lucide-react';

export interface AdminAddButtonProps {
  onClick?: () => void;
  label: string;
  title?: string;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const AdminAddButton: React.FC<AdminAddButtonProps> = ({
  onClick,
  label,
  title,
  disabled = false,
  className = '',
  type = 'button'
}) => {
  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      title={title || label}
      className={`inline-flex items-center justify-center gap-2 w-56 max-w-full h-9 px-4 rounded-lg font-medium text-xs shrink-0 ${
        disabled
          ? 'surface-raised text-muted border border-hairline cursor-not-allowed opacity-60'
          : 'btn-primary cursor-pointer'
      } ${className}`}
    >
      <PlusCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
      <span className="truncate">{label}</span>
    </button>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { Edit3, Check, X } from 'lucide-react';

export interface EditableElementProps {
  isEditMode?: boolean;
  value: string;
  onSave: (newValue: string) => void;
  label?: string;
  multiline?: boolean;
  className?: string;
  wrapperClassName?: string;
  inputClassName?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  tooltipPosition?: 'top' | 'bottom';
  children?: React.ReactNode;
}

export const EditableElement: React.FC<EditableElementProps> = ({
  isEditMode = false,
  value,
  onSave,
  label = 'element',
  multiline = false,
  className = '',
  wrapperClassName = '',
  inputClassName = '',
  as: Component = 'div',
  tooltipPosition = 'top',
  children
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      if ('select' in inputRef.current) {
        inputRef.current.select();
      }
    }
  }, [isEditing]);

  const handleSave = () => {
    const trimmed = tempValue.trim();
    if (trimmed.length > 0) {
      onSave(trimmed);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsEditing(false);
  };

  if (!isEditMode) {
    return <Component className={className}>{children !== undefined ? children : value}</Component>;
  }

  if (isEditing) {
    if (multiline) {
      return (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative z-30 my-1 flex flex-col gap-2 rounded-xl border-2 border-[var(--accent)] surface-card p-2.5 shadow-float ${wrapperClassName}`}
        >
          <div className="flex items-center justify-between border-b border-hairline pb-1 text-xs font-medium text-accent">
            <span className="flex items-center gap-1">
              <Edit3 className="h-3.5 w-3.5" strokeWidth={1.5} />
              Editing {label}
            </span>
            <span className="text-[11px] font-mono text-muted">Ctrl+Enter to save · Esc to cancel</span>
          </div>
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            rows={3}
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                handleSave();
              }
              if (e.key === 'Escape') {
                e.preventDefault();
                handleCancel();
              }
            }}
            className={`w-full resize-y rounded-lg border border-hairline-strong surface-page p-2 text-sm text-primary outline-none focus:border-[var(--accent)] ${inputClassName}`}
            placeholder={`Enter ${label}`}
          />
          <div className="flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={handleSave}
              className="btn-primary inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1 text-xs font-medium"
            >
              <Check className="h-3.5 w-3.5" strokeWidth={1.5} /> Save
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="btn-secondary inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1 text-xs font-medium"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} /> Cancel
            </button>
          </div>
        </div>
      );
    }

    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative z-30 inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--accent)] surface-card p-1 shadow-float ${wrapperClassName}`}
      >
        <input
          ref={inputRef as React.RefObject<HTMLInputElement>}
          type="text"
          value={tempValue}
          onChange={(e) => setTempValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleSave();
            }
            if (e.key === 'Escape') {
              e.preventDefault();
              handleCancel();
            }
          }}
          className={`min-w-[160px] max-w-full bg-transparent px-2 py-0.5 text-sm text-primary outline-none ${inputClassName}`}
          placeholder={`Enter ${label}`}
        />
        <button
          type="button"
          onClick={handleSave}
          title="Save changes"
          className="btn-primary flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={handleCancel}
          title="Cancel"
          className="btn-secondary flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    );
  }

  const tooltipClasses =
    tooltipPosition === 'bottom'
      ? 'absolute -bottom-7 left-1/2 -translate-x-1/2 z-30 pointer-events-none hidden group-hover/editable:flex items-center gap-1 rounded-md surface-card border border-hairline px-2 py-0.5 text-[11px] font-medium text-primary shadow-card whitespace-nowrap'
      : 'absolute -top-7 left-1/2 -translate-x-1/2 z-30 pointer-events-none hidden group-hover/editable:flex items-center gap-1 rounded-md surface-card border border-hairline px-2 py-0.5 text-[11px] font-medium text-primary shadow-card whitespace-nowrap';

  return (
    <Component
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsEditing(true);
      }}
      className={`group/editable relative cursor-pointer transition-colors ring-2 ring-transparent hover:ring-[var(--accent)] hover:rounded-md ${className}`}
      title={`Click to edit ${label}`}
    >
      {children !== undefined ? children : value || <span className="opacity-60">Click to add {label}</span>}
      <span className={tooltipClasses}>
        <Edit3 className="h-3 w-3 text-accent" strokeWidth={1.5} /> Click to edit {label}
      </span>
    </Component>
  );
};

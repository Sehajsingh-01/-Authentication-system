import { type InputHTMLAttributes } from 'react';

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export default function InputField({ label, error, icon, rightIcon, className = '', ...props }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}
        <input
          {...props}
          className={`
            w-full rounded-xl border px-4 py-3 text-sm text-gray-900 placeholder-gray-400
            transition-all duration-150
            ${icon ? 'pl-10' : ''}
            ${rightIcon ? 'pr-10' : ''}
            ${error
              ? 'border-red-300 bg-red-50 focus:border-red-400 focus:ring-2 focus:ring-red-100'
              : 'border-gray-200 bg-white focus:border-violet-400 focus:ring-2 focus:ring-violet-100'
            }
            ${className}
          `}
        />
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer">
            {rightIcon}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-red-500 mt-0.5 flex items-center gap-1">⚠ {error}</p>}
    </div>
  );
}

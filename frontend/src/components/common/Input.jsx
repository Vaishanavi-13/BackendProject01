import { forwardRef } from 'react';
import { clsx } from 'clsx';

const Input = forwardRef(({ className, type = 'text', label, error, ...props }, ref) => {
  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium text-yt-text-primary ml-1">
          {label}
        </label>
      )}
      <input
        type={type}
        className={clsx(
          'w-full px-4 py-2 bg-transparent border rounded-lg outline-none transition-colors duration-200',
          'focus:border-blue-500 placeholder-gray-500 text-yt-text-primary',
          error ? 'border-red-500 focus:border-red-500' : 'border-gray-700',
          className
        )}
        ref={ref}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 ml-1">{error}</span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;

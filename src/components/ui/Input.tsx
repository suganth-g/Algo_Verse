import { Search } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-medium text-[#737373] dark:text-[#A3A3A3]">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full h-10 px-3 rounded-lg text-sm bg-white dark:bg-[#111111] text-black dark:text-white border border-[#E5E5E5] dark:border-[#262626] placeholder:text-[#737373] dark:placeholder:text-[#A3A3A3] focus:border-[#3B82F6] focus:outline-none transition-colors ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function SearchInput({ className = '', ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={`relative w-full ${className}`}>
      <Search className="w-4 h-4 text-[#737373] dark:text-[#A3A3A3] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      <input
        type="search"
        className="w-full h-10 pl-9 pr-3 rounded-lg text-sm bg-white dark:bg-[#111111] text-black dark:text-white border border-[#E5E5E5] dark:border-[#262626] placeholder:text-[#737373] dark:placeholder:text-[#A3A3A3] focus:border-[#3B82F6] focus:outline-none transition-colors"
        {...props}
      />
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { label: string; value: string }[];
}

export function Select({ label, options, className = '', id, ...props }: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={selectId} className="block text-xs font-medium text-[#737373] dark:text-[#A3A3A3]">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`h-10 px-3 rounded-lg text-sm bg-white dark:bg-[#111111] text-black dark:text-white border border-[#E5E5E5] dark:border-[#262626] focus:border-[#3B82F6] focus:outline-none transition-colors ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

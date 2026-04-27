'use client';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-2">
      {label && <label className="font-semibold text-gray-700">{label}</label>}
      <input
        className={`px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-opacity-10 transition ${
          error
            ? 'border-danger focus:border-danger focus:ring-danger'
            : 'border-gray-300 focus:border-primary focus:ring-primary'
        } ${className}`}
        {...props}
      />
      {error && <span className="text-sm font-medium text-danger">{error}</span>}
    </div>
  );
}

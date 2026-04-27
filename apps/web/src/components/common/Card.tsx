'use client';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
}

export default function Card({ title, description, children, className = '', ...props }: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition ${className}`}
      {...props}
    >
      {title && <h3 className="text-xl font-bold mb-2 text-gray-900">{title}</h3>}
      {description && <p className="text-gray-600 mb-4 leading-relaxed">{description}</p>}
      {children}
    </div>
  );
}

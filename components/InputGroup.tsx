
import React from 'react';

interface InputGroupProps {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  description?: string;
  className?: string;
}

export const InputGroup: React.FC<InputGroupProps> = ({
  label,
  htmlFor,
  children,
  description,
  className = '',
}) => {
  return (
    <div className={`mb-6 ${className}`}>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-300 mb-1">
        {label}
      </label>
      {children}
      {description && (
        <p className="mt-1 text-xs text-gray-400">{description}</p>
      )}
    </div>
  );
};

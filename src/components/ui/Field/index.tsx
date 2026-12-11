import React from "react";

const Field = ({
  label,
  htmlFor,
  error,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <div>
    <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-slate-800 dark:text-slate-200">
      {label}
    </label>
    {children}
    {hint && !error && <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">{hint}</p>}
    {error && (
      <p className="mt-1 text-xs text-red-600 dark:text-red-400" role="alert">
        {error}
      </p>
    )}
  </div>
);

export default Field;
